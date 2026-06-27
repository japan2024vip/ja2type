# GitHub Public Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prepare and publish JATyping as a clean public GitHub repository without exposing local user data or heavyweight optional assets.

**Architecture:** Keep the repository source-first: commit app code, tests, docs, package lockfiles, and lightweight reading assets. Exclude local runtime state, local install outputs, OS metadata, Vosk model files, and local Python Vosk dependencies. README documents how a new user recreates local data and optional speech-recognition assets.

**Tech Stack:** Git, GitHub CLI or GitHub web flow, Node.js, npm, `node:test`, local SQLite via `node:sqlite`.

---

## File Structure

- Create `.gitignore`: defines public repository boundaries.
- Create `data/.gitkeep`: keeps the `data/` directory visible while ignoring SQLite state.
- Modify `README.md`: documents ignored local data, first-run initialization, npm dependency installation, and optional Vosk setup.
- Modify `docs/superpowers/specs/2026-06-28-github-public-release-design.md`: already updated to exclude `PROJECT_NOTES.md`.
- Use Git metadata created by `git init`: local only until pushed.

## Task 1: Public Ignore Rules

**Files:**
- Create: `.gitignore`
- Create: `data/.gitkeep`

- [ ] **Step 1: Create `.gitignore`**

Use this exact content:

```gitignore
# Dependencies
node_modules/

# Local app data
data/*.sqlite
data/*.sqlite-*
data/*.db
data/*.db-*
data/*.json
!data/.gitkeep

# Optional local speech assets
model-ja/
vendor/python-vosk/

# Local notes and environment
PROJECT_NOTES.md
.superpowers/
.env
.env.*

# OS/editor files
.DS_Store
._*

# Logs and temporary output
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
tmp/
temp/
*.tmp
```

- [ ] **Step 2: Create `data/.gitkeep`**

Create an empty file at:

```text
data/.gitkeep
```

- [ ] **Step 3: Verify ignored files**

Run:

```bash
git check-ignore node_modules data/jptype.sqlite .DS_Store PROJECT_NOTES.md .superpowers model-ja vendor/python-vosk
```

Expected after Git is initialized:

```text
node_modules
data/jptype.sqlite
.DS_Store
PROJECT_NOTES.md
.superpowers
model-ja
vendor/python-vosk
```

If run before `git init`, use:

```bash
git init
git check-ignore node_modules data/jptype.sqlite .DS_Store PROJECT_NOTES.md .superpowers model-ja vendor/python-vosk
```

Expected: same ignored-path list.

## Task 2: Public README Setup Notes

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add public clone setup details**

Update the README so it clearly states:

```markdown
## 从 GitHub 克隆后运行

```bash
npm install
npm start
```

`npm install` 会根据 `package.json` 和 `package-lock.json` 安装 npm 依赖。`node_modules/` 不需要、也不应该提交到 GitHub。

第一次启动时，服务端会自动创建本地数据库：

```text
data/jptype.sqlite
```

这个文件只保存当前使用者的本地课程和练习记录，不会提交到公开仓库。需要示例课程时，可以在应用的「数据」页使用「恢复示例」。
```

- [ ] **Step 2: Add optional Vosk setup details**

Add or adjust the speech-recognition note:

```markdown
## 可选：本地 Vosk 语音识别

`model-ja/` 不随公开仓库上传。没有它时，打字练习、课程管理、注音、SQLite 保存仍然可用；语音输入会优先尝试浏览器 Web Speech，或提示本地识别不可用。

如需本地 Vosk 日语识别：

1. 下载 Vosk 日语模型。
2. 解压到项目根目录的 `model-ja/`。
3. 确认目录中能找到模型的 `conf/`、`am/` 等文件，或这些文件位于 `model-ja/` 的一级子目录中。
4. 重新运行 `npm start`。
```

- [ ] **Step 3: Ensure README does not claim ignored assets are committed**

Run:

```bash
rg "PROJECT_NOTES|node_modules/.*上传|data/jptype.sqlite.*上传|model-ja/.*上传" README.md
```

Expected: no misleading claim that ignored local assets are uploaded.

## Task 3: Initialize Git And Stage Public Files

**Files:**
- Git metadata only

- [ ] **Step 1: Initialize Git**

Run:

```bash
git init
```

Expected:

```text
Initialized empty Git repository in .../ja2type/.git/
```

If Git was already initialized during Task 1 verification, skip this step.

- [ ] **Step 2: Stage all non-ignored public files**

Run:

```bash
git add .
```

- [ ] **Step 3: Inspect staged file list**

Run:

```bash
git diff --cached --name-only
```

Expected: includes source, tests, docs, package files, `.gitignore`, and `data/.gitkeep`. Must not include:

```text
data/jptype.sqlite
.DS_Store
PROJECT_NOTES.md
.superpowers/
node_modules/
model-ja/
vendor/python-vosk/
```

- [ ] **Step 4: Inspect staged summary**

Run:

```bash
git diff --cached --stat
```

Expected: no huge staged model or dependency tree.

## Task 4: Verify Project Before Commit

**Files:**
- No source changes expected

- [ ] **Step 1: Run tests**

Run:

```bash
npm test
```

Expected:

```text
# fail 0
```

- [ ] **Step 2: Re-check sensitive files**

Run:

```bash
git diff --cached --name-only
```

Expected: same public staged set as Task 3, still excluding local data and large optional assets.

## Task 5: Create Initial Commit

**Files:**
- Git commit only

- [ ] **Step 1: Commit**

Run:

```bash
git commit -m "Initial public release"
```

Expected: commit succeeds with staged files.

- [ ] **Step 2: Confirm clean worktree for tracked files**

Run:

```bash
git status --short
```

Expected: no tracked changes. Ignored local files may exist but should not appear.

## Task 6: Create Public GitHub Repository And Push

**Files:**
- Git remote metadata

- [ ] **Step 1: Check GitHub CLI availability**

Run:

```bash
gh --version
```

Expected: GitHub CLI version output. If unavailable, use the GitHub web UI to create an empty public repository named `jatype` or `jptyping`, then continue with `git remote add`.

- [ ] **Step 2: Create public repository with GitHub CLI**

Run:

```bash
gh repo create jatype --public --source=. --remote=origin --push
```

Expected: GitHub creates the public repository and pushes the current branch.

If the repository name already exists, use:

```bash
gh repo create jptyping --public --source=. --remote=origin --push
```

- [ ] **Step 3: Confirm remote**

Run:

```bash
git remote -v
```

Expected: `origin` points to the new GitHub repository.

- [ ] **Step 4: Confirm branch status**

Run:

```bash
git status --short --branch
```

Expected: branch is tracking `origin/...` and has no uncommitted tracked changes.

## Task 7: Final Public Sanity Check

**Files:**
- No source changes expected

- [ ] **Step 1: Inspect public repository URL**

Open the repository URL reported by `gh repo create` or `git remote -v`.

Expected:

- README renders on the GitHub landing page.
- `data/jptype.sqlite` is absent.
- `node_modules/` is absent.
- `model-ja/` is absent.
- `vendor/python-vosk/` is absent.
- `PROJECT_NOTES.md` is absent.

- [ ] **Step 2: Report final result**

Report:

- GitHub repository URL.
- Test command result.
- Commit hash from:

```bash
git rev-parse --short HEAD
```
