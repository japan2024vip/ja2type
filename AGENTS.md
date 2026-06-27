# Repository Guidelines

## Project Structure & Module Organization

JPTyping is a local Japanese typing practice web app. The browser app lives in root-level files: `index.html`, `styles.css`, and `app.js`. The local Node server is `server.js`; it serves static files and API endpoints for persistence, URL import, and TTS. Server-side import logic is isolated in `src/web-importer.js`. Tests are in `test/` and use Node's built-in test runner. Local user data is stored in `data/jptype.sqlite`; `data/jptype-data.json` is a legacy migration source. Bundled reading libraries and Kuromoji dictionaries are in `vendor/` and should remain local so reading generation works offline.

## Build, Test, and Development Commands

- `npm install`: install Node dependencies from `package-lock.json`.
- `npm start`: run the local server on `http://127.0.0.1:4173`.
- `PORT=5000 npm start`: run the server on another port when 4173 is busy.
- `npm test`: run all tests with `node --test`.
- `npm run build:reading`: placeholder command documenting that browser reading assets are already stored in `vendor/`.

## Coding Style & Naming Conventions

Use CommonJS for Node files (`require`, `module.exports`) and plain browser JavaScript for the frontend. Follow the existing style: two-space indentation, double quotes, semicolons, `const`/`let`, and small helper functions. Use descriptive camelCase names for functions and variables, and keep DOM selector constants close to the UI logic that uses them. Preserve Japanese and Chinese text where it is user-facing lesson content or UI copy.

## Testing Guidelines

Add tests under `test/` with filenames ending in `.test.js`. Use `node:test` and `node:assert/strict`, matching the current tests. Prefer focused tests for parsing, persistence boundaries, UI behavior, and Japanese text handling. Run `npm test` before submitting changes.

## Commit & Pull Request Guidelines

Git history is not available in this workspace, so use clear, imperative commit messages such as `Add URL import validation` or `Fix practice input target`. Pull requests should include a short summary, test results, linked issues if any, and screenshots or screen recordings for visible UI changes.

## Security & Configuration Tips

Do not commit personal practice data or large generated backups. Treat `data/jptype.sqlite` as local state. Network-dependent features include URL importing and Edge TTS; keep offline fallbacks working when changing practice or reading behavior.
