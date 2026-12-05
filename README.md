# OptiCore 3D

Interactive 3D web app for exploring optical fiber and cable structure (AR/EN).

Stack: Vite + TypeScript + Three.js (WebGL), pinned exact versions. Full spec: [docs/PROJECT-PACK.md](docs/PROJECT-PACK.md).

## Commands
| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | local dev server |
| `npm run build` | type-check + production build to `dist/` |
| `npm test` | Vitest unit tests (physics) |
| `npm run e2e` | Playwright end-to-end tests |

## Status
Stage 1 (scaffold): app shell with AR/EN (RTL/LTR), light/dark theme, 7-screen navigation, CSP, offline service worker.
