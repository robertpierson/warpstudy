import { Layer } from '../render/layer.ts';
import { C } from '../render/palette.ts';
import { drawCrew } from './crew.ts';
export type Rect = { x: number; y: number; w: number; h: number };
/** A landing pad alone in space, with your ship over it. The pad is drawn once; only its lights move. */
export class Dock {
  private base: Layer; pad: { x: number; y: number; size: number }; private lamps: { x: number; y: number }[] = []; private pilot: { x: number; y: number };
  constructor(public W: number, public H: number, public r: Rect) {
    const l = (this.base = new Layer(W, H)), wide = r.w > r.h * 1.1, X = (f: number) => Math.round(r.x + r.w * f), Y = (f: number) => Math.round(r.y + r.h * f);
    const a = X(wide ? 0.26 : 0.08), b = X(wide ? 0.68 : 0.92), y = Y(wide ? 0.63 : 0.76), d = Math.round(r.h * 0.085), s = Math.round((b - a) * 0.07), w = b - a;
    l.poly([[a + s, y], [b - s, y], [b, y + d], [a, y + d]], C.slate); l.rect(a + s, y, w - s * 2, 1, C.steel); // the top
    for (const f of [0.18, 0.82]) l.line(a + s + (w - s * 2) * f, y, a + w * f, y + d, C.dusk);
    l.rect(a, y + d, w, 5, C.indigo); l.rect(a, y + d, w, 1, C.lilac); l.poly([[a + 4, y + d + 5], [b - 4, y + d + 5], [b - w * 0.24, y + d + 13], [a + w * 0.24, y + d + 13]], C.deep); l.poly([[a + w * 0.4, y + d + 13], [a + w * 0.6, y + d + 13], [a + w * 0.55, y + d + 20], [a + w * 0.45, y + d + 20]], C.dusk);
    this.pad = { x: Math.round((a + b) / 2), y: Math.round(y - r.h * (wide ? 0.13 : 0.1)), size: Math.min(w * 0.78, r.h * 0.66) };
    for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2; if (i % 2) l.rect(this.pad.x + Math.cos(t) * w * 0.27, y + d * 0.52 + Math.sin(t) * d * 0.34, 3, 1, C.gold); }
    const n = Math.max(5, Math.round(w / 22)); for (let i = 0; i < n; i++) this.lamps.push({ x: Math.round(a + 5 + ((w - 12) * i) / (n - 1)), y: y + d + 2 });
    this.pilot = { x: b - s - 16, y: y + Math.round(d * 0.75) };
  }
  /** dy moves the pad down as we climb away from it. suit: the pilot's color. */
  draw(l: Layer, t: number, dy = 0, still = false, suit: number = C.red) {
    dy = Math.round(dy); if (dy >= this.H) return; const T = still ? 0 : Math.floor(t * 3);
    for (let y = this.H - 1; y >= dy; y--) for (let x = 0, o = (y - dy) * this.W, p = y * this.W; x < this.W; x++) { const c = this.base.d[o + x]; if (c !== 255) l.d[p + x] = c; }
    this.lamps.forEach((q, i) => l.rect(q.x, q.y + dy, 2, 2, (i + T) % 5 ? C.cyan : C.white)); drawCrew(l, suit, this.pilot.x, this.pilot.y + dy, 1, true);
  }
}
