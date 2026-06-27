# Speech Confirmation Dialog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a speech confirmation dialog so recognized Japanese text is visible and editable before it is matched against the current practice content.

**Architecture:** Keep the existing speech recognition backends and matching helpers. Change the frontend flow so the speech button opens a modal, recognition writes into the modal text area, and only the explicit match action writes into `#typingInput` and calls `handleTypingInput(false)`.

**Tech Stack:** Plain HTML, CSS, browser JavaScript, Node built-in test runner.

---

### Task 1: Add Dialog Markup And Styling

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Test: `test/practice-input-target.test.js`

- [ ] **Step 1: Write the failing test**

Add a test to `test/practice-input-target.test.js` asserting the dialog exists:

```js
test("speech input opens a confirmation dialog before matching practice", () => {
  assert.match(html, /<div class="speech-dialog-overlay" id="speechDialogOverlay" hidden>/);
  assert.match(html, /<section class="speech-dialog" role="dialog" aria-modal="true" aria-labelledby="speechDialogTitle">/);
  assert.match(html, /<h3 id="speechDialogTitle">语音输入<\/h3>/);
  assert.match(html, /<p class="hint" id="speechDialogStatus">/);
  assert.match(html, /<textarea id="speechTranscript" spellcheck="false"/);
  assert.match(html, /<button class="secondary-button" id="speechRetry" type="button">重新录音<\/button>/);
  assert.match(html, /<button class="secondary-button" id="speechCancel" type="button">取消<\/button>/);
  assert.match(html, /<button class="primary-button" id="speechApply" type="button">匹配练习<\/button>/);
  assert.match(css, /\.speech-dialog-overlay\s*{[\s\S]*?position:\s*fixed;/);
  assert.match(css, /\.speech-dialog\s*{[\s\S]*?width:\s*min\(520px,\s*calc\(100vw - 32px\)\);/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- test/practice-input-target.test.js`

Expected: FAIL because `speechDialogOverlay` is missing.

- [ ] **Step 3: Add minimal HTML/CSS**

Add the dialog near the existing practice complete overlay in `index.html`, and add centered overlay styles in `styles.css`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- test/practice-input-target.test.js`

Expected: PASS for the new dialog markup test.

### Task 2: Route Recognition Into The Dialog

**Files:**
- Modify: `app.js`
- Test: `test/practice-input-target.test.js`

- [ ] **Step 1: Write the failing test**

Extend the speech test so it requires these functions and flow:

```js
assert.match(app, /function openSpeechDialog\(\)/);
assert.match(app, /function closeSpeechDialog\(\)/);
assert.match(app, /async function runSpeechRecognitionIntoDialog\(\)/);
assert.match(app, /function setSpeechDialogStatus\(key\)/);
assert.match(app, /function setSpeechTranscript\(text\)/);
assert.match(app, /startSpeechPractice\(\)[\s\S]*?openSpeechDialog\(\);[\s\S]*?runSpeechRecognitionIntoDialog\(\);/);
assert.doesNotMatch(app, /if \(!text\) text = await recognizeWithVosk\(\);\s*applySpeechPracticeText\(text\);/);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- test/practice-input-target.test.js`

Expected: FAIL because the dialog helper functions do not exist and speech still applies immediately.

- [ ] **Step 3: Implement dialog recognition flow**

Update `startSpeechPractice()` to open the dialog and call `runSpeechRecognitionIntoDialog()`. Move the online Web Speech and offline Vosk recognition sequence into `runSpeechRecognitionIntoDialog()`. It writes the raw recognized text to `#speechTranscript` and updates `#speechDialogStatus`; it does not call `applySpeechPracticeText()`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- test/practice-input-target.test.js`

Expected: PASS for recognition routing.

### Task 3: Apply, Retry, Cancel Actions

**Files:**
- Modify: `app.js`
- Test: `test/practice-input-target.test.js`

- [ ] **Step 1: Write the failing test**

Add assertions for explicit actions:

```js
assert.match(app, /function applySpeechDialogTranscript\(\)[\s\S]*?const text = \$\("#speechTranscript"\)\.value;[\s\S]*?applySpeechPracticeText\(text\);[\s\S]*?closeSpeechDialog\(\);/);
assert.match(app, /\$\("#speechRetry"\)\.addEventListener\("click", \(\) => \{[\s\S]*?setSpeechTranscript\(""\);[\s\S]*?runSpeechRecognitionIntoDialog\(\);[\s\S]*?}\);/);
assert.match(app, /\$\("#speechCancel"\)\.addEventListener\("click", closeSpeechDialog\);/);
assert.match(app, /\$\("#speechApply"\)\.addEventListener\("click", applySpeechDialogTranscript\);/);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- test/practice-input-target.test.js`

Expected: FAIL because action handlers do not exist.

- [ ] **Step 3: Implement actions**

Add `applySpeechDialogTranscript()`, wire `speechRetry`, `speechCancel`, and `speechApply` in `bindEvents()`, and keep empty transcript errors inside the dialog.

- [ ] **Step 4: Run focused and full tests**

Run:

```bash
node --check app.js
npm test -- test/practice-input-target.test.js
npm test
```

Expected: all commands pass.
