const http = require("http");
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { randomUUID } = require("crypto");
const { DatabaseSync } = require("node:sqlite");
const { EdgeTTS } = require("node-edge-tts");
const translate = require("google-translate-open-api").default;
const { fetchReadableArticle } = require("./src/web-importer");

const root = __dirname;
const dataDir = path.join(root, "data");
const legacyDataFile = path.join(dataDir, "jptype-data.json");
const dataDbFile = path.join(dataDir, "jptype.sqlite");
const voskModelPath = path.join(root, "model-ja");
const port = Number(process.env.PORT || 4173);
let db = null;
let voskModel = null;
let voskModule = null;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".gz": "application/gzip",
};

function send(response, status, body, type = "text/plain; charset=utf-8") {
  response.writeHead(status, { "Content-Type": type });
  response.end(body);
}

function sendAudio(response, body) {
  response.writeHead(200, {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "no-store",
    "Content-Length": body.length,
  });
  response.end(body);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20 * 1024 * 1024) {
        reject(new Error("Request body too large"));
        request.destroy();
      }
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function readBinaryBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on("data", (chunk) => {
      chunks.push(chunk);
      size += chunk.length;
      if (size > 30 * 1024 * 1024) {
        reject(new Error("Request body too large"));
        request.destroy();
      }
    });
    request.on("end", () => resolve(Buffer.concat(chunks)));
    request.on("error", reject);
  });
}

function safeStaticPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const filePath = path.resolve(root, relative);
  if (!filePath.startsWith(root)) return null;
  return filePath;
}

function getVoskModel() {
  if (voskModel) return voskModel;
  const modelPath = effectiveVoskModelPath();
  try {
    voskModule ||= require("vosk");
  } catch (error) {
    error.status = 503;
    throw error;
  }
  voskModule.setLogLevel?.(-1);
  voskModel = new voskModule.Model(modelPath);
  return voskModel;
}

function effectiveVoskModelPath() {
  if (!fs.existsSync(voskModelPath)) {
    const error = new Error("Vosk Japanese model was not found at model-ja");
    error.status = 503;
    throw error;
  }
  if (fs.existsSync(path.join(voskModelPath, "conf")) || fs.existsSync(path.join(voskModelPath, "am"))) {
    return voskModelPath;
  }
  const nestedModel = fs
    .readdirSync(voskModelPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(voskModelPath, entry.name))
    .find((entryPath) => fs.existsSync(path.join(entryPath, "conf")) || fs.existsSync(path.join(entryPath, "am")));
  if (nestedModel) return nestedModel;
  return voskModelPath;
}

function parsePcmWav(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 44) {
    const error = new Error("WAV audio is required");
    error.status = 400;
    throw error;
  }
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WAVE") {
    const error = new Error("Unsupported audio format");
    error.status = 400;
    throw error;
  }

  let offset = 12;
  let format = null;
  let data = null;
  while (offset + 8 <= buffer.length) {
    const id = buffer.toString("ascii", offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;
    const end = start + size;
    if (end > buffer.length) break;
    if (id === "fmt ") {
      format = {
        audioFormat: buffer.readUInt16LE(start),
        channels: buffer.readUInt16LE(start + 2),
        sampleRate: buffer.readUInt32LE(start + 4),
        bitsPerSample: buffer.readUInt16LE(start + 14),
      };
    } else if (id === "data") {
      data = buffer.subarray(start, end);
    }
    offset = end + (size % 2);
  }

  if (!format || !data || format.audioFormat !== 1 || format.bitsPerSample !== 16 || format.channels !== 1) {
    const error = new Error("Vosk expects 16-bit mono PCM WAV audio");
    error.status = 400;
    throw error;
  }
  return { sampleRate: format.sampleRate, pcm: data };
}

async function recognizeJapaneseSpeech(audioBuffer) {
  const wav = parsePcmWav(audioBuffer);
  try {
    const vosk = require("vosk");
    voskModule = vosk;
    const recognizer = new vosk.Recognizer({ model: getVoskModel(), sampleRate: wav.sampleRate });
    try {
      recognizer.acceptWaveform(wav.pcm);
      const result = recognizer.finalResult();
      return String(result?.text || "").replace(/\s+/g, "").trim();
    } finally {
      recognizer.free();
    }
  } catch {
    return recognizeJapaneseSpeechWithPython(audioBuffer);
  }
}

function recognizeJapaneseSpeechWithPython(audioBuffer) {
  return new Promise((resolve, reject) => {
    const audioPath = path.join(os.tmpdir(), `jptype-stt-${randomUUID()}.wav`);
    fs.writeFileSync(audioPath, audioBuffer);
    const script = `
import json
import os
import sys
import wave
from vosk import Model, KaldiRecognizer

model_path = sys.argv[1]
audio_path = sys.argv[2]
wave_file = wave.open(audio_path, "rb")
recognizer = KaldiRecognizer(Model(model_path), wave_file.getframerate())
while True:
    data = wave_file.readframes(4000)
    if len(data) == 0:
        break
    recognizer.AcceptWaveform(data)
result = json.loads(recognizer.FinalResult())
print(result.get("text", "").replace(" ", ""))
`;
    const pythonPath = path.join(root, "vendor", "python-vosk");
    const child = spawn("python3", ["-c", script, effectiveVoskModelPath(), audioPath], {
      env: {
        ...process.env,
        PYTHONPATH: [pythonPath, process.env.PYTHONPATH].filter(Boolean).join(path.delimiter),
      },
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);
      if (code !== 0) {
        const error = new Error(stderr.trim() || "Python Vosk recognition failed");
        error.status = 503;
        reject(error);
        return;
      }
      resolve(stdout.trim());
    });
  });
}

function initDatabase() {
  fs.mkdirSync(dataDir, { recursive: true });
  db = new DatabaseSync(dataDbFile);
  db.exec(`
    CREATE TABLE IF NOT EXISTS app_state (
      id TEXT PRIMARY KEY,
      body TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
  migrateLegacyJsonIfNeeded();
}

function migrateLegacyJsonIfNeeded() {
  const row = db.prepare("SELECT body FROM app_state WHERE id = ?").get("default");
  if (row || !fs.existsSync(legacyDataFile)) return;

  const body = fs.readFileSync(legacyDataFile, "utf8");
  JSON.parse(body);
  saveStateToDatabase(body);
  console.log(`Migrated legacy JSON data into SQLite: ${legacyDataFile}`);
}

function readStateFromDatabase() {
  return db.prepare("SELECT body FROM app_state WHERE id = ?").get("default")?.body || "";
}

function saveStateToDatabase(body) {
  db.prepare(`
    INSERT INTO app_state (id, body, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      body = excluded.body,
      updated_at = excluded.updated_at
  `).run("default", body, new Date().toISOString());
}

function edgeVoiceForMode(mode) {
  return mode === "male" ? "ja-JP-KeitaNeural" : "ja-JP-NanamiNeural";
}

function edgeRateForSpeed(speed) {
  const value = Number(speed);
  const safeSpeed = Number.isFinite(value) ? Math.min(2, Math.max(0.5, value)) : 1;
  const percent = Math.round((safeSpeed - 1) * 100);
  return `${percent >= 0 ? "+" : ""}${percent}%`;
}

function prepareJapaneseSpeechText(text) {
  return String(text || "")
    .replace(/[ \t　]+/g, "、")
    .replace(/、{2,}/g, "、")
    .replace(/、$/g, "")
    .trim();
}

async function createEdgeTtsAudio(payload) {
  const speechText = prepareJapaneseSpeechText(payload.text).slice(0, 2000);
  if (!speechText) {
    const error = new Error("Text is required");
    error.status = 400;
    throw error;
  }

  const tts = new EdgeTTS({
    voice: edgeVoiceForMode(payload.voiceMode),
    lang: "ja-JP",
    outputFormat: "audio-24khz-48kbitrate-mono-mp3",
    rate: edgeRateForSpeed(payload.speed),
    pitch: payload.voiceMode === "male" ? "-8Hz" : "default",
    volume: "default",
    timeout: 15000,
  });
  const audioPath = path.join(os.tmpdir(), `jptype-tts-${randomUUID()}.mp3`);
  try {
    await tts.ttsPromise(speechText, audioPath);
    return fs.readFileSync(audioPath);
  } finally {
    if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);
  }
}

function firstString(value) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstString(item);
      if (found) return found;
    }
  }
  return "";
}

function normalizeTranslationTarget(to) {
  if (to === "en" || to === "zh-CN") return to;
  const error = new Error("Unsupported translation target");
  error.status = 400;
  throw error;
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "User-Agent": "JPTyping/1.0", ...(options.headers || {}) },
    signal: options.signal || AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Translation source returned ${response.status}`);
  return response.json();
}

async function fetchText(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36",
      ...(options.headers || {}),
    },
    signal: options.signal || AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Translation source returned ${response.status}`);
  return response.text();
}

async function translateTextWithGooglePackage(source, to) {
  const result = await translate(source, { tld: "cn", from: "ja", to });
  return firstString(result?.data?.[0]).trim();
}

async function translateTextWithGoogleHttp(source, to) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ja" +
    `&tl=${encodeURIComponent(to)}&dt=t&q=${encodeURIComponent(source)}`;
  const data = await fetchJson(url);
  return Array.isArray(data?.[0]) ? data[0].map((part) => part?.[0] || "").join("").trim() : "";
}

function decodeHtmlEntities(value) {
  return String(value || "")
    .replaceAll("&quot;", "\"")
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function bingTargetLanguage(to) {
  return to === "zh-CN" ? "zh-Hans" : "en";
}

function extractBingAuth(html) {
  const ig = html.match(/IG:"([^"]+)"/)?.[1] || html.match(/"IG":"([^"]+)"/)?.[1];
  const iid =
    html.match(/data-iid="([^"]+)"/)?.[1] ||
    html.match(/"data-iid":"([^"]+)"/)?.[1] ||
    "translator.5028";
  const params = html.match(/params_AbusePreventionHelper\s*=\s*\[(\d+),"([^"]+)",(\d+)\]/);
  if (!ig || !params) throw new Error("Bing translator auth was not found");
  return { ig, iid, key: params[1], token: params[2] };
}

async function translateTextWithBingWeb(source, to) {
  const html = await fetchText("https://www.bing.com/translator");
  const auth = extractBingAuth(html);
  const body = new URLSearchParams({
    fromLang: "ja",
    text: source,
    to: bingTargetLanguage(to),
    token: auth.token,
    key: auth.key,
  });
  const data = await fetchJson(
    `https://www.bing.com/ttranslatev3?isVertical=1&IG=${encodeURIComponent(auth.ig)}&IID=${encodeURIComponent(auth.iid)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: "https://www.bing.com/translator",
      },
      body,
    },
  );
  return String(data?.[0]?.translations?.[0]?.text || "").trim();
}

async function translateTextWithMyMemory(source, to) {
  const langpair = `ja|${to === "zh-CN" ? "zh-CN" : "en"}`;
  const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(source)}` +
    `&langpair=${encodeURIComponent(langpair)}`;
  const data = await fetchJson(url);
  return String(data?.responseData?.translatedText || "").trim();
}

function isUsefulTranslation(source, translated) {
  const value = String(translated || "").trim();
  if (!value) return false;
  if (value === source) return false;
  if (/^(translation failed|invalid|no query specified)$/i.test(value)) return false;
  return true;
}

async function translateTextWithFallbacks(source, to) {
  const translators = [translateTextWithGooglePackage, translateTextWithGoogleHttp, translateTextWithBingWeb, translateTextWithMyMemory];
  const errors = [];
  for (const translator of translators) {
    try {
      const translated = await translator(source, to);
      if (isUsefulTranslation(source, translated)) return translated;
    } catch (error) {
      errors.push(error.message);
    }
  }
  throw new Error(`Translation failed: ${errors.join("; ") || "empty response"}`);
}

async function translatePracticeText(text, target) {
  const source = String(text || "").trim().slice(0, 2000);
  if (!source) {
    const error = new Error("Text is required");
    error.status = 400;
    throw error;
  }

  const to = normalizeTranslationTarget(target);
  const translated = await translateTextWithFallbacks(source, to);
  return { text: translated, to };
}

async function translatePracticeTargets(text, targets) {
  const normalizedTargets = [...new Set(targets.map(normalizeTranslationTarget))];
  const translations = await Promise.all(
    normalizedTargets.map(async (target) => {
      try {
        return await translatePracticeText(text, target);
      } catch {
        return { text: "翻译暂不可用", to: target };
      }
    }),
  );
  return { translations };
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.url === "/api/data" && request.method === "GET") {
      const body = readStateFromDatabase();
      if (!body) {
        send(response, 404, JSON.stringify({ error: "No SQLite data yet" }), "application/json; charset=utf-8");
        return;
      }
      send(response, 200, body, "application/json; charset=utf-8");
      return;
    }

    if (request.url === "/api/data" && request.method === "POST") {
      const body = await readBody(request);
      JSON.parse(body);
      saveStateToDatabase(body);
      send(response, 200, JSON.stringify({ ok: true }), "application/json; charset=utf-8");
      return;
    }

    if (request.url === "/api/tts" && request.method === "POST") {
      const body = await readBody(request);
      const payload = JSON.parse(body);
      const audio = await createEdgeTtsAudio(payload);
      sendAudio(response, audio);
      return;
    }

    if (request.url === "/api/translate" && request.method === "POST") {
      const body = await readBody(request);
      const payload = JSON.parse(body);
      const translation = Array.isArray(payload.targets)
        ? await translatePracticeTargets(payload.text, payload.targets)
        : await translatePracticeText(payload.text, payload.to);
      send(response, 200, JSON.stringify(translation), "application/json; charset=utf-8");
      return;
    }

    if (request.url === "/api/speech-recognition" && request.method === "POST") {
      const audio = await readBinaryBody(request);
      const transcript = await recognizeJapaneseSpeech(audio);
      send(response, 200, JSON.stringify({ text: transcript }), "application/json; charset=utf-8");
      return;
    }

    if (request.url === "/api/import-url" && request.method === "POST") {
      const body = await readBody(request);
      const payload = JSON.parse(body);
      const article = await fetchReadableArticle(payload.url);
      send(response, 200, JSON.stringify(article), "application/json; charset=utf-8");
      return;
    }

    const filePath = safeStaticPath(request.url);
    if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      send(response, 404, "Not found");
      return;
    }

    const type = mimeTypes[path.extname(filePath)] || "application/octet-stream";
    response.writeHead(200, { "Content-Type": type });
    fs.createReadStream(filePath).pipe(response);
  } catch (error) {
    send(response, error.status || 500, JSON.stringify({ error: error.message }), "application/json; charset=utf-8");
  }
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the existing server or run with PORT=4174 npm start.`);
    process.exit(1);
  }
  throw error;
});

initDatabase();

server.listen(port, "127.0.0.1", () => {
  console.log(`JPTyping running at http://127.0.0.1:${port}`);
  console.log(`SQLite data file: ${dataDbFile}`);
});
