// Reads the words in a photo of notes, on this device. The photo is never saved and never sent.
/** Gray, a 3x3 median to drop specks, then black only where a pixel is clearly darker than the 51x51 around it. Shadows and lamp light fall away. */
export function inkOnly(rgba: Uint8ClampedArray, w: number, h: number): Uint8ClampedArray<ArrayBuffer> {
  const g = new Uint8Array(w * h), m = new Uint8Array(w * h), sum = new Float64Array((w + 1) * (h + 1)), out = new Uint8ClampedArray(w * h * 4), nine = new Uint8Array(9);
  for (let i = 0; i < g.length; i++) g[i] = (rgba[i * 4] * 299 + rgba[i * 4 + 1] * 587 + rgba[i * 4 + 2] * 114) / 1000;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let n = 0; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) nine[n++] = g[Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))];
    for (let a = 1; a < 9; a++) { const v = nine[a]; let b = a - 1; while (b >= 0 && nine[b] > v) { nine[b + 1] = nine[b]; b--; } nine[b + 1] = v; }
    m[y * w + x] = nine[4];
  }
  for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += m[y * w + x]; sum[(y + 1) * (w + 1) + x + 1] = sum[y * (w + 1) + x + 1] + row; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const x0 = Math.max(0, x - 25), x1 = Math.min(w, x + 26), y0 = Math.max(0, y - 25), y1 = Math.min(h, y + 26), all = sum[y1 * (w + 1) + x1] - sum[y0 * (w + 1) + x1] - sum[y1 * (w + 1) + x0] + sum[y0 * (w + 1) + x0];
    const i = (y * w + x) * 4, v = m[y * w + x] < (0.82 * all) / ((x1 - x0) * (y1 - y0)) ? 0 : 255; out[i] = out[i + 1] = out[i + 2] = v; out[i + 3] = 255;
  }
  return out;
}
/** A sentence that wraps on paper becomes one line again: join when a line has no end mark and the next one starts small. */
export function unwrap(text: string): string {
  const out: string[] = [];
  for (const raw of text.split('\n')) { const s = raw.replace(/\s+/g, ' ').trim(), last = out[out.length - 1]; if (last && s && /[a-z,]$/i.test(last) && /^[a-z]/.test(s) && !/^[a-z][.)]\s/.test(s)) out[out.length - 1] = last + ' ' + s; else if (s || last) out.push(s); }
  return out.join('\n').trim();
}
export type Read = { text: string; unsure: string[] };
/** Loads the reader only when it is asked for. Everything comes from this site, and nothing is kept. */
export async function readPhoto(file: Blob, onStep: (f: number) => void, stop: AbortSignal): Promise<Read> {
  const pic = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = 1600 / Math.max(pic.width, pic.height), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(pic.width * k)); c.height = Math.max(1, Math.round(pic.height * k)); const g = c.getContext('2d', { willReadFrequently: true })!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(pic, 0, 0, c.width, c.height); pic.close();
  g.putImageData(new ImageData(inkOnly(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height), c.width, c.height), 0, 0);
  const at = new URL('./ocr/', document.baseURI).href, { createWorker } = await import('tesseract.js'); stop.throwIfAborted();
  const w = await createWorker('eng', 1, { workerPath: at + 'worker.min.js', corePath: at + 'tesseract-core-simd-lstm.wasm.js', langPath: at, workerBlobURL: false, cacheMethod: 'none', logger: (m) => { if (m.status === 'recognizing text') onStep(m.progress); } });
  const quit = () => void w.terminate(); stop.addEventListener('abort', quit);
  try {
    stop.throwIfAborted(); const { data } = await Promise.race([w.recognize(c, {}, { text: true, blocks: true }), new Promise<never>((_, no) => stop.addEventListener('abort', () => no(stop.reason)))]);
    const words = (data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.flatMap((l) => l.words)));
    return { text: unwrap(data.text).slice(0, 20000), unsure: [...new Set(words.filter((x) => x.confidence < 65 && /\w/.test(x.text)).map((x) => x.text))].slice(0, 12) };
  } finally { stop.removeEventListener('abort', quit); quit(); c.width = 1; }
}
