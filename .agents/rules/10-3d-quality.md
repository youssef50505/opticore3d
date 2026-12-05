---
trigger: glob
globs: src/scene/**
---
- Follow docs/PROJECT-PACK.md §4 exactly: node names, materials, lighting, camera, quality tiers.
- Budgets: <100 draw calls, <150k triangles, DPR cap by tier. Use InstancedMesh for repeated fibers.
- Always dispose geometries/materials/textures when switching modes.
- Support prefers-reduced-motion. Handle webglcontextlost/restored.
- Scene setup must work with WebGLRenderer; keep renderer creation isolated so a WebGPU option can be added later.
