const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const server = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");

test("server exposes a Vosk speech-recognition endpoint using the local Japanese model", () => {
  assert.match(server, /const voskModelPath = path\.join\(root, "model-ja"\);/);
  assert.match(server, /function readBinaryBody\(request\)/);
  assert.match(server, /function parsePcmWav\(buffer\)/);
  assert.match(server, /function effectiveVoskModelPath\(\)/);
  assert.match(server, /async function recognizeJapaneseSpeech\(audioBuffer\)/);
  assert.match(server, /function recognizeJapaneseSpeechWithPython\(audioBuffer\)/);
  assert.match(server, /require\("vosk"\)/);
  assert.match(server, /new voskModule\.Model\(modelPath\)/);
  assert.match(server, /new vosk\.Recognizer\(\{ model: getVoskModel\(\), sampleRate: wav\.sampleRate \}\)/);
  assert.match(server, /from vosk import Model, KaldiRecognizer/);
  assert.match(server, /PYTHONPATH: \[pythonPath, process\.env\.PYTHONPATH\]\.filter\(Boolean\)\.join\(path\.delimiter\)/);
  assert.match(server, /request\.url === "\/api\/speech-recognition" && request\.method === "POST"/);
  assert.match(server, /send\(response, 200, JSON\.stringify\(\{ text: transcript \}\), "application\/json; charset=utf-8"\);/);
});
