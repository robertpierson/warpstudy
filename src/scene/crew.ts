import type { Layer } from '../render/layer.ts';
import { C, DARK } from '../render/palette.ts';
/** Everyone is the same little astronaut. Only the suit color changes. */
export const SUITS = [C.red, C.cyan, C.gold, C.mint, C.pink, C.lilac, C.orange, C.ice];
const ROWS = ['...kkkkkk...', '..kwwwwwwk..', '.kwnnnnnnwk.', '.kwnqnnnnwk.', '.kwnnnnnnwk.', '..kwwwwwwk..', '..kccccccks.', '.kckcwwckck.', '.kckccccdck.', '..kkccddkk..', '...kckkdk...', '...kk..kk...'];
/** The same astronaut looking up at the sky. */
const UP = ['...kkkkkk...', '..kwnnnnwk..', '.kwnqnnnnwk.', '.kwnnnnnnwk.', '.kwwwwwwwwk.', ...ROWS.slice(5)];
/** c is the suit color. x is the left side and y the ground, both in palette pixels. */
export function drawCrew(l: Layer, c: number, x: number, y: number, k = 1, flip = false, up = false) {
  l.sprite(x, y - 12 * k, up ? UP : ROWS, { k: C.ink, w: C.white, n: C.navy, q: C.ice, c, d: DARK[c], s: C.steel }, flip, k);
}
