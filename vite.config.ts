import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function normalizeBase(raw?: string): string {
  if (!raw || raw === '/') return '/';
  const trimmed = raw.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

/**
 * Prepares `dist/` for GitHub Pages SPA routing:
 * - Copies `index.html` -> `404.html` so direct visits/reloads on routes like `/projects/fhub` work.
 * - Writes `.nojekyll` to bypass Jekyll processing.
 */
function githubPagesSpaPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'github-pages-spa-fallback',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const distPath = resolve(process.cwd(), outDir);
      const indexHtml = resolve(distPath, 'index.html');
      const notFoundHtml = resolve(distPath, '404.html');
      const noJekyll = resolve(distPath, '.nojekyll');
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml);
      }
      writeFileSync(noJekyll, '');
    },
  };
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH),
  plugins: [react(), githubPagesSpaPlugin()],
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
