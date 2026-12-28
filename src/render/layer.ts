import { BAYER } from './palette.ts';
/** A sheet of palette numbers. 255 is see-through. Everything flat in the scene is drawn here. */
export class Layer {
  d: Uint8Array;
  constructor(public w: number, public h: number) { this.d = new Uint8Array(w * h).fill(255); }
  clear() { this.d.fill(255); }
  px(x: number, y: number, c: number) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  get(x: number, y: number) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[(y | 0) * this.w + (x | 0)] : 255; }
  rect(x: number, y: number, w: number, h: number, c: number) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y)), x1 = Math.min(this.w, Math.round(x + w)), y1 = Math.min(this.h, Math.round(y + h));
    for (let j = y0; j < y1; j++) if (x1 > x0) this.d.fill(c, j * this.w + x0, j * this.w + x1);
  }
  /** amount 0..1 of c over what is there, in a fixed screen pattern */
  dither(x: number, y: number, w: number, h: number, c: number, amount: number) {
    for (let j = Math.max(0, y | 0); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x | 0); i < Math.min(this.w, x + w); i++) if (amount > BAYER[(j & 3) * 4 + (i & 3)]) this.d[j * this.w + i] = c;
  }
  disc(cx: number, cy: number, r: number, c: number) { for (let j = -r | 0; j <= r; j++) { const s = Math.sqrt(Math.max(0, r * r - j * j)); this.rect(cx - s, cy + j, s * 2, 1, c); } }
  line(x0: number, y0: number, x1: number, y1: number, c: number) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const n = Math.min(2000, Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let i = 0; i <= n; i++) this.px(Math.round(x0 + ((x1 - x0) * i) / (n || 1)), Math.round(y0 + ((y1 - y0) * i) / (n || 1)), c);
  }
  poly(pts: [number, number][], c: number) {
    const y0 = Math.floor(Math.min(...pts.map((p) => p[1]))), y1 = Math.ceil(Math.max(...pts.map((p) => p[1])));
    for (let y = Math.max(0, y0); y < Math.min(this.h, y1); y++) {
      const xs: number[] = [], yy = y + 0.5;
      pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; if (a[1] <= yy !== b[1] <= yy) xs.push(a[0] + ((yy - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) this.rect(xs[i], y, xs[i + 1] - xs[i], 1, c);
    }
  }
  /** rows of characters, each looked up in key; spaces are see-through */
  sprite(x: number, y: number, rows: readonly string[], key: Record<string, number>, flip = false, k = 1) {
    rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = key[row[flip ? row.length - 1 - i : i]]; if (c !== undefined) k === 1 ? this.px(Math.floor(x) + i, Math.floor(y) + j, c) : this.rect(Math.floor(x) + i * k, Math.floor(y) + j * k, k, k, c); } });
  }
}
