// Name banners: a little flag that flies next to your nickname.
import { Layer } from './layer.ts';
import { C } from './palette.ts';
import type { Rarity } from '../tuning.ts';
export type Banner = { id: string; name: string; rarity: Rarity; c: [number, number, number]; art?: string[]; pat?: 'h' | 'v' | 'd' | 'check' | 'half' | 'rays' | 'wave' | 'spiral'; tail?: 0 | 1 | 2 };
const B = (id: string, name: string, rarity: Rarity, c: Banner['c'], o: Partial<Banner> = {}): Banner => ({ id, name, rarity, c, ...o });
const STAR = ['   x   ', '   x   ', ' xxxxx ', '  xxx  ', ' xx xx '], MOON = ['  xxx ', ' xx   ', ' x    ', ' xx   ', '  xxx '], BOLT = ['   xx', '  xx ', ' xxxx', '  xx ', ' x   '], BOOK = ['xxx xxx', 'xoo oox', 'xxx xxx', 'xoo oox', 'xxxxxxx'], HEART = [' xx xx ', 'xxxxxxx', ' xxxxx ', '  xxx  ', '   x   '], CROWN = ['x  x  x', 'xx x xx', 'xxxxxxx', 'xoxoxox', 'xxxxxxx'], EYE = ['  xxx  ', ' xooox ', 'xo x ox', ' xooox ', '  xxx  '], PLANET = ['   xxx  ', '  xxxxx ', 'oooooooo', '  xxxxx ', '   xxx  '], PAW = [' x x x ', '       ', '  xxx  ', ' xxxxx ', '  xxx  '], KEY = [' xx     ', 'x  xxxxx', 'x  x x x', ' xx     '], NOTE = ['  xxxx', '  x  x', '  x  x', 'xxxxx ', 'xx xx '], CUP = ['xxxxx ', 'xxxxxx', 'xxxx x', 'xxxxx ', ' xxx  '], FISH = [' xxxx x', 'xoxxxxx', 'xxxxxxx', ' xxxx x'];
// New ones go at the end: run codes store the position.
export const BANNERS: Banner[] = [
  B('plain', 'Plain', 'common', [C.steel, C.silver, C.white]), B('sunset', 'Sunset', 'common', [C.pink, C.orange, C.gold], { pat: 'h' }), B('garden', 'Garden', 'common', [C.teal, C.mint, C.butter], { pat: 'v', tail: 1 }), B('finish', 'Finish line', 'common', [C.white, C.ink, C.silver], { pat: 'check' }),
  B('candy', 'Candy', 'uncommon', [C.white, C.red, C.rose], { pat: 'd', tail: 1 }), B('tide', 'Tide', 'uncommon', [C.navy, C.cyan, C.ice], { pat: 'wave' }), B('halves', 'Fifty fifty', 'uncommon', [C.gold, C.violet, C.white], { pat: 'half', tail: 2 }),
  B('star', 'Gold star', 'rare', [C.deep, C.violet, C.gold], { art: STAR, tail: 1 }), B('moon', 'Night owl', 'rare', [C.night, C.indigo, C.butter], { art: MOON }), B('book', 'Bookworm', 'rare', [C.sea, C.teal, C.cream], { art: BOOK, tail: 2 }), B('paw', 'Good boy', 'rare', [C.orange, C.brick, C.cream], { art: PAW }), B('fish', 'Gone fishing', 'uncommon', [C.navy, C.steel, C.orange], { art: FISH, tail: 1 }), B('cup', 'Second coffee', 'uncommon', [C.mauve, C.plum, C.cream], { art: CUP }), B('song', 'Loud headphones', 'rare', [C.pink, C.purple, C.white], { art: NOTE, tail: 2 }),
  B('bolt', 'Short circuit', 'epic', [C.ink, C.violet, C.cyan], { art: BOLT, tail: 1 }), B('heart', 'Big heart', 'epic', [C.crimson, C.red, C.rose], { art: HEART, tail: 2 }), B('planet', 'Local planet', 'legendary', [C.deep, C.pink, C.mint], { art: PLANET }), B('key', 'Winding key', 'epic', [C.plum, C.orange, C.gold], { art: KEY, tail: 1 }),
  B('crown', 'Humble crown', 'legendary', [C.purple, C.gold, C.butter], { art: CROWN, tail: 2 }), B('sun', 'First light', 'cosmic', [C.red, C.gold, C.white], { pat: 'rays', art: EYE, tail: 1 }),
  B('spiral', 'Spiral arm', 'cosmic', [C.deep, C.pink, C.cyan], { pat: 'spiral', tail: 1 }),
  B('crest', 'Season one crest', 'rare', [C.deep, C.orange, C.butter], { pat: 'rays', art: STAR, tail: 2 }),
];
export const bannerById = (id: string) => BANNERS.find((b) => b.id === id) ?? BANNERS[0];
/** 26 by 15 flag on a pole. */
export function drawBanner(id: string): Layer {
  const b = bannerById(id), l = new Layer(27, 15), W = 24, H = 13, [p, q, r] = b.c;
  for (let y = 0; y < H; y++) { const cut = b.tail === 1 ? 5 - Math.abs(y - 6) * 0.85 : b.tail === 2 ? Math.abs(y - 6) * 0.95 : 0; for (let x = 0; x < W - cut; x++) { const wave = Math.round(Math.sin(x * 0.32) * 0.8), a = Math.atan2(y - 6, x - 10); let c = p;
    if (b.pat === 'h') c = [p, q, r][Math.floor((y / H) * 3)]; else if (b.pat === 'v') c = [p, q, r][Math.floor((x / W) * 3)]; else if (b.pat === 'd') c = (x + y) % 8 < 4 ? p : q; else if (b.pat === 'check') c = (Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? q : p; else if (b.pat === 'spiral') { const d = Math.hypot(x - 10, (y - 6) * 1.5), v = Math.sin(a * 2 + d * 0.62); c = d < 1.6 ? C.white : v > 0.45 ? (Math.cos(a + d * 0.31) > 0 ? q : r) : v > 0.1 ? C.violet : (x * 7 + y * 13) % 17 === 0 ? C.ice : p; } else if (b.pat === 'half') c = x * H > y * W ? p : q; else if (b.pat === 'rays') c = Math.sin(a * 8) > 0 ? p : q; else if (b.pat === 'wave') { const v = (y + Math.sin(x * 0.55) * 1.6) / H; c = v < 0.34 ? r : v < 0.6 ? q : p; } else if (y > H - 4 || y < 2) c = q;
    l.px(x + 2, y + 1 + wave, c); } }
  if (b.art) l.sprite(12 - (b.art[0].length >> 1), 7 - (b.art.length >> 1) + (b.pat ? 0 : 0), b.art, { x: r, o: b.pat ? C.gold : p });
  l.rect(0, 0, 2, 15, C.tan); l.px(0, 0, C.white); return l;
}
