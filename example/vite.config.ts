import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  root: resolve(__dirname),
  build: {
    outDir: resolve(__dirname, '../dist-example'),
  },
  resolve: {
    alias: {
      'botshield-chatbot-library': resolve(__dirname, '../src/index.ts'),
    },
  },
}); 