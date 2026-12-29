// The mystery crate, built from the same parts as the ships so the same light falls on it.
import { spin, move, quad, type Tri, type V3 } from './shape.ts';
import { C } from './palette.ts';
import type { Ship } from './ships.ts';
import type { Skin } from './skins.ts';
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, s: number): Tri[] => {
  const out: Tri[] = [], p = (x: number, y: number, z: number): V3 => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0];
  for (const [a, b, c, d] of [[1, 5, 7, 3], [0, 2, 6, 4], [2, 3, 7, 6], [0, 4, 5, 1], [4, 6, 7, 5], [0, 1, 3, 2]].map((q) => q.map((n) => p(n & 4, n & 2, n & 1)))) quad(out, a, b, c, d, s);
  return out;
};
const X = 0.86, Z = 0.56, TOP = 0.06, LID = 0.44;
/** A round lid cut into planks: r makes it a little bigger, so bands sit on top of the wood. */
const arch = (x0: number, x1: number, r: number, slot: (i: number) => number, n = 7): Tri[] => {
  const out: Tri[] = [], at = (x: number, i: number): V3 => { const a = (i / n) * Math.PI; return [x, TOP + 0.05 + Math.sin(a) * LID * r, Math.cos(a) * Z * r]; };
  for (let i = 0; i < n; i++) { quad(out, at(x0, i), at(x1, i), at(x1, i + 1), at(x0, i + 1), slot(i)); for (const x of [x0, x1]) out.push({ p: [[x, TOP + 0.05, 0], at(x, i), at(x, i + 1)], s: slot(-1) }); }
  return out;
};
const bands = [[-X - 0.02, -X + 0.17], [X - 0.17, X + 0.02]] as const;
function lid(): Tri[] {
  return [...arch(-X, X, 1, (i) => (i < 0 ? 1 : i % 2)), ...bands.flatMap(([a, b]) => arch(a, b, 1.09, () => 2)), ...bands.flatMap(([a, b]) => box(a, b, TOP + 0.01, TOP + 0.09, -Z * 1.09, Z * 1.09, 2)), ...box(-X, X, TOP + 0.03, TOP + 0.1, Z - 0.02, Z + 0.05, 2),
    ...box(-0.19, 0.19, TOP - 0.06, TOP + 0.24, Z - 0.02, Z + 0.12, 2)];
}
function chest(): Tri[] {
  const out: Tri[] = []; for (let i = 0; i < 4; i++) { const y = -0.62 + i * 0.165, g = i % 2 ? 0 : 0.012; out.push(...box(-X + g, X - g, y, y + 0.165, -Z + g, Z - g, i % 2)); }
  for (const [a, b] of bands) { out.push(...box(a, b, -0.68, TOP, -Z - 0.05, Z + 0.05, 2)); for (const y of [-0.55, -0.12]) out.push(...box((a + b) / 2 - 0.04, (a + b) / 2 + 0.04, y, y + 0.08, Z, Z + 0.09, 3)); }
  out.push(...box(-X - 0.03, X + 0.03, -0.7, -0.6, -Z - 0.03, Z + 0.03, 2), ...box(-X + 0.03, X - 0.03, TOP - 0.02, TOP + 0.03, -Z + 0.02, Z + 0.01, 4), ...box(-0.19, 0.19, -0.3, TOP - 0.02, Z - 0.02, Z + 0.1, 2));
  return out;
}
/** The keyhole star, on the front of the lock. */
const star = (): Tri[] => Array.from({ length: 8 }, (_, i): Tri => { const p = (k: number): V3 => { const a = (k / 8) * Math.PI * 2, r = k % 2 ? 0.055 : 0.16; return [Math.sin(a) * r, -0.05 + Math.cos(a) * r, Z + 0.135]; }; return { s: 4, p: [[0, -0.05, Z + 0.15], p(i), p(i + 1)] }; });
/** open goes from 0, shut, to 1, all the way back on its hinge. */
export const crateModel = (yaw: number, open = 0): Ship => ({
  id: `crate${yaw.toFixed(2)}|${open.toFixed(2)}`, name: '', rarity: 'common', say: '', jets: [],
  tris: () => { const top = [...lid(), ...star()], hinge: V3 = [0, -TOP - 0.05, Z]; return spin([...chest(), ...move(spin(move(top, hinge), -open * 1.9, 0), [0, TOP + 0.05, -Z])], yaw, 1); },
});
export const crateSkin = (glow: number = C.cyan): Skin => ({ id: 'crate', name: '', rarity: 'common', cols: [C.violet, C.indigo, C.gold, C.white, glow, C.ink] });
