// Reads the words in a photo of notes, on this device. The photo is never saved and never sent.
import { columns, findPage, flatten, grays, rows, unrule, type Quad, type Row } from './page.ts';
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
/** Does the next scanned line go on with this one? On paper c, o, s, v and their kind look the same big or small, so those need a word that can't end a line of notes. */
export const goesOn = (last: string, next: string) => /^\p{Ll}/u.test(next) && !/[.:;!?]$/.test(last) && (!/^[ckopsuvwxz]/.test(next) || /(,|\b(the|an?|of|and|or|to|is|are|from|with|by|for))$/i.test(last));
/** A sentence that wraps on paper becomes one line again: join when a line has no end mark and the next one starts small. */
export function unwrap(text: string): string {
  const out: string[] = [];
  for (const raw of text.split('\n')) { const s = raw.replace(/\s+/g, ' ').trim(), last = out[out.length - 1]; if (last && s && /[a-z,]$/i.test(last) && /^[a-z]/.test(s) && !/^[a-z][.)]\s/.test(s)) out[out.length - 1] = last + ' ' + s; else if (s || last) out.push(s); }
  return out.join('\n').trim();
}
/** Said when a page cannot be read. The game never fills the gaps with guesses. */
export class TooMessy extends Error {}
export type Sheet = { data: Uint8ClampedArray<ArrayBuffer>; w: number; h: number };
const canvasOf = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const pixels = (c: HTMLCanvasElement) => c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height).data;
/** Copies a video frame or a picture into a canvas no bigger than most. */
export const still = (src: CanvasImageSource, sw: number, sh: number, most: number) => { const k = Math.min(1, most / Math.max(sw, sh)), c = canvasOf(Math.max(8, Math.round(sw * k)), Math.max(8, Math.round(sh * k))), g = c.getContext('2d', { willReadFrequently: true })!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height); return c; };
export async function openPhoto(file: Blob) { const pic = await createImageBitmap(file, { imageOrientation: 'from-image' }), c = still(pic, pic.width, pic.height, 2400); pic.close(); return c; }
/** The outline of the page, with each corner from 0 to 1 across the picture. */
export function outline(src: CanvasImageSource, sw: number, sh: number): Quad | null { const s = still(src, sw, sh, 240), q = findPage(grays(pixels(s)), s.width, s.height); return q && (q.map((p) => ({ x: p.x / s.width, y: p.y / s.height })) as Quad); }
export const WHOLE: Quad = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
export const flat = (c: HTMLCanvasElement, q: Quad): Sheet => flatten(pixels(c), c.width, c.height, q.map((p) => ({ x: p.x * (c.width - 1), y: p.y * (c.height - 1) })) as Quad, 1700);
export const draw = (s: Sheet) => { const c = canvasOf(s.w, s.h); c.getContext('2d')!.putImageData(new ImageData(s.data, s.w, s.h), 0, 0); return c; };
type Line = { text: string; sure: number; words: [string, number][] };
/** The line reader is PP-OCRv5 mobile (Apache-2.0). It handles print and handwriting, and says how sure it is of every letter. */
let reader: Promise<(s: Sheet, r: Row) => Promise<Line>> | null = null;
const TALL = 48;
async function load() {
  const at = new URL('./reader/', document.baseURI).href, ort = await import('onnxruntime-web/wasm'); ort.env.wasm.wasmPaths = at; ort.env.wasm.numThreads = 1; ort.env.logLevel = 'error';
  const [net, abc] = await Promise.all([ort.InferenceSession.create(at + 'letters.onnx', { executionProviders: ['wasm'], logSeverityLevel: 3 }), fetch(at + 'letters.json').then((r) => r.json() as Promise<string[]>)]), marks = ['', ...abc, ' '];
  return async (s: Sheet, r: Row): Promise<Line> => {
    const w = r.x1 - r.x0, h = r.y1 - r.y0, W = Math.max(32, Math.min(2400, Math.round((w * TALL * 1.2) / h))), c = canvasOf(W, TALL), g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.drawImage(draw({ data: s.data.slice(r.y0 * s.w * 4, r.y1 * s.w * 4), w: s.w, h }), r.x0, 0, w, h, 0, 0, W, TALL);
    const d = pixels(c), x = new Float32Array(3 * TALL * W); for (let i = 0; i < W * TALL; i++) for (let k = 0; k < 3; k++) x[k * W * TALL + i] = d[i * 4 + 2 - k] / 127.5 - 1;
    const o = (await net.run({ [net.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, TALL, W]) }))[net.outputNames[0]], p = o.data as Float32Array, [, T, C] = o.dims, got: [string, number][] = []; let last = 0;
    for (let i = 0; i < T; i++) { let b = 0; for (let k = 1; k < C; k++) if (p[i * C + k] > p[i * C + b]) b = k; if (b && b !== last) got.push([marks[b] ?? '', p[i * C + b]]); last = b; }
    const words: [string, number][] = []; let word = '', sum = 0; for (const [ch, v] of [...got, [' ', 1] as [string, number]]) { if (ch === ' ') { if (word) words.push([word, sum / [...word].length]); word = ''; sum = 0; } else { word += ch; sum += v; } }
    return { text: got.map((x) => x[0]).join('').trim(), sure: got.reduce((a, x) => a + x[1], 0) / (got.length || 1), words };
  };
}
export type Read = { text: string; unsure: string[]; skipped: number };
/** Reads flat pages line by line. Lines it cannot make out are left out and counted, never guessed. */
export async function readSheets(sheets: Sheet[], onStep: (f: number, page: number) => void, stop: AbortSignal): Promise<Read> {
  const read = await (reader ??= load().catch((e) => { reader = null; throw e; })), unsure = new Set<string>(), texts: string[] = []; let total = 0, bad = 0;
  for (const [page, s] of sheets.entries()) {
    const ink = inkOnly(s.data, s.w, s.h); unrule(ink, s.w, s.h); const spots = columns(ink, s.w, s.h).flatMap((c) => { const all = rows(ink, s.w, s.h, c), wide = Math.max(0, ...all.map((r) => r.x1)) - (c[1] - c[0]) * 0.14; return all.map((r) => ({ ...r, full: r.x1 > wide })); }); let full = false;
    for (const [i, r] of spots.entries()) {
      stop.throwIfAborted(); onStep((page + i / spots.length) / sheets.length, page); const l = await read(s, r); await new Promise((ok) => setTimeout(ok)); if (l.text.replace(/[^\p{L}\p{N}]/gu, '').length < 2) continue;
      total++; if (l.sure < 0.76) { bad++; continue; } if (full && texts.length && goesOn(texts.at(-1)!, l.text)) texts.push(`${texts.pop()} ${l.text}`); else texts.push(l.text); full = r.full; for (const [w, v] of l.words) if (v < 0.8 && w.length > 2) unsure.add(w);
    } texts.push('');
  }
  const text = texts.join('\n').trim().slice(0, 20000); if (text.replace(/\W/g, '').length < 12 || bad > total * 0.5) throw new TooMessy('messy');
  return { text, unsure: [...unsure].slice(0, 12), skipped: bad };
}
