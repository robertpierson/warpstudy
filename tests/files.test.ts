import { expect, it } from 'vitest';
import { deflateRawSync } from 'node:zlib';
import { officeText, unzip } from '../src/files.ts';
import { columns, findPage, flatten, rows, unrule, type Quad } from '../src/page.ts';
/** A small zip with one squeezed file and one plain one. */
function zip(files: Record<string, string>, squeeze = true) {
  const parts: Buffer[] = [], dir: Buffer[] = []; let at = 0;
  for (const [name, text] of Object.entries(files)) { const raw = Buffer.from(text), d = squeeze ? deflateRawSync(raw) : raw, n = Buffer.from(name), l = Buffer.alloc(30), c = Buffer.alloc(46); l.writeUInt32LE(0x04034b50); l.writeUInt16LE(squeeze ? 8 : 0, 8); l.writeUInt32LE(d.length, 18); l.writeUInt16LE(n.length, 26); c.writeUInt32LE(0x02014b50); c.writeUInt16LE(squeeze ? 8 : 0, 10); c.writeUInt32LE(d.length, 20); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(at, 42); parts.push(l, n, d); dir.push(c, n); at += 30 + n.length + d.length; }
  const cd = Buffer.concat(dir), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50); e.writeUInt16LE(Object.keys(files).length, 10); e.writeUInt32LE(at, 16); return new Uint8Array(Buffer.concat([...parts, cd, e]));
}
const DOC = '<w:document><w:p><w:r><w:t>Cells</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Salt &amp; </w:t></w:r><w:r><w:t>water</w:t></w:r></w:p><w:p></w:p></w:document>';
it('reads a Word page out of its zip, squeezed or not', async () => { for (const s of [true, false]) { const m = await unzip(zip({ 'word/document.xml': DOC, 'word/other.xml': 'no' }, s), /^word\/document\.xml$/); expect([...m.keys()]).toEqual(['word/document.xml']); expect(officeText(m.get('word/document.xml')!)).toBe('Cells\nSalt & water'); } });
it('refuses a broken zip and a zip that swells past the limit', async () => { await expect(unzip(new Uint8Array(100), /x/)).rejects.toThrow('zip'); await expect(unzip(zip({ a: 'a'.repeat(41e6) }), /a/)).rejects.toThrow('big'); });
it('reads slides and odd marks', () => { expect(officeText('<a:p><a:r><a:t>5 &lt; 6</a:t></a:r><a:br/><a:r><a:t>caf&#233;</a:t></a:r></a:p>')).toBe('5 < 6 café'); });
const W = 240, H = 180, inside = (q: Quad, x: number, y: number) => q.every((p, i) => { const n = q[(i + 1) % 4]; return (n.x - p.x) * (y - p.y) - (n.y - p.y) * (x - p.x) >= 0; });
const Q: Quad = [{ x: 60, y: 20 }, { x: 180, y: 30 }, { x: 170, y: 165 }, { x: 45, y: 150 }];
it('finds a tilted page on a dark table, and nothing on a plain wall', () => {
  const g = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] = inside(Q, x, y) ? 225 : 60; const q = findPage(g, W, H)!; expect(q).not.toBeNull(); q.forEach((p, i) => expect(Math.hypot(p.x - Q[i].x, p.y - Q[i].y)).toBeLessThan(5)); expect(findPage(new Uint8Array(W * H).fill(200), W, H)).toBeNull();
});
it('pulls the page flat, corners to corners', () => {
  const p = new Uint8ClampedArray(W * H * 4).fill(255); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!inside(Q, x, y)) p.set([0, 0, 0, 255], (y * W + x) * 4); const f = flatten(p, W, H, Q, 200); let white = 0; for (let i = 0; i < f.data.length; i += 4) if (f.data[i] > 200) white++; expect(white / (f.w * f.h)).toBeGreaterThan(0.96);
});
it('rubs out ruled lines, keeps letters, and reads two columns one at a time', () => {
  const w = 600, h = 300, k = new Uint8ClampedArray(w * h * 4).fill(255), ink = (x: number, y: number, a: number, b: number) => { for (let i = 0; i < b; i++) for (let j = 0; j < a; j++) k.set([0, 0, 0, 255], ((y + i) * w + x + j) * 4); };
  ink(0, 95, 600, 2); for (const y of [60, 140, 220]) for (const x of [40, 80, 120, 360, 400, 440]) ink(x, y, 22, 26); unrule(k, w, h); expect(k[(95 * w + 300) * 4]).toBe(255); expect(k[(70 * w + 50) * 4]).toBe(0);
  const c = columns(k, w, h); expect(c.length).toBe(2); const r = rows(k, w, h, c[0]); expect(r.length).toBe(3); expect(r[0].y0).toBeLessThan(60); expect(r[0].x1).toBeLessThan(300);
});
