import { copyFileSync, existsSync } from 'node:fs';
import { defineConfig } from 'vite';
/** The engine that runs the note reader is big, so it stays out of git and is copied from its npm package. */
for (const f of ['ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm']) if (!existsSync('public/reader/' + f)) copyFileSync('node_modules/onnxruntime-web/dist/' + f, 'public/reader/' + f);
export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, rolldownOptions: { input: { index: 'index.html', play: 'play.html' } } },
  server: { host: '127.0.0.1', port: 5199, strictPort: true },
  preview: { host: '127.0.0.1', port: 5198, strictPort: true },
});
