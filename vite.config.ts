import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'vite';
/** The photo reader's files are big, so they stay out of git and are copied from its npm packages. */
const OCR = { 'worker.min.js': 'tesseract.js/dist/worker.min.js', 'tesseract-core-simd-lstm.wasm.js': 'tesseract.js-core/tesseract-core-simd-lstm.wasm.js', 'eng.traineddata.gz': '@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz' };
mkdirSync('public/ocr', { recursive: true });
for (const [to, from] of Object.entries(OCR)) if (!existsSync('public/ocr/' + to)) copyFileSync('node_modules/' + from, 'public/ocr/' + to);
export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, rolldownOptions: { input: { index: 'index.html', play: 'play.html' } } },
  server: { host: '127.0.0.1', port: 5199, strictPort: true },
  preview: { host: '127.0.0.1', port: 5198, strictPort: true },
});
