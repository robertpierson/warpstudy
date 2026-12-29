// The black hole. It eats the ideas you forget, and it lets go of the ones you get back.
import type { Layer } from '../render/layer.ts';
import { C } from '../render/palette.ts';
/** r: how big the dark part is. The bright ring is tilted, so half of it passes in front. */
export function drawHole(l: Layer, x: number, y: number, r: number, t: number) {
  if (r < 2) return; const cols = [C.white, C.butter, C.gold, C.orange, C.red, C.violet], n = Math.round(r * 9);
  const band = (front: boolean) => { for (let k = 5; k >= 0; k--) { const R = r * (1.32 + k * 0.2); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI + (front ? 0 : Math.PI), gap = Math.sin(a * 3 - t * (2.4 - k * 0.25) + k * 1.7); if (gap < -0.5 + (k > 3 ? 0.5 : 0)) continue; const cx = Math.cos(a) * R, cy = Math.sin(a) * R * 0.24; l.rect(x + cx + cy * 0.5, y + cy - cx * 0.2, 2, k < 2 ? 2 : 1, cols[k]); } } };
  l.disc(x, y, r * 1.16, C.violet); l.disc(x, y, r * 1.1, C.orange); l.disc(x, y, r * 1.05, C.butter); band(false); l.disc(x, y, r, C.ink); band(true);
}
