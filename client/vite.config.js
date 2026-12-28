import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The dev proxy points at the API's PORT from the root .env. It is read by hand on purpose: Vite's loadEnv()
// would also adopt NODE_ENV=development from it and turn `vite build` into a development build.
const apiPort = () => {
  if (process.env.PORT) return process.env.PORT;
  try {
    return fs.readFileSync(path.resolve(import.meta.dirname, '..', '.env'), 'utf8').match(/^\s*PORT\s*=\s*(\d+)/m)?.[1] || 5000;
  } catch {
    return 5000;
  }
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  server: {
    port: 5173,
    proxy: {
      '/api': `http://localhost:${apiPort()}`,
      '/uploads': `http://localhost:${apiPort()}`,
    },
  },
});
