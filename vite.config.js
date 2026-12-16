import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The 3D hero is lazy-loaded as a separate chunk (three.js + R3F + drei).
    chunkSizeWarningLimit: 1100,
  },
});
