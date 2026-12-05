- Use the folder structure in docs/PROJECT-PACK.md §3.7. Do not add frameworks (no React, no Tailwind)
  without asking.
- Pin exact dependency versions. Commit the lockfile. Do not use "latest".
- Physics code lives in src/physics as pure functions with unit tests. No Three.js imports there.
- All engineering dimensions live in src/config/dimensions.ts. No magic numbers in scene code.
