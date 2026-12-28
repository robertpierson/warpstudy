// A badge frame for every pilot level: shape, metal, studs and wings all come from the number.
import { Layer } from './layer.ts';
import { C } from './palette.ts';
const METALS: [number, number, number][] = [[C.brick, C.orange, C.butter], [C.steel, C.silver, C.white], [C.orange, C.gold, C.butter], [C.teal, C.mint, C.white], [C.violet, C.lilac, C.white], [C.crimson, C.pink, C.rose], [C.navy, C.cyan, C.ice]];
/** How far the edge is from the middle, at angle a. 1 is a circle. */
const SHAPES: ((a: number) => number)[] = [() => 0.86, (a) => Math.min(1.1, 0.78 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)))), (a) => 0.98 / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))) + 0.08, (a) => 0.8 / Math.cos(((a + Math.PI / 6 + 9 * Math.PI) % (Math.PI / 3)) - Math.PI / 6), (a) => (Math.sin(a) > 0 ? 0.98 - Math.abs(Math.cos(a)) * 0.16 : Math.min(1.05, 0.74 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))))), (a) => 0.84 + 0.13 * Math.cos(a * 5 + Math.PI / 2), (a) => 0.84 + 0.1 * Math.sign(Math.cos(a * 8)), (a) => 0.82 + 0.13 * Math.abs(Math.cos(a * 3 + Math.PI / 2))];
export function drawBadge(level: number): Layer {
  const l = new Layer(40, 32), n = Math.max(1, Math.floor(level)) - 1, cx = 20, cy = 16, R = 14, f = SHAPES[n % 8], m = METALS[Math.floor(n / 4) % 7], wings = Math.min(3, Math.floor(n / 8)), studs = Math.floor(n / 3) % 7;
  for (let w = 0; w < wings; w++) for (const s of [-1, 1]) for (let i = 0; i < 9 - w * 2; i++) l.rect(cx + s * (11 + i) - (s < 0 ? 1 : 0), cy - 6 + w * 5 + (8 - i) * 0.5, 2, 3, i > 6 - w * 2 ? m[2] : m[w % 2 ? 0 : 1]);
  for (let y = 0; y < 32; y++) for (let x = 5; x < 35; x++) { const dx = x - cx + 0.5, dy = y - cy + 0.5, r = Math.hypot(dx, dy) / R, e = f(Math.atan2(dy, dx)); if (r > e + 0.07) continue; l.px(x, y, r > e ? C.ink : r > e - 0.13 ? (dy < -dx * 0.4 ? m[2] : m[1]) : r > e - 0.24 ? m[0] : dy < 0 ? C.indigo : C.deep); }
  for (let i = 0; i < studs; i++) { const a = -Math.PI / 2 + (i - (studs - 1) / 2) * 0.5, e = f(a) - 0.1; l.rect(cx + Math.cos(a) * e * R - 1, cy + Math.sin(a) * e * R - 1, 2, 2, C.white); }
  return l;
}
