import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'kalki-ui/styles.css': path.resolve(__dirname, 'node_modules/kalki-ui/dist/kalki-ui.css'),
    },
  },
  server: {
    open: true,
    port: 1020,
  },
});
