# OptiCore 3D

Interactive 3D web app for exploring optical fiber and cable structure (AR/EN).

Stack: Vite + TypeScript + Three.js (WebGL), pinned exact versions. Full spec: [docs/PROJECT-PACK.md](docs/PROJECT-PACK.md).

## Screenshots

The 3D cable explorer, with the layer list, the exploded view control and the model rendered live:

![The 3D cable explorer](docs/screenshots/explorer.png)

The signal loss and power budget calculator, showing the verdict for the current link:

![The power budget calculator](docs/screenshots/calculator.png)

## Commands
| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | local dev server |
| `npm run build` | type-check + production build to `dist/` |
| `npm test` | Vitest unit tests (physics) |
| `npm run e2e` | Playwright end-to-end tests |

## Deploy to Vercel
Import the repository in Vercel, or run `npx vercel` to create a preview and `npx vercel --prod` for production after signing in. The Vite build outputs to `dist/`; `vercel.json` configures security headers and cache lifetimes.

## Status
The seven screens are active: the Blender-authored cable model and procedural fiber explorer, interactive SVG fallback, light-ray demo, power-budget calculator, fiber color locator, cable gallery, quiz, and references. The UI supports Arabic (RTL) and English (LTR), light/dark themes, and offline caching.

Cable-family and manufacturing descriptions remain draft content for Mai to verify against the factory visit and cited sources before presentation.

## License

MIT, (c) 2026 Youssef Hassan. See [LICENSE](LICENSE).
