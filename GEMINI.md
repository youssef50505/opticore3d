# OptiCore 3D — Project Identity
Educational interactive 3D web app about optical fiber and fiber-optic cable
(telecommunications school project, Egypt). Read docs/PROJECT-PACK.md before any task.

## Non-negotiables
- The student (Mai) owns the scientific content. Never invent numbers. Every number in the UI
  must come from src/config/dimensions.ts or src/content/*.json and have a `source` id.
- Bilingual: Arabic (RTL) + English. Arabic is the primary UI language.
- Mobile-first. Must run on mid-range Android (4GB RAM). Provide a 2D SVG fallback.
- No analytics, no cookies, no third-party runtime requests except pinned fonts.
- Keep code simple and explainable to a high-school student: small files, clear names,
  comments that explain the "why" for physics and 3D math.

## Stack
Vite + TypeScript + Three.js (WebGLRenderer, pinned exact version) + plain HTML/CSS UI.
Tests: Vitest (physics), Playwright (E2E). Static hosting only.

## Process
Plan first (show plan, wait for approval) → implement one feature → run tests →
take screenshots at 390x844, 768x1024, 1440x900 → report. One feature per task.
