import { defineConfig } from 'vite';

// base './' so the build works on GitHub Pages sub-paths and from a local ZIP.
export default defineConfig({
  base: './',
  build: { target: 'es2022' },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
