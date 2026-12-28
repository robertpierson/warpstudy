// The four people in the video, seen from the chest up. Drawn from rectangles, with a dark outline added at the end.
import { Layer } from '../render/layer.ts';
import { C, DARK } from '../render/palette.ts';
export type Look = { skin: number; shade: number; hair: number; style: 'mop' | 'flat' | 'spike' | 'cap'; top: number; phones?: number; stubble?: boolean };
export type Mood = { lid?: number; gaze?: [number, number]; mouth?: 'flat' | 'grin' | 'o' | 'smirk' | 'huss'; brow?: number; glow?: number; tilt?: number };
export const KID: Look = { skin: C.cream, shade: C.tan, hair: C.deep, style: 'mop', top: C.violet, phones: C.pink };
export const BORED: Look = { skin: C.tan, shade: C.mauve, hair: C.brick, style: 'flat', top: C.teal, stubble: true };
export const DJ: Look = { skin: C.mauve, shade: C.plum, hair: C.cyan, style: 'spike', top: C.crimson, phones: C.gold };
export const PIZZA: Look = { skin: C.cream, shade: C.tan, hair: C.plum, style: 'cap', top: C.red };
const tmp = new Layer(480, 240);
/** Draw into a scratch sheet, then stamp it with a one pixel outline. */
export function outlined(l: Layer, draw: (t: Layer) => void, line: number = C.ink) {
  tmp.clear(); draw(tmp);
  for (let y = 0; y < 240; y++) for (let x = 0; x < 480; x++) { const c = tmp.d[y * 480 + x]; if (c !== 255) l.px(x, y, c); else if (tmp.get(x - 1, y) !== 255 || tmp.get(x + 1, y) !== 255 || tmp.get(x, y - 1) !== 255 || tmp.get(x, y + 1) !== 255) l.px(x, y, line); }
}
/** x is the middle, y is the chin. */
export function bust(l: Layer, x: number, y: number, p: Look, m: Mood = {}) {
  x = Math.round(x); y = Math.round(y); const dk = DARK[p.top], glow = m.glow ?? 0, tl = Math.round(m.tilt ?? 0), hx = x + tl;
  outlined(l, (t) => {
    // body
    t.poly([[x - 54, y + 70], [x - 50, y + 30], [x - 38, y + 17], [x - 14, y + 9], [x + 14, y + 9], [x + 38, y + 17], [x + 50, y + 30], [x + 54, y + 70]], p.top);
    t.poly([[x - 54, y + 70], [x - 50, y + 30], [x - 38, y + 17], [x - 30, y + 17], [x - 36, y + 34], [x - 38, y + 70]], dk); t.poly([[x + 34, y + 70], [x + 32, y + 36], [x + 37, y + 70]], dk);
    if (p.style === 'mop') { t.poly([[x - 24, y + 14], [x - 13, y + 3], [x + 13, y + 3], [x + 24, y + 14], [x + 10, y + 22], [x - 10, y + 22]], dk); t.rect(x - 7, y + 20, 1, 14, C.mist); t.rect(x + 7, y + 20, 1, 11, C.mist); }
    if (p.style === 'cap') { t.rect(x - 4, y + 14, 8, 56, C.butter); for (let j = 22; j < 70; j += 12) t.rect(x - 1, y + j, 2, 2, C.crimson); }
    if (p.style === 'spike') { t.poly([[x - 12, y + 10], [x, y + 40], [x + 12, y + 10]], C.night); for (let i = 0; i < 6; i++) t.rect(x - 9 + i * 2, y + 13 + i * 3, 2, 2, C.gold); for (let i = 0; i < 6; i++) t.rect(x + 8 - i * 2, y + 13 + i * 3, 2, 2, C.gold); }
    if (p.style === 'flat') { t.rect(x - 38, y + 38, 76, 5, C.mint); t.rect(x - 38, y + 48, 76, 5, C.mint); }
    t.rect(x - 8, y - 3, 16, 14, p.shade);
    // head
    const X = hx - 25, Y = y - 47; t.rect(X - 4, Y + 21, 5, 11, p.shade); t.rect(X + 49, Y + 21, 5, 11, p.skin);
    t.rect(X, Y, 50, 40, p.skin); t.rect(X + 2, Y + 40, 46, 3, p.skin); t.rect(X + 5, Y + 43, 40, 3, p.skin); t.rect(X, Y, 7, 40, p.shade); t.rect(X + 2, Y + 40, 7, 3, p.shade); t.rect(X + 5, Y + 43, 8, 3, p.shade);
    if (glow > 0.3 && p.skin !== C.mauve) { const g = p.skin === C.cream ? C.white  : p.skin === C.tan ? C.cream : C.tan; t.dither(X + 9, Y + 29, 36, 14, g, 0.45); t.rect(X + 13, Y + 44, 26, 1, g); t.rect(X + 12, Y + 26, 8, 2, g); t.rect(X + 32, Y + 26, 8, 2, g); }
    // eyes
    const [gx, gy] = m.gaze ?? [0, 0], lid = m.lid ?? 0.2;
    for (const ex of [X + 11, X + 31]) { t.rect(ex, Y + 15, 9, 10, C.white); t.rect(ex + 3 + gx, Y + 18 + gy, 4, 6 - Math.max(0, gy), C.ink); t.px(ex + 3 + gx, Y + 18 + gy, C.cyan); t.rect(ex, Y + 15, 9, Math.round(lid * 10), p.shade); t.rect(ex - 1, Y + 14 + Math.round(lid * 9), 11, 1, C.ink); }
    const b = Math.round(m.brow ?? 0), bc = p.hair === C.cyan ? C.ink : DARK[p.hair]; t.rect(X + 10, Y + 9 - b, 11, 3, bc); t.rect(X + 30, Y + 9 - b, 11, 3, bc);
    t.rect(X + 24, Y + 23, 3, 6, p.shade); t.rect(X + 23, Y + 28, 5, 2, p.shade);
    if (p.stubble) t.dither(X + 9, Y + 32, 34, 11, p.shade, 0.3);
    const mo = m.mouth ?? 'flat';
    if (mo === 'flat') t.rect(X + 19, Y + 36, 13, 2, C.plum); else if (mo === 'smirk') { t.rect(X + 19, Y + 36, 13, 2, C.plum); t.rect(X + 31, Y + 34, 3, 2, C.plum); }
    else if (mo === 'grin') { t.rect(X + 15, Y + 33, 21, 2, C.plum); t.rect(X + 16, Y + 35, 19, 3, C.white); t.rect(X + 18, Y + 38, 15, 2, C.plum); t.rect(X + 13, Y + 32, 2, 2, C.plum); t.rect(X + 36, Y + 32, 2, 2, C.plum); }
    else if (mo === 'o') { t.rect(X + 20, Y + 33, 10, 8, C.plum); t.rect(X + 22, Y + 38, 6, 3, C.crimson); } else { t.rect(X + 21, Y + 34, 8, 5, C.plum); t.rect(X + 22, Y + 35, 6, 1, C.white); }
    // hair
    if (p.style === 'mop') { t.rect(X - 4, Y - 9, 58, 14, p.hair); t.rect(X + 2, Y - 14, 44, 6, p.hair); t.rect(X - 5, Y - 2, 6, 24, p.hair); t.rect(X + 49, Y - 2, 6, 21, p.hair); for (const [i, w, h] of [[2, 9, 8], [13, 7, 5], [22, 10, 9], [35, 6, 4], [42, 8, 8]]) t.rect(X + i, Y + 4, w, h, p.hair); t.rect(X + 9, Y - 17, 8, 5, p.hair); t.rect(X + 30, Y - 18, 6, 6, p.hair); for (const [a, c, w] of [[6, -8, 15], [27, -11, 13], [38, -4, 9], [14, -2, 6]]) t.rect(X + a, Y + c, w, 2, C.indigo); }
    if (p.style === 'flat') { t.rect(X - 3, Y - 7, 56, 11, p.hair); t.rect(X - 3, Y, 5, 17, p.hair); t.rect(X + 48, Y, 5, 17, p.hair); t.rect(X + 4, Y - 10, 42, 4, p.hair); t.rect(X + 8, Y - 7, 20, 2, C.red); t.rect(X + 4, Y + 4, 22, 3, p.hair); }
    if (p.style === 'spike') { for (let i = 0; i < 6; i++) t.poly([[X - 2 + i * 9, Y + 4], [X + 1 + i * 10, Y - 17 - (i % 2) * 6], [X + 9 + i * 9, Y + 4]], i % 2 ? C.cyan : C.mint); t.rect(X, Y, 50, 4, C.teal); }
    if (p.style === 'cap') { t.rect(X - 3, Y + 1, 7, 13, p.hair); t.rect(X + 46, Y + 1, 7, 13, p.hair); t.rect(X - 4, Y - 11, 58, 13, C.red); t.rect(X + 3, Y - 16, 44, 6, C.red); t.rect(X - 4, Y - 11, 9, 13, C.crimson); t.rect(X - 9, Y + 1, 68, 5, C.crimson); t.poly([[X + 17, Y - 12], [X + 33, Y - 12], [X + 25, Y + 0]], C.butter); t.rect(X + 21, Y - 10, 3, 3, C.red); t.rect(X + 26, Y - 8, 3, 3, C.red); }
    if (p.phones) { t.rect(X - 1, Y - 18, 52, 5, C.steel); t.rect(X - 1, Y - 18, 52, 1, C.silver); t.rect(X - 7, Y - 14, 6, 30, C.steel); t.rect(X + 51, Y - 14, 6, 30, C.steel); for (const s of [-10, 50]) { t.rect(X + s, Y + 11, 10, 21, p.phones); t.rect(X + s, Y + 11, s < 0 ? 4 : 2, 21, DARK[p.phones]); } }
  });
}
export function hand(l: Layer, x: number, y: number, skin: number, shade: number, down = 0) { outlined(l, (t) => { t.rect(x, y + down, 20, 11, skin); t.rect(x + 2, y - 3 + down, 16, 3, skin); t.rect(x, y + down + 8, 20, 3, shade); for (let i = 1; i < 4; i++) t.rect(x + i * 5, y - 2 + down, 1, 7, shade); }); }
/** A whole person standing in a crowd, about 30 pixels tall, facing us. glow: they are looking at a phone. */
export function stander(l: Layer, x: number, y: number, i: number, t: number, o: { glow?: boolean; dance?: number; k?: number } = {}) {
  const k = o.k ?? 1, sk = [C.tan, C.cream, C.mauve, C.butter][(i * 7) % 4], top = [C.pink, C.cyan, C.gold, C.sea, C.red, C.lilac, C.rose, C.mint][(i * 5) % 8], hr = [C.plum, C.deep, C.brick, C.orange, C.night, C.purple][(i * 3) % 6], d = o.dance ?? 0, b = d ? Math.round(Math.abs(Math.sin(t * Math.PI * 104 / 60 + (i % 3) * 0.4)) * 4 * d) : 0, R = (a: number, c: number, w: number, h: number, q: number) => l.rect(x + a * k, y - b + c * k, w * k, h * k, q), Q = Math.floor(t * 3.4 + i) % 2;
  l.rect(x - 1 * k, y - 1, 14 * k, 2, C.ink); R(2, -10, 4, 10 + b / k, C.dusk); R(7, -10, 4, 10 + b / k, C.dusk); R(0, -22, 13, 13, top); R(0, -22, 2, 13, DARK[top]); R(2, -32, 9, 10, sk); R(2, -32, 2, 10, DARK[sk]); R(1, -34, 11, 4, hr); R(1, -31, 2, 5, hr); R(5, -28, 1, 2, C.ink); R(9, -28, 1, 2, C.ink);
  if (o.glow) { R(-1, -18, 4, 3, sk); R(10, -18, 4, 3, sk); R(3, -20, 8, 5, C.night); R(4, -19, 6, 3, C.cyan); R(3, -25, 7, 2, C.ice); }
  else if (d) { R(-3, Q ? -31 : -22, 3, 10, top); R(13, Q ? -22 : -31, 3, 10, top); R(-3, Q ? -34 : -13, 3, 3, sk); R(13, Q ? -13 : -34, 3, 3, sk); } else { R(-2, -21, 2, 10, DARK[top]); R(13, -21, 2, 10, top); }
}
