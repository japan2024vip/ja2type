const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const server = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");

test("server exposes a practice translation endpoint with fallback translators", () => {
  assert.match(server, /require\("google-translate-open-api"\)\.default/);
  assert.match(server, /async function translatePracticeText\(text,\s*target\)\s*{/);
  assert.match(server, /async function translatePracticeTargets\(text,\s*targets\)\s*{/);
  assert.match(server, /function normalizeTranslationTarget\(to\)\s*{/);
  assert.match(server, /async function translateTextWithFallbacks\(source,\s*to\)\s*{/);
  assert.match(server, /translateTextWithGooglePackage\(source,\s*to\)/);
  assert.match(server, /translateTextWithGoogleHttp\(source,\s*to\)/);
  assert.match(server, /translateTextWithBingWeb\(source,\s*to\)/);
  assert.match(server, /translateTextWithMyMemory\(source,\s*to\)/);
  assert.match(server, /return \{ text: translated, to \};/);
  assert.match(server, /const translation = Array\.isArray\(payload\.targets\)[\s\S]*?translatePracticeTargets\(payload\.text,\s*payload\.targets\)[\s\S]*?translatePracticeText\(payload\.text,\s*payload\.to\);/);
  assert.match(server, /if \(request\.url === "\/api\/translate" && request\.method === "POST"\)/);
  assert.match(server, /send\(response,\s*200,\s*JSON\.stringify\(translation\),\s*"application\/json; charset=utf-8"\);/);
});
