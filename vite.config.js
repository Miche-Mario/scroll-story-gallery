import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  server: {
    port: 3001,
    open: true,
  },
  resolve: {
    alias: {
      '@launchwithmario/scroll-story-gallery-kit': resolve(__dirname, 'packages/scroll-story-gallery-kit/dist/index.js'),
    },
  },
});

