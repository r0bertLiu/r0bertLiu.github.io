import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// GitHub Pages serves public/riceey/index.html at /riceey/ (and redirects
// /riceey to it). The Vite dev server doesn't do that for public/, so do it here.
function publicFolderIndexes() {
  return {
    name: 'public-folder-indexes',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const [path, query] = req.url.split('?');
        const search = query === undefined ? '' : `?${query}`;
        if (path !== '/' && existsSync(join(server.config.publicDir, path, 'index.html'))) {
          if (!path.endsWith('/')) {
            res.writeHead(302, { Location: `${path}/${search}` });
            res.end();
            return;
          }
          req.url = `${path}index.html${search}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), publicFolderIndexes()],
  server: { port: 3000 },
  build: { outDir: 'build', assetsDir: 'static' },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js' },
});
