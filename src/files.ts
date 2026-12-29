// Opens the files people keep notes in: PDF, Word, slides, photos and plain text. All of it happens in the browser.
import { openPhoto, outline, flat, readSheets, unwrap, WHOLE, type Read, type Sheet } from './photo.ts';
/** Why a file could not be used, in words the player can act on. */
export class Unread extends Error {}
const MOST = 40e6, PAGES = 40, SCANS = 10, ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'' };
/** One named file out of a zip, which is what Word and PowerPoint files are. Sizes are capped, so a trick file cannot fill the memory. */
export async function unzip(buf: Uint8Array, want: RegExp): Promise<Map<string, string>> {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength), out = new Map<string, string>(); let end = buf.length - 22; while (end >= 0 && end > buf.length - 66000 && v.getUint32(end, true) !== 0x06054b50) end--; if (end < 0 || v.getUint32(end, true) !== 0x06054b50) throw new Unread('zip');
  let p = v.getUint32(end + 16, true), room = MOST; const n = v.getUint16(end + 10, true);
  for (let i = 0; i < n && p + 46 <= buf.length && v.getUint32(p, true) === 0x02014b50; i++) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), name = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), title = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + name)); p += 46 + name + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); if (!want.test(title) || at + 30 > buf.length) continue;
    const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = buf.slice(from, from + size); if (how === 0) { out.set(title, new TextDecoder().decode(raw)); continue; } if (how !== 8) continue;
    const parts: Uint8Array[] = [], rd = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; room -= value.length; if (room < 0) { void rd.cancel(); throw new Unread('big'); } parts.push(value); } out.set(title, await new Blob(parts as BlobPart[]).text());
  } return out;
}
/** The words in a Word or PowerPoint page, one paragraph to a line. */
export const officeText = (xml: string) => xml.split(/<\/(?:w|a):p>/).map((p) => [...p.matchAll(/<(?:w|a):t(?:\s[^>]*)?>([^<]*)<|<(?:w:tab|w:br|a:br)\b/g)].map((m) => (m[1] ?? ' ').replace(/&(#x?[\da-f]+|\w+);/gi, (all, e: string) => (e[0] === '#' ? String.fromCodePoint(Math.min(0x10ffff, parseInt(e.slice(e[1] === 'x' ? 2 : 1), e[1] === 'x' ? 16 : 10) || 32)) : ENT[e] ?? all))).join('').trim()).filter(Boolean).join('\n');
async function office(buf: Uint8Array) {
  const files = await unzip(buf, /^(word\/document|ppt\/slides\/slide\d+)\.xml$/), num = (s: string) => +(/(\d+)\.xml$/.exec(s)?.[1] ?? 0); if (!files.size) throw new Unread('kind');
  return [...files].sort((a, b) => num(a[0]) - num(b[0])).map(([, x]) => officeText(x)).join('\n\n');
}
async function pdf(buf: Uint8Array, onStep: (f: number, page: number) => void, stop: AbortSignal): Promise<Read> {
  const lib = await import('pdfjs-dist'), { default: worker } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url'); lib.GlobalWorkerOptions.workerSrc = worker;
  const job = lib.getDocument({ data: buf, enableXfa: false, stopAtErrors: false }); try {
    const doc = await job.promise.catch((e: { name?: string }) => { throw new Unread(e?.name === 'PasswordException' ? 'locked' : 'broken'); }), pages: string[] = [], n = Math.min(doc.numPages, PAGES);
    for (let i = 1; i <= n; i++) { stop.throwIfAborted(); const { items } = await (await doc.getPage(i)).getTextContent(); let t = ''; for (const x of items) if ('str' in x) t += x.str + (x.hasEOL ? '\n' : ''); pages.push(t); onStep((i / n) * 0.3, i - 1); }
    const text = unwrap(pages.join('\n\n')); if (text.replace(/\W/g, '').length > 30 * n || text.replace(/\W/g, '').length > 400) return { text, unsure: [], skipped: 0 };
    const sheets: Sheet[] = []; for (let i = 1; i <= Math.min(n, SCANS); i++) { stop.throwIfAborted(); const p = await doc.getPage(i), one = p.getViewport({ scale: 1 }), view = p.getViewport({ scale: 1700 / Math.max(one.width, one.height) }), c = document.createElement('canvas'); c.width = Math.round(view.width); c.height = Math.round(view.height); await p.render({ canvas: c, viewport: view }).promise; sheets.push(flat(c, outline(c, c.width, c.height) ?? WHOLE)); }
    return await readSheets(sheets, (f, p) => onStep(0.3 + f * 0.7, p), stop); // a scanned PDF has pictures of pages and no words
  } finally { void job.destroy(); }
}
/** Tells what a file is from its first bytes, never from its name. */
export async function readFiles(files: File[], onStep: (f: number, page: number) => void, stop: AbortSignal): Promise<Read> {
  const all: Read = { text: '', unsure: [], skipped: 0 }, sheets: Sheet[] = [], put = (r: Read) => { all.text += (all.text ? '\n\n' : '') + r.text; all.unsure.push(...r.unsure); all.skipped += r.skipped; };
  for (const f of files.slice(0, SCANS)) {
    if (f.size > MOST) throw new Unread('big'); const buf = new Uint8Array(await f.arrayBuffer()), is = (...b: number[]) => b.every((x, i) => buf[i] === x);
    if (is(0x25, 0x50, 0x44, 0x46)) put(await pdf(buf, onStep, stop)); else if (is(0x50, 0x4b, 3, 4)) put({ text: await office(buf), unsure: [], skipped: 0 }); else if (is(0xd0, 0xcf, 0x11, 0xe0)) throw new Unread('old');
    else if (f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|gif|bmp)$/i.test(f.name)) { const c = await openPhoto(f).catch(() => { throw new Unread('photo'); }); sheets.push(flat(c, outline(c, c.width, c.height) ?? WHOLE)); }
    else { const t = new TextDecoder().decode(buf.subarray(0, 2e6)); if (/\u0000/.test(t.slice(0, 4000))) throw new Unread('kind'); put({ text: t, unsure: [], skipped: 0 }); }
    stop.throwIfAborted();
  }
  if (sheets.length) put(await readSheets(sheets, onStep, stop)); if (!all.text.trim()) throw new Unread('empty'); return all;
}
