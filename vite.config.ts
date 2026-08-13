import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'path';

const localHooksEntry = path.resolve(__dirname, '../kalki-ui-hooks/src/index.ts');
const hasLocalHooks = fs.existsSync(localHooksEntry);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'kalki-ui/styles.css': path.resolve(__dirname, 'node_modules/kalki-ui/dist/kalki-ui.css'),
      ...(hasLocalHooks ? { 'kalki-ui-hooks': localHooksEntry } : {}),
    },
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    exclude: hasLocalHooks ? ['kalki-ui-hooks'] : [],
  },
  server: {
    open: true,
    port: 1020,
    ...(hasLocalHooks
      ? {
          fs: {
            allow: [path.resolve(__dirname, '..')],
          },
        }
      : {}),
  },
});
