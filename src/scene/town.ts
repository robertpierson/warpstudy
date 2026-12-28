import { Layer } from '../render/layer.ts';
import { C, DARK } from '../render/palette.ts';
import { rng } from '../rng.ts';
import { dancer, drawFolk } from './cast.ts';
export type Rect = { x: number; y: number; w: number; h: number };
type Spot = { x: number; y: number };
/** The town at night, seen from a rooftop. Buildings are drawn once; lights, dancers and neighbors move. */
export class Town {
  private base: Layer; spots: Spot[] = []; pad: Spot & { size: number }; party: Rect; private wins: { x: number; y: number; c: number; p: number }[] = []; roofY: number;
  constructor(public W: number, public H: number, public r: Rect) {
    const l = (this.base = new Layer(W, H)), rnd = rng(77), wide = r.w > r.h * 1.1, X = (f: number) => r.x + r.w * f, Y = (f: number) => r.y + r.h * f;
    const win = (x: number, y: number, w: number, h: number, dense: number, c = C.gold) => { for (let j = y + 4; j < y + h - 3; j += 6) for (let i = x + 3; i < x + w - 3; i += 5) if (rnd() < dense) { const k = rnd() < 0.12 ? C.cyan : rnd() < 0.2 ? C.orange : c; l.rect(i, j, 2, 3, k); if (rnd() < 0.12) this.wins.push({ x: i, y: j, c: k, p: rnd() * 20 }); } else l.rect(i, j, 2, 3, C.deep); };
    // far skyline, then nearer blocks
    for (let x = -6; x < W;) { const w = 12 + rnd() * 20, h = r.h * (0.10 + rnd() * 0.2), y = Y(0.70) - h; l.rect(x, y, w, H - y, C.indigo); if (rnd() < 0.4) l.rect(x + w / 2, y - 6, 1, 6, C.indigo); for (let j = y + 3; j < Y(0.7); j += 5) for (let i = x + 2; i < x + w - 2; i += 4) if (rnd() < 0.22) l.px(i, j, C.butter); x += w + (rnd() < 0.3 ? 3 : 0); }
    const px0 = wide ? 0.05 : -0.02, px1 = wide ? 0.27 : 0.3; // the street
    for (let x = -4 - (rnd() * 9), i = 0; x < W; i++) {
      const w = 26 + rnd() * 22, mid = (x + w / 2 - r.x) / r.w, h = r.h * (0.12 + rnd() * 0.24), y = Y(0.80) - h;
      if (mid > px0 && mid < px1) { x += w * 0.6; continue; }
      l.rect(x, y, w, H - y, C.dusk); l.rect(x + w - 2, y, 2, H - y, C.deep); l.rect(x, y, w, 2, C.violet); l.rect(x, y, 1, H - y, C.violet); win(Math.round(x), Math.round(y), Math.round(w), Math.round(H - y), 0.4);
      if (i % 3 === 1) { l.rect(x + 6, y - 9, 10, 9, C.deep); l.rect(x + 5, y - 11, 12, 2, C.indigo); l.rect(x + 7, y, 1, 3, C.deep); l.rect(x + 14, y, 1, 3, C.deep); } else if (i % 3 === 2) { l.rect(x + w - 9, y - 12, 1, 12, C.violet); l.rect(x + w - 11, y - 10, 5, 1, C.violet); }
      this.spots.push({ x: Math.round(x + w / 2 - 6), y: Math.round(y) }); x += w + 1;
    }
    this.party = { x: X(px0 - 0.03), y: Y(0.74), w: r.w * (px1 - px0 + 0.06), h: r.h * 0.28 };
    const P = this.party; l.rect(P.x, P.y, P.w, H - P.y, C.night); l.poly([[P.x, H], [P.x + P.w * 0.3, P.y], [P.x + P.w * 0.7, P.y], [P.x + P.w, H]], C.plum); l.poly([[P.x + P.w * 0.12, H], [P.x + P.w * 0.38, P.y], [P.x + P.w * 0.62, P.y], [P.x + P.w * 0.88, H]], C.mauve);
    for (const [a, b] of [[0, 0.28], [0.72, 1]]) { const x = P.x + P.w * a, w = P.w * (b - a), y = P.y - r.h * 0.12; l.rect(x, y, w, H - y, C.deep); l.rect(x, y, w, 2, C.pink); l.rect(a ? x : x + w - 1, y, 1, H - y, C.pink); win(Math.round(x), Math.round(y), Math.round(w), Math.round(H - y), 0.5); }
    // our roof
    const rx = X(wide ? 0.30 : 0.27), ry = (this.roofY = Math.round(Y(wide ? 0.70 : 0.74))), rh = r.h * 0.13, end = X(1) + 2;
    l.poly([[rx + 14, ry], [end, ry], [end, ry + rh], [rx, ry + rh]], C.slate); for (let i = 0; i < 9; i++) l.line(rx + 14 + (i * (end - rx)) / 8, ry, rx + (i * (end - rx)) / 8, ry + rh, C.dusk); for (const f of [0.3, 0.65]) l.line(rx + 14 * (1 - f), ry + rh * f, end, ry + rh * f, C.dusk);
    l.rect(rx + 14, ry - 5, end - rx, 5, C.indigo); l.rect(rx + 14, ry - 6, end - rx, 1, C.lilac); // back wall
    l.rect(rx - 2, ry + rh, end - rx + 4, 7, C.indigo); l.rect(rx - 2, ry + rh, end - rx + 4, 1, C.lilac); l.rect(rx, ry + rh + 7, end - rx, H, C.deep); l.rect(rx, ry + rh + 7, end - rx, 2, C.night); win(Math.round(rx + 2), Math.round(ry + rh + 12), Math.round(end - rx - 4), Math.round(H - ry), 0.45);
    const tx = X(wide ? 0.93 : 0.9); for (const d of [0, 13]) l.rect(tx - 7 + d, ry - 12, 2, 14, C.night); l.rect(tx - 10, ry - 34, 20, 23, C.mauve); for (let i = 0; i < 4; i++) l.rect(tx - 10 + i * 5, ry - 34, 1, 23, C.plum); l.poly([[tx - 12, ry - 34], [tx, ry - 43], [tx + 12, ry - 34]], C.crimson); l.rect(tx - 10, ry - 26, 20, 1, C.plum);
    const vx = rx + 22; l.rect(vx, ry - 11, 14, 11, C.steel); l.rect(vx, ry - 11, 14, 2, C.silver); for (let i = 0; i < 4; i++) l.rect(vx + 2, ry - 7 + i * 2, 10, 1, C.dusk);
    this.pad = { x: Math.round((rx + end) / 2 + 2), y: Math.round(ry - r.h * (wide ? 0.085 : 0.07)), size: Math.min((end - rx) * 0.62, r.h * 0.62) };
    const pw = this.pad.size * 0.62; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; if (i % 2) l.rect(this.pad.x + Math.cos(a) * pw, ry + rh * 0.55 + Math.sin(a) * rh * 0.4, 3, 1, C.gold); }
    this.spots = [{ x: rx + 38, y: ry + rh * 0.75 }, { x: end - 40, y: ry + rh * 0.95 }, ...this.spots.filter((s) => s.x > r.x && s.x < r.x + r.w - 12 && !(s.x > rx - 8 && s.y > ry - 20)), { x: rx + 12, y: ry + rh }, { x: end - 60, y: ry + 2 }, { x: vx + 1, y: ry - 11 }, { x: end - 22, y: ry + rh }, { x: rx + 56, y: ry + rh }, { x: end - 80, y: ry + rh }, { x: rx + 74, y: ry + 2 }, { x: rx + 3, y: ry + rh }].slice(0, 12).map((s) => ({ x: Math.round(s.x), y: Math.round(s.y) }));
  }
  /** dy moves the whole town down as we climb away from it */
  draw(l: Layer, t: number, dy = 0, folk = 0, poke: number[] = [], still = false) {
    dy = Math.round(dy); if (dy >= this.H) return; const T = still ? 1 : Math.floor(t * 12) / 12;
    if (dy <= 0) for (let i = 0; i < l.d.length; i++) { const c = this.base.d[i]; if (c !== 255) l.d[i] = c; }
    else for (let y = this.H - 1; y >= dy; y--) for (let x = 0, o = (y - dy) * this.W, p = y * this.W; x < this.W; x++) { const c = this.base.d[o + x]; if (c !== 255) l.d[p + x] = c; }
    for (const w of this.wins) if (Math.sin(T * 0.4 + w.p) > 0.7) l.rect(w.x, w.y + dy, 2, 3, C.deep);
    const P = this.party, cx = P.x + P.w / 2, y0 = P.y + dy, flash = Math.floor(T * 1.7) % 4;
    for (let i = 0; i < 3; i++) { const a = Math.sin(T * 0.8 + i * 2.1) * P.w * 0.24, cc = [C.pink, C.cyan, C.gold][(i + flash) % 3]; l.dither(cx + a * 0.6 - 7, y0 + 9 + i * 14, 14, 4, cc, 0.35); }
    l.rect(cx - 11, y0 - 3, 22, 7, C.ink); l.rect(cx - 11, y0 + 1, 22, 1, C.cyan); for (const s of [-15, 12]) { l.rect(cx + s, y0 - 7, 4, 11, C.ink); l.rect(cx + s + 1, y0 - 5 + (flash % 2), 2, 2, C.silver); l.rect(cx + s + 1, y0, 2, 2, C.silver); }
    dancer(l, cx - 2, y0 - 2, T * 1.2, 3);
    const rows = Math.min(9, Math.max(3, Math.floor((this.H - P.y) / 9))); for (let j = 0; j < rows; j++) { const y = P.y + 13 + j * 8, half = P.w * 0.17 + Math.min(j, 6) * 0.6, n = 4 + (j % 2); for (let i = 0; i < n; i++) dancer(l, cx - half + (i * half * 2) / (n - 1) + ((j * 5 + i * 3) % 4) - 3, y + dy, T, i * 3 + j * 5); }
    for (let k = 0; k < 3; k++) { const ya = P.y - r2(this.r.h, 0.09) + k * 11 + dy, xa = P.x + P.w * 0.26, xb = P.x + P.w * 0.73; for (let i = 0; i <= 12; i++) { const f = i / 12, x = xa + (xb - xa) * f, y = ya + Math.sin(f * Math.PI) * 5; l.px(x, y, C.mist); if (i % 2) l.rect(x, y + 1, 1, 2, [C.gold, C.pink, C.cyan, C.mint][(i + k + (still ? 0 : Math.floor(T * 1.4))) % 4]); } }
    for (let i = 0; i < Math.min(12, folk); i++) { const s = this.spots[i]; if (s) drawFolk(l, i, s.x, s.y + dy, T, t - (poke[i] ?? -99)); }
  }
}
const r2 = (h: number, f: number) => Math.round(h * f); void DARK;
