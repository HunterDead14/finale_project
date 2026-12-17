import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { nikoApiPlugin } from './server/viteApi.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), nikoApiPlugin()],
  build: {
    // The 3D hero is lazy-loaded as a separate chunk (three.js + R3F + drei).
    chunkSizeWarningLimit: 1100,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    restoreMocks: true,
  },
});
