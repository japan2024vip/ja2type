const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("practice input target follows original text in normal mode and romaji in romaji mode", () => {
  assert.match(html, /<select id="practiceMode" aria-label="练习方式">[\s\S]*?<option value="romaji" selected>罗马音练习<\/option>/);
  assert.match(app, /function practiceMode\(\)\s*{[\s\S]*?return \$\("#practiceMode"\)\?\.value \|\| "romaji";[\s\S]*?}/);
  assert.match(
    app,
    /function currentInputTarget\(\)\s*{[\s\S]*?if \(practiceMode\(\) === "romaji"\) return \{ text: sentenceRomajiTarget\(sentence\), units: \[\], kind: "romaji" \};[\s\S]*?return \{ text: sentence\.text, units: currentAnnotationUnits\(lesson\), kind: "original" \};[\s\S]*?}/,
  );
});

test("practice progress uses the same target that the input follows", () => {
  assert.match(app, /const targetChars = totalInputTargetChars\(selectedLesson\(\)\);/);
  assert.match(app, /function totalInputTargetChars\(lesson\)\s*{[\s\S]*?return sum \+ \[\.\.\.sentenceRomajiTarget\(sentence\)\]\.length;[\s\S]*?return sum \+ \[\.\.\.sentence\.text\]\.length;/);
});

test("romaji targets only use kana readings and never fall back to kanji characters", () => {
  assert.match(app, /function kanaReadingForRomaji\(unit\)\s*{/);
  assert.doesNotMatch(app, /readings\.push\(units\[index\]\.reading \|\| toHiragana\(units\[index\]\.char\)\)/);
  assert.match(app, /const reading = readings\.join\(""\);\s*if \(!reading\) continue;/);
});

test("practice display options can hide original text, readings, and romaji guide without changing input target", () => {
  assert.match(html, /<div class="hide-options" aria-label="隐藏显示">[\s\S]*?<span>隐藏显示<\/span>[\s\S]*?<input id="hideOriginalToggle" type="checkbox" \/>[\s\S]*?隐藏原文[\s\S]*?<input id="hideReadingToggle" type="checkbox" \/>[\s\S]*?隐藏注音[\s\S]*?<input id="hideRomajiToggle" type="checkbox" \/>[\s\S]*?隐藏罗马音/);
  assert.match(app, /function applyPracticeVisibilityOptions\(\)\s*{/);
  assert.match(app, /textDisplay\.classList\.toggle\("hide-original", \$\("#hideOriginalToggle"\)\?\.checked\);/);
  assert.match(app, /textDisplay\.classList\.toggle\("hide-reading", \$\("#hideReadingToggle"\)\?\.checked\);/);
  assert.match(app, /romajiGuide\.classList\.toggle\("hide-romaji", \$\("#hideRomajiToggle"\)\?\.checked\);/);
});

test("completed course prompts user to practice again or finish and leave", () => {
  assert.match(html, /<div class="practice-complete-overlay" id="practiceCompleteOverlay" hidden>/);
  assert.match(html, /<button class="secondary-button" id="practiceAgain" type="button">再练一次<\/button>/);
  assert.match(html, /<button class="primary-button" id="completePracticeExit" type="button">完成<\/button>/);
  assert.match(css, /\.practice-complete-dialog\s*{[\s\S]*?width:\s*min\(420px,\s*calc\(100vw - 32px\)\);/);
  assert.match(css, /\.practice-complete-dialog\s*{[\s\S]*?border-radius:\s*6px;[\s\S]*?padding:\s*16px;/);
  assert.match(css, /body\.practice-active \.practice-complete-dialog \.hint\s*{[\s\S]*?width:\s*auto;[\s\S]*?margin:\s*0;[\s\S]*?text-align:\s*left;/);
  assert.match(css, /\.practice-complete-dialog \.form-actions\s*{[\s\S]*?width:\s*100%;[\s\S]*?justify-content:\s*flex-end;/);
  assert.match(app, /function showPracticeCompletePrompt\(\)\s*{/);
  assert.match(app, /async function finishPractice\(\)\s*{[\s\S]*?saveState\(\);\s*showPracticeCompletePrompt\(\);[\s\S]*?}/);
  assert.match(app, /function practiceAgain\(\)\s*{[\s\S]*?practice\.sentenceIndex = 0;[\s\S]*?renderPractice\(\);/);
  assert.match(app, /function completePracticeAndExit\(\)\s*{[\s\S]*?setView\("courses"\);/);
});

test("practice header has a manual read button before options and reads the current sentence", () => {
  assert.match(
    html,
    /<button class="icon-button" id="readCurrentPractice" type="button" title="朗读" aria-label="朗读">[\s\S]*?<svg class="practice-icon"[\s\S]*?<\/svg>[\s\S]*?<\/button>\s*<button class="icon-button" id="togglePracticeOptions"/,
  );
  assert.match(html, /<button class="icon-button" id="togglePracticeOptions" type="button" title="条件" aria-label="条件">[\s\S]*?<svg class="practice-icon"/);
  assert.match(html, /<button class="icon-button" id="togglePracticeStats" type="button" title="统计" aria-label="统计">[\s\S]*?<svg class="practice-icon"/);
  assert.match(html, /<button class="icon-button" id="restartPractice" type="button" title="重来" aria-label="重来">[\s\S]*?<svg class="practice-icon"/);
  assert.match(html, /<button class="icon-button" id="closePractice" type="button" title="关闭" aria-label="关闭">[\s\S]*?<svg class="practice-icon"/);
  assert.match(html, /<button class="icon-button primary-icon-button" id="finishPractice" type="button" title="完成" aria-label="完成">[\s\S]*?<svg class="practice-icon"/);
  assert.doesNotMatch(html, /id="readCurrentPractice"[^>]*>读<\/button>/);
  assert.doesNotMatch(html, /id="restartPractice"[^>]*>重来<\/button>/);
  assert.match(app, /function readCurrentPractice\(\)\s*{[\s\S]*?speakSentenceIfNeeded\(currentSentence\(lesson\)\.text,\s*true\);[\s\S]*?}/);
  assert.match(app, /async function speakSentenceIfNeeded\(text,\s*forceRead = false\)\s*{[\s\S]*?if \(!forceRead && !\$\("#autoReadToggle"\)\?\.checked\)/);
  assert.match(app, /\$\("#readCurrentPractice"\)\.addEventListener\("click", readCurrentPractice\);/);
});

test("practice header has speech input that prefers Web Speech and falls back to local Vosk", () => {
  assert.match(
    html,
    /<button class="icon-button" id="speechPractice" type="button" title="语音输入" aria-label="语音输入">[\s\S]*?<svg class="practice-icon"/,
  );
  assert.match(html, /id="readCurrentPractice"[\s\S]*?id="speechPractice"[\s\S]*?id="togglePracticeOptions"/);
  assert.match(app, /function startSpeechPractice\(\)/);
  assert.match(app, /function recognizeWithWebSpeech\(\)/);
  assert.match(app, /function recognizeWithVosk\(\)/);
  assert.match(app, /const SpeechRecognition = window\.SpeechRecognition \|\| window\.webkitSpeechRecognition;/);
  assert.match(app, /fetch\("\/api\/speech-recognition"/);
  assert.match(app, /function applySpeechPracticeText\(text\)[\s\S]*?\$\("#typingInput"\)\.value = normalized;[\s\S]*?handleTypingInput\(false\);/);
  assert.match(app, /function speechMatchedInputPrefix\(text\)/);
  assert.match(app, /function speechOriginalSegments\(sentence\)/);
  assert.match(app, /function speechBestSegmentPrefix\(speechText, segments\)/);
  assert.match(app, /function romajiPrefixForOriginalEnd\(sentence, originalEnd\)/);
  assert.match(app, /speechTextForCurrentTarget\(text\)[\s\S]*?const matched = speechMatchedInputPrefix\(value\);[\s\S]*?if \(matched\) return matched;/);
  assert.match(app, /function openSpeechDialog\(\)/);
  assert.match(app, /function closeSpeechDialog\(\)/);
  assert.match(app, /async function runSpeechRecognitionIntoDialog\(\)/);
  assert.match(app, /function setSpeechDialogStatus\(key\)/);
  assert.match(app, /function setSpeechTranscript\(text\)/);
  assert.match(app, /startSpeechPractice\(\)[\s\S]*?openSpeechDialog\(\);[\s\S]*?runSpeechRecognitionIntoDialog\(\);/);
  assert.doesNotMatch(app, /if \(!text\) text = await recognizeWithVosk\(\);\s*applySpeechPracticeText\(text\);/);
  assert.match(app, /function applySpeechDialogTranscript\(\)[\s\S]*?const text = \$\("#speechTranscript"\)\.value;[\s\S]*?applySpeechPracticeText\(text\);[\s\S]*?closeSpeechDialog\(\);/);
  assert.match(app, /\$\("#speechPractice"\)\.addEventListener\("click", startSpeechPractice\);/);
  assert.match(app, /\$\("#speechRetry"\)\.addEventListener\("click", \(\) => \{[\s\S]*?setSpeechTranscript\(""\);[\s\S]*?runSpeechRecognitionIntoDialog\(\);[\s\S]*?}\);/);
  assert.match(app, /\$\("#speechCancel"\)\.addEventListener\("click", closeSpeechDialog\);/);
  assert.match(app, /\$\("#speechApply"\)\.addEventListener\("click", applySpeechDialogTranscript\);/);
});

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
  assert.match(css, /\.speech-dialog\s*{[\s\S]*?width:\s*min\(420px,\s*calc\(100vw - 32px\)\);/);
  assert.match(css, /\.speech-dialog\s*{[\s\S]*?border-radius:\s*6px;[\s\S]*?padding:\s*16px;/);
  assert.match(css, /\.speech-dialog\s*{[\s\S]*?transform:\s*translate\(var\(--speech-dialog-x,\s*0px\),\s*var\(--speech-dialog-y,\s*0px\)\);/);
  assert.match(css, /\.speech-dialog \.panel-header\s*{[\s\S]*?cursor:\s*move;[\s\S]*?touch-action:\s*none;/);
  assert.match(css, /body\.practice-active \.speech-dialog \.hint\s*{[\s\S]*?width:\s*auto;[\s\S]*?margin:\s*0;[\s\S]*?text-align:\s*left;/);
  assert.match(css, /#speechTranscript\s*{[\s\S]*?box-sizing:\s*border-box;[\s\S]*?width:\s*100%;[\s\S]*?min-height:\s*92px;[\s\S]*?font-size:\s*15px;/);
  assert.match(app, /function startSpeechDialogDrag\(event\)\s*{[\s\S]*?speechDialogDrag = \{[\s\S]*?originX: speechDialogPosition\.x,[\s\S]*?originY: speechDialogPosition\.y,/);
  assert.match(app, /function clampSpeechDialogPosition\(x = speechDialogPosition\.x, y = speechDialogPosition\.y\)\s*{[\s\S]*?window\.innerWidth[\s\S]*?window\.innerHeight[\s\S]*?setSpeechDialogPosition\(nextX, nextY\);/);
  assert.match(app, /function setupSpeechDialogDrag\(\)\s*{[\s\S]*?handle\.addEventListener\("pointerdown", startSpeechDialogDrag\);[\s\S]*?window\.addEventListener\("pointermove", dragSpeechDialog\);/);
  assert.match(app, /setupSpeechDialogDrag\(\);/);
});

test("practice page has middle-right lesson navigation icon buttons", () => {
  assert.match(html, /<div class="practice-lesson-nav" aria-label="课程切换">[\s\S]*?<button class="icon-button" id="prevLessonPractice" type="button" title="上一节" aria-label="上一节">[\s\S]*?<svg class="practice-icon"[\s\S]*?<\/button>[\s\S]*?<button class="icon-button" id="nextLessonPractice" type="button" title="下一节" aria-label="下一节">[\s\S]*?<svg class="practice-icon"/);
  assert.doesNotMatch(html, /id="prevLessonPractice"[^>]*>上一节<\/button>/);
  assert.doesNotMatch(html, /id="nextLessonPractice"[^>]*>下一节<\/button>/);
  assert.match(css, /\.practice-lesson-nav,\s*\.practice-sentence-nav\s*{[\s\S]*?position:\s*fixed;[\s\S]*?right:\s*24px;[\s\S]*?transform:\s*translateY\(-50%\);/);
  assert.match(css, /\.practice-lesson-nav\s*{[\s\S]*?top:\s*calc\(50% - 48px\);/);
  assert.match(css, /\.practice-lesson-nav \.icon-button:disabled,\s*\.practice-sentence-nav \.icon-button:disabled\s*{[\s\S]*?opacity:\s*0\.38;/);
  assert.match(app, /function currentPracticeLessonIndex\(\)\s*{/);
  assert.match(app, /function updatePracticeLessonNav\(\)\s*{[\s\S]*?previousButton\.disabled = !previousLesson;[\s\S]*?nextButton\.disabled = !nextLesson;[\s\S]*?previousButton\.title = previousLesson \? t\("button\.prevLessonNamed", \{ title: previousLesson\.title \}\) : t\("button\.prevLesson"\);[\s\S]*?nextButton\.title = nextLesson \? t\("button\.nextLessonNamed", \{ title: nextLesson\.title \}\) : t\("button\.nextLesson"\);[\s\S]*?previousButton\.setAttribute\("aria-label", previousButton\.title\);[\s\S]*?nextButton\.setAttribute\("aria-label", nextButton\.title\);/);
  assert.match(app, /function switchPracticeLesson\(offset\)\s*{[\s\S]*?const lesson = state\.lessons\[index \+ offset\];[\s\S]*?startLessonPractice\(lesson\.id\);[\s\S]*?}/);
  assert.match(app, /updatePracticeLessonNav\(\);[\s\S]*?updateLiveMetrics\(\);/);
  assert.match(app, /\$\("#prevLessonPractice"\)\.addEventListener\("click", \(\) => switchPracticeLesson\(-1\)\);/);
  assert.match(app, /\$\("#nextLessonPractice"\)\.addEventListener\("click", \(\) => switchPracticeLesson\(1\)\);/);
});

test("practice page has distinct current-sentence navigation icon buttons", () => {
  assert.match(html, /<div class="practice-sentence-nav" aria-label="句子切换">[\s\S]*?<button class="icon-button" id="prevSentencePractice" type="button" title="上一句" aria-label="上一句">[\s\S]*?<path d="M15 18l-6-6 6-6"><\/path>[\s\S]*?<button class="icon-button" id="nextSentencePractice" type="button" title="下一句" aria-label="下一句">[\s\S]*?<path d="M9 6l6 6-6 6"><\/path>/);
  assert.doesNotMatch(html, /id="prevSentencePractice"[^>]*>上一句<\/button>/);
  assert.doesNotMatch(html, /id="nextSentencePractice"[^>]*>下一句<\/button>/);
  assert.match(css, /\.practice-sentence-nav\s*{[\s\S]*?top:\s*calc\(50% \+ 48px\);/);
  assert.match(app, /function updatePracticeSentenceNav\(sentences = null\)\s*{[\s\S]*?previousButton\.disabled = !previousSentence;[\s\S]*?nextButton\.disabled = !nextSentence;[\s\S]*?previousButton\.title = previousSentence \? t\("button\.prevSentenceNumber", \{ number: practice\.sentenceIndex \}\) : t\("button\.prevSentence"\);[\s\S]*?nextButton\.title = nextSentence \? t\("button\.nextSentenceNumber", \{ number: practice\.sentenceIndex \+ 2 \}\) : t\("button\.nextSentence"\);[\s\S]*?previousButton\.setAttribute\("aria-label", previousButton\.title\);[\s\S]*?nextButton\.setAttribute\("aria-label", nextButton\.title\);/);
  assert.match(app, /function switchPracticeSentence\(offset\)\s*{[\s\S]*?const nextIndex = practice\.sentenceIndex \+ offset;[\s\S]*?if \(nextIndex < 0 \|\| nextIndex >= sentences\.length\) return;[\s\S]*?resetPractice\(false\);[\s\S]*?practice\.sentenceIndex = nextIndex;[\s\S]*?renderPractice\(\);[\s\S]*?\$\("#typingInput"\)\.focus\(\);[\s\S]*?}/);
  assert.match(app, /updatePracticeSentenceNav\(sentences\);[\s\S]*?updateLiveMetrics\(\);/);
  assert.match(app, /\$\("#prevSentencePractice"\)\.addEventListener\("click", \(\) => switchPracticeSentence\(-1\)\);/);
  assert.match(app, /\$\("#nextSentencePractice"\)\.addEventListener\("click", \(\) => switchPracticeSentence\(1\)\);/);
});

test("practice page lets the conditions panel choose multiple translations shown as text only", () => {
  assert.match(html, /<div class="translation-options" aria-label="翻译语言">[\s\S]*?<input class="translation-toggle" type="checkbox" value="en" \/>[\s\S]*?英语[\s\S]*?<input class="translation-toggle" type="checkbox" value="zh-CN" \/>[\s\S]*?简体中文/);
  assert.doesNotMatch(html, /不翻译/);
  assert.match(html, /<div class="text-display" id="textDisplay" aria-label="待输入文本">[\s\S]*?<div class="translation-panel" id="translationPanel" aria-label="原文翻译" hidden>/);
  assert.match(html, /<div id="translationItems"><\/div>/);
  assert.match(app, /const translationCache = new Map\(\);/);
  assert.match(app, /function renderPracticeTranslations\(lesson\)\s*{/);
  assert.match(app, /const modes = selectedTranslationModes\(\);/);
  assert.match(app, /translationPanel\.hidden = modes\.length === 0;/);
  assert.match(app, /body:\s*JSON\.stringify\(\{ text, targets: missingModes \}\),/);
  assert.match(app, /renderPracticeTranslations\(lesson\);/);
});

test("practice conditions panel floats centered and adapts its option layout", () => {
  assert.match(html, /<div class="practice-popover options-popover" id="practiceOptionsPanel" hidden>/);
  assert.match(html, /<label class="option-field">[\s\S]*?练习方式/);
  assert.match(css, /\.options-popover\s*{[\s\S]*?position:\s*fixed;[\s\S]*?top:\s*50%;[\s\S]*?left:\s*50%;[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);[\s\S]*?transform:\s*translate\(-50%,\s*-50%\);/);
  assert.match(css, /\.option-field,\s*\.translation-options,\s*\.hide-options\s*{[\s\S]*?min-width:\s*0;[\s\S]*?padding:\s*12px;/);
  assert.match(css, /\.translation-options\s*{[\s\S]*?grid-column:\s*1 \/ -1;[\s\S]*?grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(140px,\s*1fr\)\);/);
  assert.match(css, /\.translation-options > span\s*{[\s\S]*?grid-column:\s*1 \/ -1;/);
  assert.match(css, /\.hide-options-grid\s*{[\s\S]*?grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);/);
  assert.match(css, /@media \(max-width:\s*680px\)\s*{[\s\S]*?\.options-popover\s*{[\s\S]*?grid-template-columns:\s*1fr;/);
  assert.doesNotMatch(app, /practiceOptionsPanel"\)\.addEventListener\("mouseleave"/);
});

test("practice conditions panel closes when clicking outside the centered panel", () => {
  assert.match(app, /function closePracticeOptionsOnOutsideClick\(event\)\s*{/);
  assert.match(app, /if \(panel\.hidden\) return;/);
  assert.match(app, /if \(panel\.contains\(event\.target\) \|\| trigger\.contains\(event\.target\)\) return;/);
  assert.match(app, /panel\.hidden = true;/);
  assert.match(app, /document\.addEventListener\("pointerdown", closePracticeOptionsOnOutsideClick\);/);
});
