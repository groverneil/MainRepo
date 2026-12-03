import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// SITE_BASE lets the same build target either groverneil.github.io/MainRepo/
// (current) or a root domain like groverneil.github.io/ (set SITE_BASE=/).
export default defineConfig({
  base: process.env.SITE_BASE ?? '/MainRepo/',
  plugins: [react()],
  build: { outDir: 'build' },
});
