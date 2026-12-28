import type { Layer } from '../render/layer.ts';
import { C } from '../render/palette.ts';
import { whole, type Group } from '../sky.ts';
import type { Rect } from './dock.ts';
type P = [number, number];
const ring = (x: number, y: number, r: number, n = 14, ry = r): P[] => [...Array(n + 1).keys()].map((i) => [x + Math.cos((i / n) * 6.2832) * r, y + Math.sin((i / n) * 6.2832) * ry]);
/** Where each idea's star sits, and the line picture a finished topic gets. Everything fits in 32 by 24. */
const SHAPES: Record<string, { at: P[]; lines: P[][] }> = {
  percent: { at: [[3, 8], [20, 3], [29, 12], [20, 21], [3, 16]], lines: [[[3, 8], [20, 3], [29, 12], [20, 21], [3, 16], [3, 8]], ring(24, 12, 1.5, 6), [[8, 15], [15, 8]]] }, // a price tag
  cells: { at: [[3, 12], [9.5, 18.5], [16, 12], [22.5, 5.5], [29, 12]], lines: [ring(9.5, 12, 6.5), ring(22.5, 12, 6.5), ring(9.5, 12, 2.2, 8), ring(22.5, 12, 2.2, 8)] }, // one cell becoming two
  ww1: { at: [[8, 4], [24, 4], [29, 12], [3, 9]], lines: [[[8, 4], [24, 4]], [[8, 18], [24, 18]], [[11, 4], [11, 18]], [[21, 4], [21, 18]], [[29, 12], [24, 15], [3, 12], [3, 9], [29, 12]], [[3, 9], [2, 4]]] }, // an old plane with two wings
  deriv: { at: [[4, 20], [14, 17], [22, 10], [28, 2]], lines: [[[4, 20], [9, 19.4], [14, 17], [18, 14], [22, 10], [25, 6.5], [28, 2]], [[13, 20], [31, 0]], [[2, 2], [2, 22], [30, 22]]] }, // a curve and its slope
  fractions: { at: [[16, 2], [26, 12], [16, 22], [6, 12], [16, 12]], lines: [ring(16, 12, 10, 20).slice(0, 16), [[26, 12], [16, 12], [16, 2]], ring(18.5, 9.5, 10, 20).slice(15), [[18.5, -0.5], [18.5, 9.5], [28.5, 9.5]]] }, // a pie with one quarter out
  photo: { at: [[16, 1], [24, 9], [16, 22], [8, 9], [16, 11]], lines: [[[16, 1], [21, 4], [24, 9], [22, 15], [16, 18], [10, 15], [8, 9], [11, 4], [16, 1]], [[16, 5], [16, 22]], [[16, 11], [21, 8]], [[16, 14], [11, 11]]] }, // a leaf
  supply: { at: [[7, 4], [26, 4], [16.5, 11.5], [7, 19], [26, 19]], lines: [[[7, 4], [26, 19]], [[7, 19], [26, 4]], [[3, 1], [3, 22], [30, 22]]] }, // two lines that cross
  llm: { at: [[4, 3], [28, 3], [28, 16], [9, 22], [4, 16]], lines: [[[4, 3], [28, 3], [28, 16], [15, 16], [9, 22], [9, 16], [4, 16], [4, 3]], [[9, 9], [12, 9]], [[15, 9], [18, 9]], [[21, 9], [24, 9]]] }, // a speech bubble
  ten: { at: [[5, 8], [10.5, 8], [16, 8], [21.5, 8], [27, 8]], lines: [[[2, 4], [30, 4], [30, 20], [2, 20], [2, 4]], [[2, 12], [30, 12]], [[7.75, 4], [7.75, 20]], [[13.25, 4], [13.25, 20]], [[18.75, 4], [18.75, 20]], [[24.25, 4], [24.25, 20]]] }, // a ten frame
};
/** Your own notes get a ring of stars around a page. */
const shape = (g: Group) => { const s = SHAPES[g.id]; return s && s.at.length === g.at.length ? s : { at: ring(16, 12, 14, g.at.length, 10).slice(0, -1), lines: [[[11, 6], [18, 6], [21, 9], [21, 18], [11, 18], [11, 6]] as P[], [[13, 11], [19, 11]] as P[], [[13, 14], [18, 14]] as P[]] }; };
export const starAt = (g: Group, i: number, x: number, y: number, s: number): P => { const p = shape(g).at[i]; return [Math.round(x + p[0] * s), Math.round(y + p[1] * s)]; };
/** One topic, with its corner at x, y and s pixels to a unit. grow: how much of the finished picture is drawn. */
export function drawGroup(l: Layer, g: Group, x: number, y: number, s: number, t: number, o: { grow?: number; aim?: number } = {}) {
  const { lines } = shape(g), k = s >= 1.35 ? 1 : 0;
  if (whole(g)) { const all = lines.flatMap((p) => p.slice(1).map((b, i) => [p[i], b])), n = Math.ceil(all.length * (o.grow ?? 1)); for (const [a, b] of all.slice(0, n)) for (let d = 0; d <= k; d++) l.line(x + a[0] * s, y + a[1] * s + d, x + b[0] * s, y + b[1] * s + d, d ? C.sea : C.cyan); }
  g.at.forEach((v, i) => {
    const [a, b] = starAt(g, i, x, y, s), arm = (n: number, w: number, c: number) => { l.rect(a - n, b - w, n * 2 + 1, w * 2 + 1, c); l.rect(a - w, b - n, w * 2 + 1, n * 2 + 1, c); };
    if (v === 1) { arm(2 + k, 0, C.silver); l.rect(a - k, b - k, 1 + k * 2, 1 + k * 2, C.night); l.px(a, b, C.night); }
    if (v === 2) { arm(2 + k, 0, C.gold); arm(1, 0, C.white); if (k) { arm(1, 1, C.gold); l.rect(a, b - 1, 1, 3, C.white); l.rect(a - 1, b, 3, 1, C.white); } }
    if (v === 3) { const beat = Math.floor(t * 2 + i) % 3 ? 0 : 1; arm(4 + k * 2 + beat, 0, C.gold); arm(2 + k, 1, C.butter); arm(1 + k, 1, C.white); for (const [p, q] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) l.px(a + p * (3 + k), b + q * (3 + k), C.gold); }
    if (o.aim === i) { const r = 6 + k * 2 + (Math.floor(t * 2) % 2); for (const p of [-1, 1]) for (const q of [-1, 1]) { l.rect(a + p * r - (p > 0 ? 2 : 0), b + q * r, 3, 1, C.cyan); l.rect(a + p * r, b + q * r - (q > 0 ? 2 : 0), 1, 3, C.cyan); } }
  });
}
/** Fits as many topics as there is room for into a patch of sky, the most lit ones when they don't all fit. */
export function place(gs: Group[], r: Rect, least = 0.8): { g: Group; x: number; y: number; s: number }[] {
  for (let n = gs.length; n > 0; n--) {
    let best = { s: 0, cols: 1, rows: 1 }; for (let cols = 1; cols <= n; cols++) { const rows = Math.ceil(n / cols), s = Math.min(r.w / cols / 42, r.h / rows / 33, 2.4); if (s > best.s) best = { s, cols, rows }; }
    if (best.s < least && n > 1) continue; const lit = (g: Group) => g.at.filter((x) => x > 1).length, keep = [...gs].sort((a, b) => lit(b) - lit(a)).slice(0, n), { s, cols, rows } = best, w = r.w / cols, h = r.h / rows;
    return gs.filter((g) => keep.includes(g)).map((g, i) => ({ g, s, x: r.x + (i % cols) * w + (w - 32 * s) / 2, y: r.y + Math.floor(i / cols) * h + (h - 24 * s) / 2 }));
  }
  return [];
}
