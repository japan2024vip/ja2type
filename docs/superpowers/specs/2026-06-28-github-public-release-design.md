# GitHub Public Release Design

## Goal

Prepare JATyping for a public GitHub repository that can be used as a portfolio/project showcase and cloned by other users without exposing personal local data.

## Current Context

- The project directory is not currently a Git repository.
- The app is a local Node.js web app with browser files at the project root.
- Runtime user data is stored in `data/jptype.sqlite`.
- `node_modules/` is installed locally and must not be committed.
- `model-ja/` contains the local Vosk Japanese model and is about 94 MB.
- `vendor/` contains reading-generation browser assets, Kuromoji dictionaries, and local Python Vosk dependencies.
- There is no root `.gitignore` yet.

## Recommended Approach

Use a public, lightweight source repository:

- Commit source code, tests, documentation, `package.json`, and `package-lock.json`.
- Commit lightweight reading assets needed for offline reading generation, including the current browser-facing `vendor/` assets and Kuromoji dictionaries.
- Do not commit local install outputs, local data, OS files, or large optional speech-recognition assets.
- Document the optional resources that users must download themselves.

This keeps the repository clean enough for public display while preserving the core app experience after `npm install`.

## Files To Commit

The first public commit should include:

- `README.md`
- `AGENTS.md`
- `index.html`
- `styles.css`
- `app.js`
- `server.js`
- `src/`
- `test/`
- `package.json`
- `package-lock.json`
- `docs/`
- `vendor/reading-engine.js`
- `vendor/kuroshiro.min.js`
- `vendor/kuroshiro-analyzer-kuromoji.min.js`
- `vendor/wanakana.min.js`
- `vendor/kuromoji-dict/`
- `data/.gitkeep`

## Files To Ignore

Add a root `.gitignore` covering:

- `node_modules/`
- `.DS_Store`
- `PROJECT_NOTES.md`
- `.superpowers/`
- log files
- local environment files such as `.env`
- `data/*.sqlite`
- SQLite sidecar files such as `data/*.sqlite-*`
- local backup/database files such as `data/*.db`
- legacy or exported local data such as `data/*.json`
- `model-ja/`
- `vendor/python-vosk/`
- generated audio or temporary files if any appear later

`data/` should stay in the repository only through `data/.gitkeep`, so the expected directory exists but personal data is not published.

## README Updates

The README should explicitly explain:

- `npm install` installs all npm dependencies from `package-lock.json`.
- `npm start` runs the local server.
- On first run, `data/jptype.sqlite` is created automatically.
- `data/jptype.sqlite` is personal local state and is intentionally not committed.
- Users can initialize sample content from the app's data/settings view by using the restore samples action.
- Vosk speech recognition is optional. To enable it, users must download a Japanese Vosk model and place it under `model-ja/`.
- The app still works without `model-ja/`; browser Web Speech may be used when available, and typing practice remains usable.
- Edge TTS, translation, and URL import need internet access.

## GitHub Publishing Flow

1. Add `.gitignore` and `data/.gitkeep`.
2. Verify the ignored file list before creating the first commit.
3. Initialize Git in the project directory.
4. Stage only the intended public files.
5. Run `npm test`.
6. Create the initial commit.
7. Create a public GitHub repository.
8. Add the GitHub remote.
9. Push the initial commit.
10. Open the GitHub page and confirm the README renders correctly.

## Risk Controls

- Before committing, check `git status --short` and inspect staged files with `git diff --cached --stat`.
- Ensure `data/jptype.sqlite`, `.DS_Store`, `node_modules/`, `model-ja/`, and `vendor/python-vosk/` are absent from staged files.
- Keep the first commit focused on publish-ready project files and documentation.
- If GitHub authentication or repository creation requires network access, request approval before running the command.

## Public Notes Policy

`PROJECT_NOTES.md` contains informal development notes and should not be committed to the public repository. Public documentation should live in `README.md` and the checked-in docs directory.
