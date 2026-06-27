const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("course management uses a full-screen lesson editor overlay", () => {
  assert.match(html, /<div class="lesson-editor-overlay" id="lessonEditorOverlay" hidden>/);
  assert.match(html, /<button class="secondary-button" id="closeLessonEditor" type="button">关闭<\/button>/);
  assert.match(html, /<button class="secondary-button" id="practiceCurrentLesson" type="button" hidden>我要练习<\/button>/);
  assert.match(html, /<button class="primary-button" id="saveAndCloseLesson" type="submit" form="lessonForm">保存并关闭<\/button>/);
  assert.doesNotMatch(html, /<section class="panel editor-panel">/);
});

test("lesson editor opens for new and existing lessons, then closes after save", () => {
  assert.match(app, /function openLessonEditor\(\)/);
  assert.match(app, /function closeLessonEditor\(\)/);
  assert.match(app, /#newLesson"\)\.addEventListener\("click", \(\) => {\s*clearEditor\(\);\s*openLessonEditor\(\);\s*}\)/);
  assert.match(app, /function editLesson\(id\)[\s\S]*openLessonEditor\(\);/);
  assert.match(app, /function editLesson\(id\)[\s\S]*#practiceCurrentLesson"\)\.hidden = false;/);
  assert.match(app, /function clearEditor\(\)[\s\S]*#practiceCurrentLesson"\)\.hidden = true;/);
  assert.match(app, /function saveLesson\(event\)[\s\S]*closeLessonEditor\(\);/);
});

test("course list owns article deletion through a top-left icon", () => {
  assert.doesNotMatch(html, /id="deleteLesson"/);
  assert.doesNotMatch(app, /deleteCurrentLesson/);
  assert.match(app, /const deleteLabel = escapeHtml\(t\("course\.deleteArticle"\)\);/);
  assert.match(app, /<button class="course-row-delete" type="button" data-delete-id="\$\{escapeHtml\(lesson\.id\)\}" title="\$\{deleteLabel\}" aria-label="\$\{deleteLabel\}">[\s\S]*?<path d="M18 6L6 18"><\/path>[\s\S]*?<path d="M6 6l12 12"><\/path>/);
  assert.doesNotMatch(app, /class="course-row-delete icon-button"/);
  assert.match(app, /if \(event\.target\.closest\("\[data-delete-id\]"\)\) \{[\s\S]*?deleteLessonById\(lesson\.id\);[\s\S]*?return;[\s\S]*?}/);
  assert.match(app, /function deleteLessonById\(id\)\s*{[\s\S]*?confirm\(t\("confirm\.deleteLesson", \{ title: lesson\.title \}\)\);[\s\S]*?state\.lessons = state\.lessons\.filter/);
  assert.match(css, /\.course-row\s*{[\s\S]*?position:\s*relative;/);
  assert.match(css, /\.course-row-delete\s*{[\s\S]*?position:\s*absolute;[\s\S]*?top:\s*5px;[\s\S]*?left:\s*5px;[\s\S]*?border:\s*0;[\s\S]*?background:\s*transparent;/);
  assert.match(css, /\.course-row-delete:hover\s*{[\s\S]*?background:\s*transparent;[\s\S]*?color:\s*var\(--primary-strong\);/);
  assert.match(css, /\.course-row-main\s*{[\s\S]*?padding-left:\s*20px;/);
});

test("course list is styled as a dense list rather than a two-panel editor layout", () => {
  const courseBoardBlock =
    [...css.matchAll(/\.course-board\s*{[^}]*}/g)].map((match) => match[0]).find((block) => /align-content/.test(block)) || "";
  assert.match(css, /\.management-layout\s*{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\);/);
  assert.match(css, /\.library-toolbar\s*{[\s\S]*?grid-template-columns:\s*minmax\(180px,\s*1fr\)\s*auto\s*auto;/);
  assert.match(courseBoardBlock, /align-content:\s*start;/);
  assert.doesNotMatch(courseBoardBlock, /overflow:\s*auto;/);
  assert.doesNotMatch(courseBoardBlock, /max-height:/);
  assert.match(css, /\.lesson-editor-overlay\s*{[\s\S]*?position:\s*fixed;/);
  assert.match(css, /\.editor-panel\s*{[\s\S]*?width:\s*min\(1040px,\s*calc\(100vw - 40px\)\);/);
  assert.match(css, /\.course-row\s*{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1\.4fr\)\s*90px\s*minmax\(140px,\s*1fr\)\s*auto;/);
});

test("courses view hides section headings and uses an icon new lesson button", () => {
  const coursesMatch = html.match(/<section class="view active" id="coursesView"[\s\S]*?<\/section>\s*<\/div>\s*<\/section>/);
  assert.ok(coursesMatch);
  assert.doesNotMatch(coursesMatch[0], /课程管理/);
  assert.doesNotMatch(coursesMatch[0], /课程与文章/);
  assert.doesNotMatch(coursesMatch[0], /courseLevelFilter/);
  assert.doesNotMatch(coursesMatch[0], /按级别筛选文章库/);
  assert.doesNotMatch(coursesMatch[0], /id="coursesHeading"/);
  assert.match(coursesMatch[0], /<button class="icon-button primary-icon-button" id="newLesson" type="button" title="新建文章" aria-label="新建文章">[\s\S]*?<svg class="practice-icon"[\s\S]*?<path d="M12 5v14"><\/path>[\s\S]*?<path d="M5 12h14"><\/path>/);
  assert.doesNotMatch(coursesMatch[0], /id="newLesson"[^>]*>新建文章<\/button>/);
  assert.match(html, /<section class="topbar" id="mainTopbar" hidden>/);
  assert.match(html, /<h2 id="viewTitle"><\/h2>/);
  assert.doesNotMatch(html, /Local first/);
  assert.match(app, /\$\("#mainTopbar"\)\.hidden = viewName === "courses";/);
  assert.doesNotMatch(app, /课程管理/);
  assert.doesNotMatch(app, /#courseLevelFilter/);
});

test("lesson level is no longer maintained in the editor, lists, stats, or text export", () => {
  assert.doesNotMatch(html, /lessonLevel|levelOptions|级别/);
  assert.doesNotMatch(app, /lessonLevel|levelOptions|levelFilter|lesson\.level|session\.level|stats\.level|editor\.level|course\.level|course\.allLevels|course\.emptyLevel/);
  assert.doesNotMatch(app, /级别|Level|レベル/);
  assert.match(app, /function normalizeLesson\(lesson\)[\s\S]*?title: String\(lesson\.title\)\.trim\(\),\s*tags:/);
  assert.match(app, /function exportLessonsText\(\)[\s\S]*?`标题: \$\{lesson\.title\}\s*标签: \$\{lesson\.tags\.join\(", "\)\}/);
});

test("restore seed data is only shown in the data settings view", () => {
  const topbarMatch = html.match(/<section class="topbar"[^>]*>[\s\S]*?<\/section>/);
  assert.ok(topbarMatch);
  assert.doesNotMatch(topbarMatch[0], /id="resetSeed"/);
  assert.match(html, /<section class="view" id="settingsView"[\s\S]*?<div class="data-actions">[\s\S]*?<button class="secondary-button" id="resetSeed" type="button">恢复示例数据<\/button>/);
  assert.equal((html.match(/id="resetSeed"/g) || []).length, 1);
});

test("main menu supports switching interface language", () => {
  const quickStatsBlock = css.match(/\.quick-stats\s*{[^}]*}/)?.[0] || "";
  assert.match(html, /<nav class="nav" aria-label="主导航">[\s\S]*?<button class="nav-item" data-view="settings" type="button">[\s\S]*?数据[\s\S]*?<\/button>\s*<\/nav>[\s\S]*?<section class="quick-stats"[\s\S]*?<\/section>\s*<button class="language-toggle" id="languageToggle" type="button" title="语言" aria-label="语言">[\s\S]*?<svg class="practice-icon"[\s\S]*?<circle cx="12" cy="12" r="9"><\/circle>[\s\S]*?<span id="languageCode">中<\/span>[\s\S]*?<\/button>/);
  assert.doesNotMatch(html, /id="languageSelect"/);
  assert.doesNotMatch(html, /class="icon-button language-toggle"/);
  assert.match(css, /\.language-toggle\s*{[\s\S]*?position:\s*relative;[\s\S]*?margin-left:\s*auto;[\s\S]*?border:\s*0;[\s\S]*?background:\s*transparent;[\s\S]*?}/);
  assert.doesNotMatch(quickStatsBlock, /margin-left:\s*auto;/);
  assert.match(css, /\.language-toggle span\s*{[\s\S]*?position:\s*absolute;[\s\S]*?font-size:\s*9px;/);
  assert.match(app, /const LOCALE_KEY = "jptyping\.locale\.v1";/);
  assert.match(app, /const SUPPORTED_LOCALES = \["zh-CN", "ja", "en"\];/);
  assert.match(app, /const localeCodes = \{ "zh-CN": "中", ja: "日", en: "EN" \};/);
  assert.match(app, /const messages = \{[\s\S]*?"zh-CN": \{[\s\S]*?"nav\.practice": "练习"[\s\S]*?ja: \{[\s\S]*?"nav\.practice": "練習"[\s\S]*?en: \{[\s\S]*?"nav\.practice": "Practice"/);
  assert.match(app, /function applyLocale\(\)\s*{[\s\S]*?document\.documentElement\.lang = currentLocale;[\s\S]*?setValueText\("#languageCode", localeCodes\[currentLocale\] \|\| "中"\);[\s\S]*?setText\('\.nav-item\[data-view="practice"\] span', "nav\.practice"\);/);
  assert.match(app, /\$\("#languageToggle"\)\?\.addEventListener\("click", \(\) => \{[\s\S]*?const currentIndex = SUPPORTED_LOCALES\.indexOf\(currentLocale\);[\s\S]*?const locale = SUPPORTED_LOCALES\[\(currentIndex \+ 1\) % SUPPORTED_LOCALES\.length\];[\s\S]*?currentLocale = locale;[\s\S]*?saveLocale\(locale\);[\s\S]*?applyLocale\(\);[\s\S]*?renderAll\(\);/);
});
