import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const api = 'http://localhost:5000';

export default defineConfig({
  base: '/admin/',
  plugins: [react(), tailwindcss()],
  // /home1 holds course images that belong to the public site
  server: { port: 5174, proxy: { '/api': api, '/uploads': api, '/home1': api } },
});
