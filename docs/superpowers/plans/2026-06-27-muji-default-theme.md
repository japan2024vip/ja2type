# Muji Default Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the JPTyping default page theme a Clean Store Muji style with a subtle warm paper feel.

**Architecture:** This is a CSS design-system change in the existing static single-page app. The implementation updates tokens and component rules in `styles.css`, bumps the stylesheet cache query in `index.html`, and adds a small CSS regression test.

**Tech Stack:** HTML, CSS, Node.js `node:test`.

---

## File Structure

- Modify `styles.css`: source of visual theme tokens and component styling.
- Modify `index.html`: bump the stylesheet query string so browsers fetch the new CSS.
- Create `test/muji-theme.test.js`: regression test that validates the default Muji theme contract.

### Task 1: Add CSS Theme Regression Test

**Files:**
- Create: `test/muji-theme.test.js`

- [ ] **Step 1: Write the failing test**

```js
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
  assert.match(css, /\.primary-button,\s*\n\.secondary-button,\s*\n\.ghost-button,\s*\n\.file-button\s*{[\s\S]*?border-radius:\s*4px;/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test test/muji-theme.test.js`

Expected: FAIL because current CSS still uses green tokens and larger rounded controls.

### Task 2: Implement Muji Theme CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Update global tokens**

Set `:root` to the Clean Store Muji palette:

```css
:root {
  --bg: #faf9f5;
  --surface: #ffffff;
  --ink: #24211d;
  --muted: #777268;
  --line: #ded8cc;
  --primary: #7b2d25;
  --primary-strong: #5f241f;
  --accent: #b85c38;
  --soft: #f1ede5;
  --warn: #fff1e4;
  --shadow: 0 12px 30px rgba(37, 32, 24, 0.06);
}
```

- [ ] **Step 2: Replace component colors and radii**

Update existing rules so panels, rows, cards, fields, popovers, buttons, practice highlights, and code previews use the new tokens and compact `4px` to `6px` radii.

- [ ] **Step 3: Keep layout unchanged**

Do not change grid templates, view visibility, JavaScript class hooks, or DOM structure.

- [ ] **Step 4: Run theme test**

Run: `node --test test/muji-theme.test.js`

Expected: PASS.

### Task 3: Cache Bust And Verify

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Bump stylesheet query**

Change `./styles.css?v=20260627a` to `./styles.css?v=20260627b`.

- [ ] **Step 2: Run all tests**

Run: `npm test`

Expected: all tests pass.

- [ ] **Step 3: Run the app**

Run: `npm start`

Expected: server starts and serves the local app.

- [ ] **Step 4: Browser visual check**

Open the local app and verify desktop and mobile widths for course management and practice mode: no overlapping text, no awkward button wrapping, warm Muji palette visible, and no accidental green default theme remains.
