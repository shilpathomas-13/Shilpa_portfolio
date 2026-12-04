import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Serves src/index.html at `/` during `npm run dev` so the root `index.html`
 * can remain a self-contained standalone build for direct `file://` opening.
 */
function serveSrcIndexInDev(): Plugin {
  return {
    name: 'serve-src-index-in-dev',
    configureServer(server) {
      server.middlewares.use((req: { url?: string }, _res: unknown, next: () => void) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/src/index.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), serveSrcIndexInDev()],
  build: {
    assetsInlineLimit: 100_000,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/index.html',
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
