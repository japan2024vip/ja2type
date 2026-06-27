const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("uses Clean Store Muji tokens with warm paper accents", () => {
  assert.match(css, /--bg:\s*#faf9f5;/);
  assert.match(css, /--surface:\s*#ffffff;/);
  assert.match(css, /--line:\s*#ded8cc;/);
  assert.match(css, /--primary:\s*#7b2d25;/);
  assert.match(css, /--soft:\s*#f1ede5;/);
  assert.doesNotMatch(css, /--primary:\s*#6f9f7a;/);
});

test("uses compact Muji geometry for controls and rows", () => {
  assert.match(css, /select,\s*\ninput,\s*\ntextarea\s*{[\s\S]*?border-radius:\s*6px;/);
  assert.match(css, /\.course-row\s*{[\s\S]*?border-radius:\s*6px;/);
  assert.match(
    css,
    /\.primary-button,\s*\n\.secondary-button,\s*\n\.ghost-button,\s*\n\.file-button\s*{[\s\S]*?border-radius:\s*4px;/,
  );
});

test("keeps mobile quick stat labels from awkward single-character wrapping", () => {
  assert.match(css, /@media \(max-width:\s*680px\) {[\s\S]*?\.quick-stats div\s*{[\s\S]*?justify-items:\s*center;/);
  assert.match(css, /@media \(max-width:\s*680px\) {[\s\S]*?\.quick-stats \.label,\s*\n\s*\.quick-stats strong\s*{[\s\S]*?white-space:\s*nowrap;/);
});

test("practice page original text is 10px smaller than the large focus size", () => {
  assert.match(css, /body\.practice-active \.text-display\s*{[\s\S]*?margin:\s*5px auto 28px;/);
  assert.match(css, /body\.practice-active \.text-display\s*{[\s\S]*?font-size:\s*clamp\(10px,\s*calc\(2\.5vw - 10px\),\s*24px\);/);
});

test("practice page hides the real input box so typing follows the displayed line", () => {
  assert.match(css, /body\.practice-active #typingInput\s*{[\s\S]*?position:\s*fixed;/);
  assert.match(css, /body\.practice-active #typingInput\s*{[\s\S]*?opacity:\s*0;/);
  assert.doesNotMatch(css, /body\.practice-active #typingInput\s*{[\s\S]*?border-bottom:\s*2px solid var\(--line\);/);
});

test("practice display hiding uses visibility styles that preserve typing layout", () => {
  assert.match(css, /\.text-display\.hide-original \.char\s*{[\s\S]*?color:\s*transparent;/);
  assert.match(css, /\.text-display\.hide-reading \.char-reading\s*{[\s\S]*?visibility:\s*hidden;/);
  assert.match(css, /\.romaji-guide\.hide-romaji \.romaji-char\s*{[\s\S]*?color:\s*transparent;/);
  assert.match(css, /\.practice-complete-overlay\s*{[\s\S]*?position:\s*fixed;/);
});
