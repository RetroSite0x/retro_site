/// <reference types="vitest" />
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The Glyphsmith family kit is vendored once, in public/glyphsmith/ (served as-is for the
// static /blog/ pages). The app reads the same files at build time, so family.json stays
// the single source for chapters and story copy.
const kit = (f: string) => readFileSync(new URL(`./public/glyphsmith/${f}`, import.meta.url), 'utf8');

export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __GS_FAMILY__: kit('family.json'),
    __GS_GLYPH_SVG__: JSON.stringify(kit('glyph.svg')),
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
    css: { modules: { classNameStrategy: 'non-scoped' } },
    exclude: ['tests/e2e/**', 'node_modules/**'],
  },
});
