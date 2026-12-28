// The story scenes of the demo video: 480 by 240 pixels, drawn with the game's own palette, town and ships.
import { Layer } from '../render/layer.ts';
import { C } from '../render/palette.ts';
import { rng } from '../rng.ts';
import { Town } from '../scene/town.ts';
import type { Pixel } from '../render/pixel.ts';
import { BORED, bust, DJ, hand, KID, outlined, PIZZA, stander, type Mood } from './people.ts';
const W = 480, H = 240, BEAT = 60 / 104, cl = (v: number) => Math.min(1, Math.max(0, v)), ease = (v: number) => { v = cl(v); return v * v * v * (v * (v * 6 - 15) + 10); }, mix = (a: number, b: number, f: number) => a + (b - a) * f;
export type Cam = { k: number; x: number; y: number };
export type Cue = { t: number; k: string; p?: number };
type Ctx = { px: Pixel; cam: (c: Cam) => void; screen: (r: { x: number; y: number; w: number; h: number } | null, mode?: 'shot' | 'button' | 'none', hit?: boolean) => void; card: (on: boolean) => void };
export type Scene = { len: number; draw: (l: Layer, t: number, c: Ctx) => void; cues: Cue[] };
/** Key taps, grouped like someone thinking: a burst, a pause, a burst. */
const taps = (from: number, to: number, seed: number) => { const r = rng(seed), out: number[] = []; for (let t = from; t < to;) { const n = 3; for (let i = 0; i < n && t < to; i++) { out.push(t); t += 0.27; } t += 0.3 + r() * 0.25; } return out; };
const typing = (times: number[]): Cue[] => times.flatMap((t, i) => [{ t, k: 'key' }, { t: t + 0.01, k: 'huss', p: i % 3 }]);
const press = (times: number[], t: number) => { let n = -1; for (const x of times) if (x <= t) n++; const age = n < 0 ? 9 : t - times[n]; return { n, down: age < 0.11 ? 1 : 0, puff: age < 0.16 }; };
const mini = new Town(150, 96, { x: 12, y: -32, w: 210, h: 130 }), wide = new Town(720, 240, { x: 0, y: 0, w: 720, h: 240 }), big = new Layer(720, 240), win = new Layer(150, 96);
const lights = (l: Layer, y: number, t: number, sag = 8) => { for (let x = 0; x < W; x++) { const f = (x % 96) / 96, yy = y + Math.sin(f * Math.PI) * sag; l.px(x, yy, C.indigo); if (x % 12 === 6) { const on = (Math.floor(t * 2) + x / 12) % 3; l.rect(x - 1, yy + 1, 3, 4, [C.gold, C.pink, C.cyan, C.mint][Math.floor(x / 12) % 4]); if (on === 0) l.px(x, yy + 2, C.white); } } };
/** The street party, seen from inside it. quiet: the music has stopped and everyone is on a phone. */
function street(l: Layer, t: number, quiet = 0, rows = 3, seed = 3) {
  const r = rng(seed); l.rect(0, 0, W, H, C.night); for (let i = 0; i < 60; i++) l.px(r() * W, r() * 90, i % 5 ? C.steel : C.white);
  for (let x = -10, i = 0; x < W; i++) { const w = 46 + r() * 34, h = 95 + r() * 70, y = 176 - h; l.rect(x, y, w, h, i % 2 ? C.deep : C.dusk); l.rect(x, y, w, 2, C.indigo); l.rect(x + w - 3, y, 3, h, C.night); for (let j = y + 8; j < 170; j += 13) for (let a = x + 6; a < x + w - 8; a += 11) l.rect(a, j, 5, 7, r() < 0.45 ? [C.gold, C.orange, C.butter][Math.floor(r() * 3)] : C.night); x += w + 1; }
  if (!quiet) for (let i = 0; i < 4; i++) { const a = Math.sin(t * 1.1 + i * 1.7) * 0.5, x0 = 60 + i * 120, c = [C.pink, C.cyan, C.gold, C.violet][(i + Math.floor(t * 1.7)) % 4]; for (let y = 0; y < 176; y += 1) { const cx = x0 + a * y, w = 4 + y * 0.12; l.dither(cx - w, y, w * 2, 1, c, 0.17); } }
  lights(l, 14, t, 12); lights(l, 34, t + 1, 9); l.rect(0, 172, W, 68, C.slate); l.rect(0, 172, W, 2, C.steel); for (let i = 0; i < 9; i++) l.rect(i * 60 - 10, 206, 30, 3, C.gold);
  for (let j = 0; j < rows; j++) for (let i = 0; i < 17 - j * 2; i++) { const x = (i + (j % 2) * 0.5) * (30 + j * 4) - 12 + ((i * 7) % 9), y = 186 + j * 17; stander(l, x, y, i * 3 + j * 11, t, { glow: quiet > 0 && (i * 5 + j * 3) % 7 < quiet * 7, dance: quiet ? 0 : 1 }); }
  if (!quiet) for (let i = 0; i < 46; i++) { const f = (t * (0.16 + (i % 5) * 0.03) + i * 0.137) % 1; l.rect((i * 71) % W + Math.sin(t * 2 + i) * 6, f * 190, 2, 2, [C.pink, C.gold, C.cyan, C.mint][i % 4]); }
}
/** The kid's room, facing them. The door on the right matters at the end. */
function room(l: Layer, t: number, o: { mood: Mood; down: number; bob: number; door?: number; knock?: number; night?: number }) {
  l.rect(0, 0, W, H, C.deep); for (let x = 0; x < W; x += 24) l.rect(x, 0, 12, 178, C.dusk); l.rect(0, 174, W, 4, C.indigo); l.rect(0, 178, W, 62, C.night);
  // window with the party's light in it
  const col = [C.pink, C.cyan, C.gold, C.violet][Math.floor(t / BEAT) % 4]; l.rect(18, 24, 104, 88, C.mauve); l.rect(22, 28, 96, 80, C.ink); win.clear(); mini.draw(win, t, 0, 0); for (let y = 0; y < 80; y++) for (let x = 0; x < 96; x++) { const c = win.get(x + 4, y + 14); l.px(22 + x, 28 + y, c === 255 ? (y < 30 ? C.night : C.deep) : c); }
  l.dither(22, 72, 96, 36, col, 0.16); l.rect(68, 28, 3, 80, C.mauve); l.rect(22, 66, 96, 3, C.mauve); l.rect(14, 112, 112, 5, C.tan);
  l.dither(18, 118, 130, 56, col, 0.1);
  // a poster of the ship he is trying to make, and notes stuck round it
  l.rect(142, 20, 58, 70, C.cream); l.rect(145, 23, 52, 64, C.navy); l.poly([[188, 52], [160, 40], [165, 52], [160, 64]], C.lilac); l.poly([[188, 52], [165, 50], [165, 54]], C.white); l.rect(151, 45, 8, 2, C.cyan); l.rect(151, 57, 8, 2, C.cyan); for (let i = 0; i < 7; i++) l.px(149 + ((i * 17) % 44), 27 + ((i * 23) % 55), C.white);
  for (const [x, y, c] of [[296, 22, C.butter], [316, 30, C.rose], [300, 48, C.mint], [322, 56, C.butter]] as const) { l.rect(x, y, 16, 15, c); for (let i = 0; i < 3; i++) l.rect(x + 2, y + 3 + i * 4, 9 + ((i * 5) % 4), 1, C.slate); }
  l.rect(290, 84, 62, 4, C.mauve); for (const [i, c] of [C.red, C.teal, C.gold, C.violet, C.sea, C.pink].entries()) l.rect(293 + i * 8, 64 + (i % 3) * 3, 7, 20 - (i % 3) * 3, c); l.rect(343, 72, 7, 12, C.silver);
  // door
  const shake = o.knock && Math.sin(o.knock * 90) > 0 ? 1 : 0, D = 384 + shake; l.rect(D - 5, 24, 78, 152, C.mauve); l.rect(D, 29, 68, 147, C.brick); for (const y of [38, 100]) { l.rect(D + 9, y, 50, 50, C.crimson); l.rect(D + 11, y + 2, 46, 46, C.brick); } l.rect(D + 6, 100, 5, 8, C.gold); l.rect(D, 173, 68, 3, C.butter); l.dither(D - 10, 176, 92, 10, C.butter, 0.35);
  if (o.door) for (const x of [D + 16, D + 44]) l.rect(x, 172, 9, 5, C.ink);
  bust(l, 246, 146 + o.bob, KID, { glow: 1, ...o.mood });
  // desk, laptop from behind, the mess of a long night
  l.rect(120, 204, 252, 36, C.mauve); l.rect(120, 204, 252, 3, C.tan); l.rect(120, 238, 252, 2, C.plum);
  outlined(l, (q) => { q.rect(194, 158, 104, 46, C.steel); q.rect(194, 158, 104, 2, C.pale); q.rect(194, 158, 2, 46, C.silver); q.rect(188, 203, 116, 4, C.silver); }); outlined(l, (q) => { q.poly([[258, 180], [236, 170], [240, 180], [236, 190]], C.gold); q.rect(240, 179, 14, 2, C.white); }); l.rect(228, 175, 6, 2, C.cyan); l.rect(228, 184, 6, 2, C.cyan);
  for (const [i, x] of [168, 304].entries()) hand(l, x, 190, KID.skin, KID.shade, i === Math.floor(t * 7) % 2 ? o.down * 3 : 0);
  const n = o.night ?? 3; for (let i = 0; i < n; i++) outlined(l, (q) => { q.rect(134 + i * 9, 192 - (i % 2) * 2, 8, 13, [C.red, C.cyan, C.gold][i % 3]); q.rect(134 + i * 9, 192 - (i % 2) * 2, 8, 2, C.white); });
  for (let i = 0; i < n * 2; i++) outlined(l, (q) => { q.rect(326 + ((i * 13) % 38), 197 - Math.floor(i / 3) * 6, 8, 7, i % 2 ? C.pale : C.cream); q.px(329 + ((i * 13) % 38), 200 - Math.floor(i / 3) * 6, C.steel); });
}
const puff = (l: Layer, x: number, y: number, age: number) => { if (age < 0 || age > 0.5) return; const f = age / 0.5; for (let i = 0; i < 4; i++) l.disc(x + (i - 1.5) * 5 * (0.5 + f), y - f * 14 - (i % 2) * 3, 2.5 * (1 - f), C.mist); };
// the laptop screen in the over-the-shoulder shot, in scene pixels: twice as wide as tall, like the film
const SCR = { x: 176, y: 58, w: 168, h: 84 };
function shoulder(l: Layer, t: number, n: number, down: number, reach = 0) {
  l.rect(0, 0, W, H, C.deep); for (let x = 0; x < W; x += 24) l.rect(x, 0, 12, 170, C.dusk);
  l.rect(10, 8, 138, 116, C.mauve); l.rect(14, 12, 130, 108, C.ink); for (let y = 0; y < 96; y++) for (let x = 0; x < 130; x++) { if (!x && !y) { win.clear(); mini.draw(win, t, 0, 0); } const c = win.get(x + 2, y); l.px(14 + x, 24 + y, c === 255 ? (y < 34 ? C.night : C.deep) : c); }
  l.rect(76, 12, 3, 108, C.mauve); l.rect(14, 62, 130, 3, C.mauve); l.rect(6, 124, 146, 5, C.tan); const col = [C.pink, C.cyan, C.gold, C.violet][Math.floor(t / BEAT) % 4]; l.dither(0, 130, 170, 34, col, 0.12);
  // clock: the night is running out
  const cx = 420, cy = 44, a = t * 2.2; l.disc(cx, cy, 24, C.mauve); l.disc(cx, cy, 21, C.cream); for (let i = 0; i < 12; i++) l.rect(cx + Math.cos(i * Math.PI / 6) * 18, cy + Math.sin(i * Math.PI / 6) * 18, 2, 2, C.slate); l.line(cx, cy, cx + Math.cos(a) * 15, cy + Math.sin(a) * 15, C.ink); l.line(cx, cy, cx + Math.cos(a / 12 - 1.2) * 10, cy + Math.sin(a / 12 - 1.2) * 10, C.crimson); l.rect(cx, cy, 2, 2, C.ink);
  l.rect(0, 164, W, 76, C.mauve); l.rect(0, 164, W, 3, C.tan); l.rect(0, 214, W, 26, C.plum); l.dither(140, 167, 240, 34, C.tan, 0.3);
  // the laptop
  outlined(l, (q) => { q.rect(SCR.x - 6, SCR.y - 6, SCR.w + 12, SCR.h + 13, C.steel); q.rect(SCR.x - 6, SCR.y - 6, SCR.w + 12, 1, C.pale); q.poly([[SCR.x - 6, 149], [SCR.x + SCR.w + 6, 149], [SCR.x + SCR.w + 24, 184], [SCR.x - 24, 184]], C.silver); q.rect(SCR.x - 24, 184, SCR.w + 48, 4, C.steel); }); l.rect(SCR.x, SCR.y, SCR.w, SCR.h, C.ink);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 17; i++) { const w = 9.4 + j * 0.65, x = 260 - 8.5 * w + i * w, hit = down && (i * 7 + j * 5 + n * 3) % 23 === 0; l.rect(x, 153 + j * 6, w - 2, 4, hit ? C.cyan : C.slate); } l.rect(236, 178, 48, 4, C.steel);
  // code: one more word for every tap, scrolling
  const words = n + 1, r = rng(9); let x = SCR.x + 6, line = 0; const lines: [number, number, number, number][] = []; for (let i = 0; i < words; i++) { const w = 6 + Math.floor(r() * 20); if (x + w > SCR.x + 98) { line++; x = SCR.x + 6 + Math.floor(r() * 3) * 6; } lines.push([x, line, w, [C.cyan, C.lilac, C.mint, C.gold, C.rose][Math.floor(r() * 5)]]); x += w + 3; }
  const off = Math.max(0, line - 13); for (const [a, b, w, c] of lines) if (b >= off) l.rect(a, SCR.y + 6 + (b - off) * 5, w, 2, c); if (Math.floor(t * 3) % 2) l.rect(x, SCR.y + 5 + (line - off) * 5, 2, 4, C.white);
  // and beside it, the ship getting less rough
  const g = cl((n - 2) / 14), sx = SCR.x + 136, sy = SCR.y + 42; l.rect(SCR.x + 104, SCR.y + 6, 60, 72, C.night); const pts: [number, number][] = [[26, 0], [4, -5], [-14, -22], [-10, -5], [-20, -3], [-20, 3], [-10, 5], [-14, 22], [4, 5]]; const show = Math.ceil(g * pts.length); if (g > 0.75) { l.poly(pts.map(([a, b]) => [sx + a, sy + b]), C.lilac); l.poly([[sx + 26, sy], [sx - 8, sy - 3], [sx - 8, sy + 3]], C.white); } for (let i = 0; i < show; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; l.line(sx + p[0], sy + p[1], sx + q[0], sy + q[1], g > 0.75 ? C.white : C.cyan); } if (g >= 1) l.rect(sx - 28, sy - 1, 7, 3, C.cyan);
  // the kid from behind
  const hx = 92, hy = 196 - (down ? 1 : 0);
  outlined(l, (q) => { q.poly([[hx - 70, 240], [hx - 62, hy + 8], [hx - 40, hy - 6], [hx + 40, hy - 6], [hx + 62, hy + 8], [hx + 74, 240]], C.violet); q.poly([[hx - 70, 240], [hx - 62, hy + 8], [hx - 40, hy - 6], [hx - 30, hy - 6], [hx - 48, 240]], C.indigo); q.poly([[hx + 40, hy + 2], [hx + 62, hy + 6], [mix(204, 250, reach), mix(186, 178, reach)], [mix(204, 250, reach), mix(200, 192, reach)], [hx + 52, 236]], C.violet); q.rect(hx - 28, hy - 12, 56, 12, C.indigo); });
  hand(l, Math.round(mix(202, 250, reach)), Math.round(mix(184, 176, reach)) - 8, KID.skin, KID.shade, down * 3);
  outlined(l, (q) => { q.rect(hx - 29, hy - 60, 58, 50, C.deep); q.rect(hx - 24, hy - 66, 48, 8, C.deep); q.rect(hx - 24, hy - 10, 48, 5, C.deep); q.rect(hx - 10, hy - 70, 9, 6, C.deep); q.rect(hx + 8, hy - 69, 7, 5, C.deep); q.rect(hx + 22, hy - 54, 7, 40, C.indigo); q.rect(hx - 14, hy - 62, 22, 2, C.indigo); q.rect(hx - 30, hy - 70, 60, 5, C.steel); q.rect(hx - 36, hy - 66, 6, 28, C.steel); q.rect(hx + 30, hy - 66, 6, 28, C.steel); q.rect(hx - 39, hy - 42, 11, 22, C.pink); q.rect(hx + 28, hy - 42, 11, 22, C.pink); q.rect(hx - 39, hy - 42, 5, 22, C.purple); });
}
const T1 = taps(1.2, 4.3, 4), T2 = taps(0.4, 9.2, 8), full = 1920 / (SCR.w * 4);
const PH = { x: 150, y: 74, w: 180, h: 90 }, pull = 1920 / (PH.w * 4);
/** Zoom about one fixed point so r ends up centered, and never show past the edge of the drawing. */
const zoomTo = (r: { x: number; y: number; w: number; h: number }, k: number, f: number): Cam => { const K = Math.exp(Math.log(k) * f), g = (K - 1) / (k - 1), at = (c: number, size: number) => Math.min(0, Math.max(size - size * k, size / 2 - c * 4 * k)) * g; return { k: K, x: at(r.x + r.w / 2, 1920), y: at(r.y + r.h / 2, 960) }; };
export const SCENES: Record<string, Scene> = {
  // the town, then one lit window that isn't at the party
  town: { len: 5.4, cues: [{ t: 0, k: 'party', p: 0.9 }, { t: 3.4, k: 'party', p: 0.35 }, ...typing([4.1, 4.4, 4.7])], draw: (l, t, c) => {
    big.clear(); wide.draw(big, t, 0, 0); const f = ease((t - 0.9) / 3), sx = Math.round(mix(0, 238, f)); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = big.get(x + sx, y); if (v !== 255) l.px(x, y, v); }
    const wx = 545 - sx, wy = 118; outlined(l, (q) => { q.rect(wx - 60, wy - 34, 124, 160, C.dusk); q.rect(wx - 64, wy - 38, 132, 5, C.violet); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (!(i === 2 && j === 1)) { q.rect(wx - 51 + i * 28, wy - 25 + j * 30, 20, 22, C.deep); q.rect(wx - 49 + i * 28, wy - 23 + j * 30, 16, 18, C.night); q.rect(wx - 41 + i * 28, wy - 23 + j * 30, 1, 18, C.deep); q.rect(wx - 53 + i * 28, wy - 3 + j * 30, 24, 2, C.indigo); } q.rect(wx + 56, wy - 34, 8, 160, C.deep); }); l.rect(wx + 4, wy + 4, 22, 24, C.mauve); l.rect(wx + 6, wy + 6, 18, 20, C.gold); l.rect(wx + 6, wy + 6, 18, 5, C.butter);
    const b = press(T1.concat([4.1, 4.4, 4.7]), t).down; l.rect(wx + 9, wy + 12 + b, 8, 8, C.deep); l.rect(wx + 7, wy + 20 + b, 11, 6, C.violet); l.rect(wx + 18, wy + 18, 6, 1, C.steel); l.rect(wx + 18, wy + 21, 5, 5, C.steel); l.rect(wx + 17, wy + 13, 1, 6, C.cyan);
    const z = ease((t - 3) / 2.4), k = mix(1, 3.8, z * z), X = (wx + 15) * 4, Y = (wy + 16) * 4; c.cam({ k, x: 960 * z + X * (1 - z) - X * k, y: 480 * z + Y * (1 - z) - Y * k }); } },
  // face on, in the glow
  face: { len: 4.6, cues: [{ t: 0, k: 'party', p: 0.12 }, ...typing(T1), ...typing([0.2, 0.47, 0.74])], draw: (l, t, c) => {
    const p = press([0.2, 0.47, 0.74, ...T1], t); room(l, t, { mood: { lid: t % 3.1 < 0.12 ? 1 : 0.22, gaze: [Math.sin(t * 2.3) > 0 ? 1 : -1, 2], mouth: p.puff ? 'huss' : 'flat', brow: p.down ? -1 : 0 }, down: p.down, bob: p.down, night: 1 + Math.floor(t / 2.4) }); puff(l, 262, 134, p.n < 0 ? 9 : t - [0.2, 0.47, 0.74, ...T1][p.n]);
    c.cam(zoomTo({ x: 120, y: 46, w: 240, h: 120 }, 1.35, cl(t / 4.6))); } },
  // over the shoulder: the party outside, the ship on the screen
  build: { len: 9.6, cues: [{ t: 0, k: 'party', p: 0.16 }, ...typing(T2)], draw: (l, t, c) => { const p = press(T2, t); shoulder(l, t, p.n, p.down); c.cam(zoomTo({ x: 150, y: 30, w: 240, h: 120 }, 1.18, ease(t / 9.6))); } },
  // Launch, and straight in through the screen
  dive: { len: 5, cues: [{ t: 0, k: 'party', p: 0.12 }, { t: 1.55, k: 'tap' }, { t: 1.6, k: 'gather' }, { t: 2.2, k: 'party', p: -1 }, { t: 3.2, k: 'whoosh' }], draw: (l, t, c) => {
    const reach = ease((t - 0.7) / 0.8), hit = t > 1.55; shoulder(l, 9.6 + t, T2.length - 1, t > 1.5 && t < 1.7 ? 1 : 0, reach); c.screen(SCR, t < 1.75 ? 'button' : 'shot', hit); const s = zoomTo({ x: 150, y: 30, w: 240, h: 120 }, 1.18, 1), e = { k: full, x: -SCR.x * 4 * full, y: -SCR.y * 4 * full }, f = ease((t - 1.8) / 3.1), k = Math.exp(mix(Math.log(s.k), Math.log(e.k), f)), g = (k - s.k) / (e.k - s.k), w = (g * e.k) / k; const fx = (a: number, b: number) => (a / s.k) * (1 - w) + (b / e.k) * w; c.cam(f >= 1 ? e : { k, x: fx(s.x, e.x) * k, y: fx(s.y, e.y) * k }); } },
  // out of a phone, into the party
  phone: { len: 6, cues: [{ t: 0, k: 'whoosh' }, { t: 1.2, k: 'party', p: 0.95 }], draw: (l, t, c) => {
    street(l, t); c.screen(PH, 'shot'); outlined(l, (q) => { q.rect(PH.x - 9, PH.y - 6, PH.w + 18, PH.h + 12, C.night); q.rect(PH.x - 9, PH.y - 6, PH.w + 18, 1, C.steel); q.rect(PH.x - 6, PH.y + 38, 2, 12, C.slate); });
    for (const s of [0, 1]) { const e = s ? PH.x + PH.w + 9 : PH.x - 9, d = s ? 1 : -1, R = (q: Layer, a: number, y: number, w: number, h: number, c: number) => q.rect(s ? e + a : e - a - w, y, w, h, c), th = Math.floor(t * 5) % 2 === s ? 2 : 0; outlined(l, (q) => { q.poly([[e + 1 * d, 158], [e + 22 * d, 150], [e + 74 * d, 240], [e + 26 * d, 240]], C.teal); q.poly([[e + 1 * d, 158], [e + 8 * d, 155], [e + 40 * d, 240], [e + 26 * d, 240]], C.navy); }); outlined(l, (q) => { R(q, 0, 126, 16, 34, BORED.skin); R(q, 16, 132, 5, 26, BORED.shade); for (let i = 0; i < 3; i++) R(q, 0, 134 + i * 8, 9, 1, BORED.shade); }); outlined(l, (q) => { R(q, -7, 118 + th, 13, 10, BORED.skin); R(q, 4, 122 + th, 10, 14, BORED.skin); R(q, -7, 126 + th, 11, 2, BORED.shade); }); }
    const f = 1 - ease(t / 3); c.cam(f <= 0 ? { k: 1, x: 0, y: 0 } : zoomTo(PH, pull, f)); } },
  bored: { len: 3.4, cues: [{ t: 0, k: 'party', p: 0.95 }, { t: 1.5, k: 'huss', p: 0 }, { t: 1.8, k: 'huss', p: 1 }, { t: 2.1, k: 'huss', p: 2 }, { t: 2.5, k: 'right' }], draw: (l, t, c) => {
    street(l, t, 0, 2, 8); const up = t > 1.2, joy = t > 2.4; l.rect(0, 0, 0, 0, 0); bust(l, 240, 142 + (up && !joy ? (Math.floor(t * 7) % 2) : 0), BORED, { glow: 1, lid: joy ? 0 : up ? 0.1 : 0.55, gaze: [0, 2], brow: joy ? 3 : up ? 1 : -1, mouth: joy ? 'grin' : up ? 'huss' : 'flat' });
    outlined(l, (q) => { q.rect(188, 172, 104, 50, C.night); q.rect(188, 172, 104, 2, C.steel); q.rect(198, 180, 9, 9, C.slate); }); for (const x of [174, 286]) hand(l, x, 192, BORED.skin, BORED.shade, up && Math.floor(t * 7 + x) % 2 ? 2 : 0); c.cam(zoomTo({ x: 120, y: 50, w: 240, h: 120 }, 1.3, cl(t / 3.4))); } },
  dj: { len: 3.6, cues: [{ t: 0, k: 'party', p: 1 }, { t: 1.9, k: 'scratch' }, { t: 1.9, k: 'party', p: -1 }, { t: 2.5, k: 'huss', p: 0 }, { t: 2.8, k: 'huss', p: 1 }, { t: 3.1, k: 'huss', p: 2 }], draw: (l, t, c) => {
    const stop = t > 1.9; street(l, t, stop ? 0.3 : 0, 0, 12); for (const x of [18, 384]) { outlined(l, (q) => { q.rect(x, 58, 78, 146, C.ink); q.rect(x, 58, 78, 2, C.steel); }); for (const [y, r] of [[92, 22], [152, 30]]) { const b = stop ? 0 : Math.abs(Math.sin(t / BEAT * Math.PI)) * 3; l.disc(x + 39, y, r, C.slate); l.disc(x + 39, y, r - 4 + b * 0.6, C.night); l.disc(x + 39, y, r * 0.4 + b, C.steel); } }
    bust(l, 240, 138 + (stop ? 0 : Math.round(Math.abs(Math.sin(t / BEAT * Math.PI)) * 4)), DJ, { glow: stop ? 1 : 0, lid: stop ? 0 : 0.4, gaze: t > 1 ? [3, 2] : [0, 0], brow: stop ? 4 : 0, mouth: stop ? 'huss' : 'smirk', tilt: t > 1 ? 3 : 0 });
    l.rect(120, 186, 240, 54, C.dusk); l.rect(120, 186, 240, 3, C.pink); for (let i = 0; i < 9; i++) l.rect(130 + i * 26, 222, 14, 4, [C.pink, C.gold, C.cyan][(i + (stop ? 0 : Math.floor(t * 4))) % 3]);
    for (const x of [160, 246]) { l.poly([[x - 26, 205], [x - 14, 194], [x + 14, 194], [x + 26, 205], [x + 14, 214], [x - 14, 214]], C.ink); const a = stop ? 1 : t * 5; l.disc(x, 204, 4, C.red); l.rect(x + Math.cos(a) * 14, 204 + Math.sin(a) * 6, 4, 2, C.silver); }
    outlined(l, (q) => { q.poly([[292, 196], [300, 156], [352, 156], [348, 196]], C.steel); q.rect(296, 196, 58, 5, C.silver); }); l.rect(286, 160, 9, 34, C.cyan); hand(l, stop ? 276 : 148, stop ? 190 : 196, DJ.skin, DJ.shade, !stop && Math.floor(t * 8) % 2 ? 2 : 0); hand(l, stop ? 300 : 236, stop ? 204 : 196, DJ.skin, DJ.shade, stop && Math.floor(t * 7) % 2 ? 2 : 0); c.cam(zoomTo({ x: 130, y: 66, w: 240, h: 120 }, 1.22, cl(t / 3.6))); } },
  pizza: { len: 2.8, cues: [{ t: 0.4, k: 'huss', p: 1 }, { t: 0.7, k: 'huss', p: 2 }, { t: 1.0, k: 'huss', p: 0 }, { t: 1.8, k: 'poke', p: 0 }], draw: (l, t, c) => {
    street(l, 4, 0.6, 1, 21); bust(l, 220, 140, PIZZA, { glow: 1, lid: t > 1.8 ? 0 : 0.15, gaze: [t > 1.8 ? 3 : 0, t > 1.8 ? 1 : 2], brow: t > 1.8 ? 4 : 1, mouth: t > 1.8 ? 'o' : Math.floor(t * 6) % 2 ? 'huss' : 'flat' });
    outlined(l, (q) => { q.rect(178, 176, 84, 44, C.night); q.rect(178, 176, 84, 2, C.steel); q.rect(186, 183, 8, 8, C.slate); }); hand(l, 164, 194, PIZZA.skin, PIZZA.shade, Math.floor(t * 7) % 2 ? 2 : 0);
    // the box he forgot about
    const s = ease((t - 1) / 0.9), y = 178 + (s >= 1 ? 0 : 0); outlined(l, (q) => { q.rect(276, y, 78, 12, C.tan); q.rect(276, y, 78, 2, C.cream); q.rect(276, y - 14, 78, 12, C.tan); q.rect(276, y - 14, 78, 2, C.cream); }); hand(l, 262, 188, PIZZA.skin, PIZZA.shade); const px = 300 + s * 40, py = y - 18 + s * s * 60; outlined(l, (q) => { q.poly([[px, py], [px + 34, py + 4], [px + 6, py + 24 + s * 14]], C.gold); q.rect(px, py, 34, 4, C.orange); for (const [a, b] of [[8, 8], [18, 8], [9, 16]]) q.disc(px + a, py + b, 3, C.red); }); c.cam(zoomTo({ x: 120, y: 56, w: 240, h: 120 }, 1.2, cl(t / 2.8))); } },
  // silence, then everyone
  crowd: { len: 6, cues: [{ t: 1.0, k: 'huss', p: 0 }, { t: 1.3, k: 'huss', p: 1 }, { t: 1.6, k: 'huss', p: 2 }, ...typing(taps(2.1, 4.4, 6)), { t: 3.4, k: 'whoosh' }, { t: 3.6, k: 'surge', p: 0.8 }, { t: 4.1, k: 'surge', p: 1 }, { t: 4.6, k: 'cheer' }], draw: (l, t, c) => {
    street(l, t < 0.2 ? 4 : 4 + t * 0.2, cl(0.35 + t * 0.4), 4, 3); for (let i = 0; i < 13; i++) { const f = t - 2.9 - i * 0.13; if (f < 0) continue; const x = 26 + ((i * 97) % 430) + f * 14, y = 168 - f * f * 34 - f * 26, p = [C.white, C.cream, C.butter][i % 3]; for (let n = 1; n < 12; n++) l.rect(x - n * 0.7, y + 9 + n * 3, 2, 2, [C.white, C.cyan, C.pink, C.violet][Math.min(3, n >> 2)]); outlined(l, (q) => { q.poly([[x, y - 12], [x + 9, y + 8], [x + 1, y + 4], [x - 7, y + 8]], p); q.poly([[x, y - 12], [x + 2, y + 9], [x - 1, y + 4]], C.mist); }); }
    c.cam(zoomTo({ x: 90, y: 90, w: 300, h: 150 }, 1.25, 1 - ease(t / 4))); } },
  door: { len: 6.6, cues: [{ t: 0, k: 'key' }, ...typing([0.1, 0.4, 0.7]), { t: 1.1, k: 'knock' }, ...typing([4.2, 4.5, 4.8, 5.4, 5.7, 6.0])], draw: (l, t, c) => {
    const look = t > 1.3 && t < 4, p = press([0.1, 0.4, 0.7, 4.2, 4.5, 4.8, 5.4, 5.7, 6.0], t); room(l, 4, { mood: { lid: t % 2.9 < 0.1 ? 1 : 0.18, gaze: look ? [3, 0] : [0, 2], brow: look ? 2 : 0, mouth: t > 3 && t < 4 ? 'smirk' : p.puff ? 'huss' : 'flat', tilt: look ? 3 : 0 }, down: p.down, bob: p.down, door: t > 0.8 ? 1 : 0, knock: t > 1.1 && t < 1.65 ? t : 0, night: 3 }); if (!look && p.n >= 0) puff(l, 262, 134, t - [0.1, 0.4, 0.7, 4.2, 4.5, 4.8, 5.4, 5.7, 6.0][p.n]);
    c.cam(zoomTo({ x: 200, y: 20, w: 270, h: 135 }, 1.12, ease(t / 3))); } },
  end: { len: 5, cues: [{ t: 0, k: 'edge' }], draw: (_l, t, c) => { c.card(true); void t; } },
};
