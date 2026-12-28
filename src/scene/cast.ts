import type { Layer } from '../render/layer.ts';
const KEY: Record<string, number> = { k: 0, n: 1, D: 2, d: 3, i: 4, v: 5, l: 6, L: 7, N: 8, T: 9, a: 10, m: 11, q: 12, I: 13, e: 14, s: 15, S: 16, w: 17, h: 18, x: 19, r: 20, o: 21, g: 22, y: 23, c: 24, t: 25, u: 26, p: 27, f: 28, z: 29, E: 30, b: 31 };
/** The neighbors. Cartoons only, never shown as real players. Each has its own way to react to a poke. */
export type Folk = { name: string; rows: string[]; say: string; act: 'spin' | 'hop' | 'zap' | 'puff' | 'hide' | 'slide' | 'dig' | 'flip' | 'grow' | 'dance' | 'float' | 'wave' };
export const FOLK: Folk[] = [
  { name: 'Ninja', act: 'hide', say: 'You saw nothing.', rows: ['...kkkkkk...', '..kddddddk..', '..kddddddkrr', '..kcwkcwkkr.', '..kddddddk..', '...kddddk...', '..kddeeddk..', '.kdkdrrdkdk.', '.kdkddddkdk.', '..k.kddk.k..', '...kd..dk...', '...kk..kk...'] },
  { name: 'Wizard', act: 'puff', say: 'Poof! Still here.', rows: ['.....kk.....', '....kvgk....', '...kvvvvk...', '..kvvgvvvk..', '.kkkkkkkkkk.', '..kckcckck..', '..kwwwwwwk..', '..kvwwwwvkg.', '.kvvvwwvvkt.', '.kvvvvvvvkt.', '.kvvgvvgvkt.', '..kkkkkkkk..'] },
  { name: 'Robot', act: 'zap', say: 'Beep. That tickles.', rows: ['.....r......', '.....k......', '..kkkkkkkk..', '..kssssssk..', '..kskqqksk..', '..kssssssk..', '..kskkkksk..', '...keeeek...', '.kskseeskskk', '.ksksgrsksk.', '..k.kssk.k..', '...kkkkkk...'] },
  { name: 'Dragon', act: 'grow', say: 'Rawr. Politely.', rows: ['..k....k....', '..kgkkgk....', '..kaaaak....', '.kawkawkk...', '.kaaaaaaak..', '..kaakkkk.k.', '..kaaaak.kak', '.kpkammak.ak', '.kpkammakaak', '..k.kmmaaak.', '...kakkak...', '...kk..kk...'] },
  { name: 'Fox', act: 'flip', say: 'Wheee!', rows: ['..k......k..', '.kok....kok.', '.koookkoook.', '.koooooooook', '.kwkoooowkk.', '..kwwookwwk.', '...kwkkwwk..', '...koooook..', '..kowwwookw.', '..kowwwookoo', '..koookook..', '...kk.kkk...'] },
  { name: 'Penguin', act: 'slide', say: 'Slip and slide.', rows: ['....kkkk....', '...knnnnk...', '..knnnnnnk..', '..kwknnkwk..', '..kwwggwwk..', '..knwwwwnk..', '.knnwwwwnnk.', '.knkwwwwknk.', '.knkwwwwknk.', '..kkwwwwkk..', '...kkkkkk...', '...gg..gg...'] },
  { name: 'Groundhog', act: 'dig', say: 'Back in a second!', rows: ['............', '...kk..kk...', '..kttkkttk..', '..ktttttttk.', '..kkttkktk..', '..kttkkttk..', '..ktwwwttk..', '.kzttttttzk.', '.kzkcccckzk.', '..kzcccczk..', '..kzzzzzzk..', '..kkk..kkk..'] },
  { name: 'Cat', act: 'spin', say: 'Fine. One pet.', rows: ['............', '..k.....k...', '.ksk...ksk..', '.kssskkssk..', '.ksssssssk..', '.kskgsgksk..', '.ksssfsssk..', '..kssssskk..', '..kwwssk.kk.', '..kwwssskksk', '..kssssssssk', '..kk.kk.kkk.'] },
  { name: 'Astronaut', act: 'float', say: 'Houston, a finger.', rows: ['...kkkkkk...', '..kwwwwwwk..', '.kwNNNNNNwk.', '.kwNIqNNNwk.', '.kwNNNNNNwk.', '..kwwwwwwk..', '.kwkwrwwkwk.', '.kwkwwqwkwk.', '..kkwwwwkk..', '...kwwwwk...', '...kwkkwk...', '...kk..kk...'] },
  { name: 'Baker', act: 'hop', say: 'Careful, warm buns!', rows: ['..kkkkkkkk..', '..kwwwwwwk..', '..kkwwwwkk..', '...kttttk...', '...ktkkttk..', '...kttttk...', '..kzkzzkzk..', '.kxxwwwwxxk.', '.ktkwwwwktk.', '..k.kwwwk...', '...kNkkNk...', '...kk..kk...'] },
  { name: 'Grandma', act: 'dance', say: 'I still got it.', rows: ['....kkk.....', '...kssskk...', '..ksssssssk.', '..kstttttsk.', '..kqkttkqk..', '..kttttttk..', '...kttxtk...', '..kuuyyuuk..', '.ktkuuuuktk.', '..kuuuuuuk..', '..kuuuuuuk..', '...kkkkkk...'] },
  { name: 'Alien', act: 'wave', say: 'Take me to your quiz.', rows: ['...m....m...', '...k....k...', '..kmkkkkmk..', '.kmmmmmmmmk.', '.kmkkmmkkmk.', '.kmkwmmkwmk.', '..kmmmmmmk..', '...kmmmmk...', '..kmkmmkmk..', '..kmkmmkmk..', '...kmkkmk...', '...kk..kk...'] },
];
const flip = (rows: string[]) => [...rows].reverse();
/** poke: seconds since it was poked, or a big number */
export function drawFolk(l: Layer, i: number, x: number, y: number, t: number, poke = 99, k = 1) {
  const f = FOLK[i % FOLK.length]; let rows = f.rows, dx = 0, dy = 0, fl = false, sc = k; const p = poke / 1.1, on = p < 1, up = Math.sin(Math.min(1, p) * Math.PI);
  if (!on) { dy = Math.sin(t * 3 + i * 1.7) > 0.6 ? -1 : 0; fl = Math.sin(t * 0.5 + i * 2.3) > 0.4; if ((t + i * 1.3) % 3.7 < 0.12) rows = rows.map((r, j) => (j === 3 || j === 4 ? r.replace(/wk/g, 'kk') : r)); }
  else if (f.act === 'spin') fl = Math.floor(p * 10) % 2 === 1; else if (f.act === 'hop') dy = -Math.abs(Math.sin(p * Math.PI * 2)) * 10;
  else if (f.act === 'zap') { dx = Math.floor(p * 16) % 2 ? 1 : -1; for (let n = 0; n < 5; n++) l.px(x + 6 * k + Math.cos(n * 1.3 + p * 9) * 11, y - 6 * k + Math.sin(n * 1.3 + p * 9) * 10, n % 2 ? 12 : 23); }
  else if (f.act === 'puff') { if (p < 0.55) { for (let n = 0; n < 7; n++) l.disc(x + 6 * k + Math.cos(n * 0.9) * p * 14, y - 6 * k + Math.sin(n * 0.9) * p * 12, 3 * (1 - p), n % 2 ? 6 : 7); return; } }
  else if (f.act === 'hide') { if (p > 0.15 && p < 0.7) { l.rect(x + 2 * k, y - 2 * k, 8 * k, 2 * k, 3); return; } dy = p < 0.15 ? 5 : 0; } else if (f.act === 'slide') dx = Math.sin(p * Math.PI * 2) * 12; else if (f.act === 'dig') { rows = rows.slice(0, Math.max(0, Math.round(12 * (1 - up)))); dy = 12 * k - rows.length * k; for (let n = 0; n < 6; n++) l.px(x + 6 * k + (n - 3) * 3, y - up * 9 * (1 + (n % 3) * 0.3), 25); }
  else if (f.act === 'flip') { dy = -up * 16; if (p > 0.3 && p < 0.7) rows = flip(rows); } else if (f.act === 'grow') { sc = k + (p > 0.15 && p < 0.8 ? 1 : 0); dx = -(sc - k) * 5; for (let n = 0; n < 6 && p > 0.3 && p < 0.8; n++) l.px(x - 6 - n * 2, y - 14 * k + ((n * 7 + Math.floor(p * 30)) % 5), n % 2 ? 22 : 20); }
  else if (f.act === 'dance') { fl = Math.floor(p * 8) % 2 === 1; dy = Math.floor(p * 8) % 2 ? -2 : 0; } else if (f.act === 'float') dy = -up * 22; else if (f.act === 'wave') dx = Math.sin(p * 20) * 3;
  l.sprite(x + dx, y - 12 * sc + dy, rows, KEY, fl, sc);
}
/** A tiny dancer far below, four pixels wide. */
export function dancer(l: Layer, x: number, y: number, t: number, i: number, big = 1) {
  const c = [27, 12, 22, 11, 20, 6, 28, 21][i % 8], b = Math.floor(t * 3.5 + i * 0.37) % 2, k = big, up = b ? -k : 0;
  l.rect(x + k, y - 6 * k + up, 2 * k, 2 * k, [25, 24, 29][i % 3]); l.rect(x + k, y - 4 * k + up, 2 * k, 2 * k, c); l.rect(x + k, y - 2 * k + up, k, 2 * k - up, 3); l.rect(x + 2 * k, y - 2 * k + up, k, 2 * k - up, 3);
  const arm = (Math.floor(t * 3.5 + i) + i) % 3; l.rect(x, y - (arm ? 6 : 4) * k + up, k, k, c); l.rect(x + 3 * k, y - (arm === 1 ? 4 : 6) * k + up, k, k, c);
}
