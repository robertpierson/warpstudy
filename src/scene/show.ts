import type { Layer } from '../render/layer.ts';
import { C } from '../render/palette.ts';
import type { Rarity } from '../tuning.ts';
import type { Rect } from './town.ts';
/** Little idle habits, one per ship. */
export const sway = (ship: string, t: number) => Math.sin(t * (1 + (ship.length % 4) * 0.35) + ship.charCodeAt(0)) * 0.07;
type Beam = { id: string; name: string; rarity: Rarity; draw: (l: Layer, x: number, y: number, len: number, w: number, t: number, c: number[]) => void };
export const BEAMS: Beam[] = [
  { id: 'classic', name: 'Classic', rarity: 'common', draw: (l, x, y, len, w, t, c) => { l.rect(x, y - w, len, w * 2 + 1, c[1]); l.rect(x, y - (w >> 1), len, (w >> 1) * 2 + 1, c[0]); l.rect(x, y, len, 1, C.white); l.disc(x + len, y, w + 1 + (Math.floor(t * 12) % 2), C.white); } },
];
export const drawBeam = (l: Layer, id: string, x: number, y: number, len: number, w: number, t: number, c: number[]) => { if (len > 1) (BEAMS.find((b) => b.id === id) ?? BEAMS[0]).draw(l, x, y, len, w, t, c); };
/** Things passing far away: a comet, asteroids, now and then a space whale. */
export function ambient(l: Layer, v: Rect, t: number, where: 'town' | 'space', zone = 0) {
  const T = Math.floor(t * 12) / 12, comet = (T * 0.11 + 0.3) % 1; if (comet < 0.3) { const f = comet / 0.3, x = v.x + v.w * (1.1 - f * 1.3), y = v.y + v.h * (0.1 + f * 0.35); for (let i = 0; i < 26; i++) if ((i + Math.floor(T * 12)) % 5 || i < 10) l.px(x + i * 1.6, y - i * 0.45, i < 5 ? C.white : i < 14 ? C.ice : C.violet); l.rect(x - 1, y - 1, 2, 2, C.white); }
  if (where === 'town') { for (let i = 0; i < 2; i++) { const f = (T * 0.018 + i * 0.5) % 1, x = v.x + v.w * (f * 1.2 - 0.1), y = v.y + v.h * (0.35 + i * 0.3) + Math.sin(T + i) * 2; const c = i ? C.pink : C.cyan; l.poly([[x + 8, y], [x - 5, y - 3], [x - 3, y], [x - 5, y + 3]], C.dusk); l.rect(x - 2, y, 6, 1, C.silver); l.rect(x - 9, y, 4, 1, c); l.px(x - 11 - (Math.floor(T * 8) % 3), y, c); } return; }
  const w = (T * 0.028 + 0.62) % 1; if (w < 0.45 && zone >= 1 && zone < 9) whale(l, v.x + v.w * (1.15 - (w / 0.45) * 1.4), v.y + v.h * 0.2 + Math.sin(T * 0.8) * 5, T);
  for (let i = 0; i < 4; i++) { const f = (T * (0.03 + i * 0.011) + i * 0.29) % 1, x = v.x + v.w * (1.08 - f * 1.2), y = v.y + v.h * (((i * 37) % 80) / 100 + 0.1), r = 2 + (i % 3); if (zone === 9) continue; l.disc(x, y, r, C.dusk); l.disc(x - 0.6, y - 0.6, r - 1, C.mauve); l.px(x - 1, y - 1, C.tan); }
}
function whale(l: Layer, x: number, y: number, t: number) {
  const f = Math.sin(t * 2) * 4; l.poly([[x, y], [x + 7, y - 7], [x + 24, y - 9], [x + 42, y - 3], [x + 52, y + f * 0.6], [x + 40, y + 4], [x + 22, y + 8], [x + 6, y + 6]], C.navy); l.poly([[x + 2, y + 2], [x + 8, y + 5], [x + 24, y + 7], [x + 36, y + 4], [x + 20, y + 3]], C.steel);
  l.poly([[x + 49, y + f * 0.6], [x + 62, y - 6 + f], [x + 58, y + f], [x + 62, y + 5 + f]], C.navy); l.poly([[x + 18, y + 4], [x + 27, y + 5], [x + 22, y + 13 - f * 0.7]], C.dusk); l.rect(x + 7, y - 1, 2, 2, C.butter); for (let i = 0; i < 5; i++) l.px(x + 16 + i * 5, y - 5 + (i % 2), (Math.floor(t * 3) + i) % 3 ? C.teal : C.cyan);
}
