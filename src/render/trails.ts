import type { Layer } from './layer.ts';
import { BAYER, C } from './palette.ts';
import type { Rarity } from '../tuning.ts';
/** A trail draws itself from the engine leftwards. No memory: the same time gives the same picture. */
type Draw = (l: Layer, x: number, y: number, len: number, t: number, w: number, c: number[], seed: number) => void;
export type Trail = { id: string; name: string; rarity: Rarity; c: number[]; draw: Draw };
const fr = (v: number) => v - Math.floor(v), rnd = (i: number, s = 0) => fr(Math.sin(i * 127.1 + s * 311.7) * 43758.5453);
const sq = (l: Layer, x: number, y: number, s: number, c: number) => l.rect(x - s / 2, y - s / 2, s, s, c);
/** the jet every trail starts with: white hot, then color, five wide down to one */
const jet = (l: Layer, x: number, y: number, len: number, t: number, w: number, c: number[], keep = 1) => {
  for (let i = 0; i < len * keep; i++) { const f = i / len, s = Math.max(1, Math.round(w * (1 - f * 1.15))), col = f < 0.12 ? C.white : f < 0.3 ? c[0] : f < 0.62 ? c[1] : c[2], j = (Math.floor(t * 12) + i) & 3; if (f > 0.5 && BAYER[(i & 3) * 4 + j] < (f - 0.5) * 1.8) continue; l.rect(x - i, y - Math.floor(s / 2) + (f > 0.3 && rnd(i >> 2, Math.floor(t * 12)) > 0.75 ? 1 : 0), 1, s, col); }
};
export const TRAILS: Trail[] = [
  { id: 'dust', name: 'Comet dust', rarity: 'common', c: [C.ice, C.cyan, C.violet], draw: (l, x, y, len, t, w, c, s) => { jet(l, x, y, len, t, w, c); for (let i = 0; i < 9; i++) { const f = fr(rnd(i, s) + t * 0.7), d = f * len * 1.35; l.px(x - d, y + (rnd(i, s + 1) - 0.5) * (4 + f * w * 3), f < 0.5 ? c[0] : f < 0.8 ? c[1] : c[2]); } } },
];
export const trailById = (id: string) => TRAILS.find((t) => t.id === id) ?? TRAILS[0];
