// What stands behind things in the shop: slow rays in the rarity's color, or a whole turning galaxy for Cosmic.
import { stage } from '../app.ts';
import { BAYER, C } from '../render/palette.ts';
import { crateModel, crateSkin } from '../render/crate.ts';
import { onFrame } from '../time.ts';
import { h } from './dom.ts';
import type { Rarity } from '../tuning.ts';
type Rgb = [number, number, number];
const ramp = (s: string) => s.split(' ').map((x) => [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)) as Rgb);
const RAYS: Record<Exclude<Rarity, 'cosmic'>, Rgb[]> = {
  common: ramp('242b47 343e63 4b588a 6b7bb0'), uncommon: ramp('0b2c22 124b34 1b7447 2fa862'), rare: ramp('0b1a47 122f7c 1b4fbd 3b86ff'), epic: ramp('2b0c45 4d1577 7d25b3 bd4ff0'), legendary: ramp('431804 7f3407 c9640d ffb03a'),
};
const HOT = ramp('07061a 140a35 2c1068 5a1ba6 a42fc8 ec4fb4 ff9ac9 ffe4b0 ffffff'), COLD = ramp('07061a 0a0f3a 10226e 1a4bb4 1f8fdc 3fd8f4 a8fbff e8ffff ffffff');
const frac = (x: number) => x - Math.floor(x), rnd = (i: number) => frac(Math.sin(i * 127.1 + 11.7) * 43758.5453);
/** Makes a painter for one size. p runs from 0 to 1 and joins up with itself. */
export function painter(r: Rarity, w: number, hh: number, cy = 0.45): (d: Uint8ClampedArray, p: number) => void {
  const n = w * hh, ang = new Float32Array(n), rad = new Float32Array(n), log = new Float32Array(n), m = Math.min(w, hh), tilt = r === 'cosmic' ? -0.42 : 0, squash = r === 'cosmic' ? 1.65 : 1;
  for (let i = 0; i < n; i++) { const x = ((i % w) - w / 2 + 0.5) / m, y = (Math.floor(i / w) - hh * cy + 0.5) / m, a = x * Math.cos(tilt) - y * Math.sin(tilt), b = (x * Math.sin(tilt) + y * Math.cos(tilt)) * squash; ang[i] = Math.atan2(b, a); rad[i] = Math.hypot(a, b); log[i] = Math.log(rad[i] + 0.05); }
  const put = (d: Uint8ClampedArray, i: number, c: Rgb) => { d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; };
  const step = (v: number, k: number, i: number) => { const q = Math.min(0.999, Math.max(0, v)) * (k - 1); return Math.floor(q) + (q % 1 > BAYER[((Math.floor(i / w) & 3) << 2) | (i % w & 3)] ? 1 : 0); };
  if (r !== 'cosmic') { const c = RAYS[r]; return (d, p) => { for (let i = 0; i < n; i++) { const ray = Math.floor((ang[i] / (Math.PI * 2) + 0.5) * 18 + p * 2) & 1; put(d, i, c[step(0.74 - rad[i] * 0.62 + (ray ? 0.2 : -0.06), 4, i)]); } }; }
  const stars = Array.from({ length: Math.round(n / 90) }, (_, i) => ({ x: Math.floor(rnd(i) * w), y: Math.floor(rnd(i + 500) * hh), f: rnd(i + 900), big: i % 7 === 0 })), W: Rgb = [255, 255, 255], dot = (d: Uint8ClampedArray, x: number, y: number, c: Rgb) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < w && y < hh) put(d, y * w + x, c); };
  return (d, p) => {
    for (let i = 0; i < n; i++) { const a = ang[i] * 2 + log[i] * 4.6 + p * Math.PI * 4, v = 0.5 + 0.5 * Math.sin(a), hot = Math.sin(a / 2 + 0.785) > 0, b = v * v * Math.exp(-rad[i] * 1.55) * 1.05 + Math.exp(-rad[i] * 8) * 1.1 + 0.1; put(d, i, (hot ? HOT : COLD)[step(b, 9, i)]); }
    for (const s of stars) { const b = Math.sin((s.f + p * 2) * Math.PI * 2); if (b < -0.55) continue; const c = s.f > 0.6 ? W : s.f > 0.3 ? COLD[6] : HOT[6]; dot(d, s.x, s.y, c); if (s.big && b > 0.2) for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { dot(d, s.x + x, s.y + y, c); if (b > 0.75) dot(d, s.x + x * 2, s.y + y * 2, COLD[4]); } }
    const f = (p - 0.12) / 0.2; if (f > 0 && f < 1.3) for (let k = 0; k < 16; k++) { const x = w * (1.05 - f * 1.05) + k, y = hh * (0.04 + f * 0.34) - k * 0.42; dot(d, x, y, k < 2 ? W : k < 7 ? COLD[6] : COLD[4]); if (k < 3) dot(d, x, y + 1, W); }
  };
}
type Live = { cv: HTMLCanvasElement; draw: () => void; outs: Set<HTMLCanvasElement> };
const live = new Map<string, Live>(); let off: (() => void) | undefined, was = 0, now = 0;
const seconds = (r: Rarity) => (r === 'cosmic' ? 11 : 7), moves = (r: Rarity) => r === 'cosmic' || r === 'legendary';
/** One picture is painted per size and copied to every tile that shows it, so a page full of them costs the same as one. */
export function backdrop(r: Rarity, w = 96, hh = 72): HTMLCanvasElement {
  const key = `${r}${w}x${hh}`; let s = live.get(key);
  if (!s) { const cv = h('canvas', { width: w, height: hh }), x = cv.getContext('2d')!, im = x.createImageData(w, hh), f = painter(r, w, hh); s = { cv, outs: new Set(), draw: () => { f(im.data, frac(now / seconds(r))); x.putImageData(im, 0, 0); } }; s.draw(); live.set(key, s); }
  const el = h('canvas', { width: w, height: hh, class: 'pix back', 'aria-hidden': 'true' }); el.getContext('2d')!.drawImage(s.cv, 0, 0); if (moves(r)) { s.outs.add(el); run(); } return el;
}
function run() {
  off ??= onFrame((t) => { if (stage.calm || t - was < 0.083) return; was = now = t; let any = false; for (const s of live.values()) { for (const o of s.outs) if (!o.isConnected) s.outs.delete(o); if (!s.outs.size) continue; any = true; s.draw(); for (const o of s.outs) o.getContext('2d')!.drawImage(s.cv, 0, 0); } if (!any) { off?.(); off = undefined; } });
}
const shots = new Map<string, HTMLCanvasElement>();
/** The crate from one side. Kept, because it is drawn many times a second. */
export function crateShot(yaw: number, open = 0, glow: number = C.cyan, w = 132, hh = 112) { const key = `${yaw.toFixed(2)}|${open.toFixed(2)}|${glow}|${w}`; let c = shots.get(key); if (!c) { c = stage.px.snap(crateModel(yaw, open), crateSkin(glow), w, hh, { size: w * 0.84, x: w / 2, y: hh * 0.55, roll: 0.42, yaw: 0 }); shots.set(key, c); } return c; }
/** The crate in the shop: it floats, turns a little, and light leaks out of it. */
export function crateArt(): HTMLCanvasElement {
  const w = 132, hh = 112, cv = h('canvas', { width: w, height: hh, class: 'pix cratepic', 'aria-hidden': 'true' }), x = cv.getContext('2d')!, col = ['#5ff2ff', '#ffffff', '#ffc247', '#ffa3dc'];
  const draw = (t: number) => { const k = Math.round(Math.sin(t * 0.9) * 6) / 6, y = Math.round(Math.sin(t * 1.8) * 3); x.clearRect(0, 0, w, hh); x.drawImage(crateShot(k * 0.5), 0, y - 2); for (let i = 0; i < 12; i++) { const f = frac(i / 12 + t * 0.22), X = w / 2 + Math.sin(i * 2.4 + f * 2) * (26 + (i % 4) * 9), Y = hh * 0.55 - f * 58; if (f > 0.75 && Math.floor(t * 10 + i) % 2) continue; x.fillStyle = col[i % 4]; const z = f < 0.5 && i % 3 === 0 ? 3 : f < 0.7 ? 2 : 1; x.fillRect(Math.round(X), Math.round(Y), z, z); } };
  let last = 0, seen = false; draw(0.6); if (!stage.calm) { const stop = onFrame((t) => { if (cv.isConnected) seen = true; else if (seen) return stop(); if (t - last < 0.083) return; last = t; draw(t); }); } return cv;
}
