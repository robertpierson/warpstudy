// Finds a sheet of paper in a camera picture, pulls it flat and picks out its lines. Plain math on pixels, so it runs anywhere.
export type Dot = { x: number; y: number }; export type Quad = [Dot, Dot, Dot, Dot]; // top left, top right, bottom right, bottom left
export const grays = (rgba: Uint8ClampedArray, n = rgba.length / 4) => { const g = new Uint8Array(n); for (let i = 0; i < n; i++) g[i] = (rgba[i * 4] * 299 + rgba[i * 4 + 1] * 587 + rgba[i * 4 + 2] * 114) / 1000; return g; };
/** The brightness that best splits a picture in two. */
function split(g: Uint8Array): number { const h = new Array(256).fill(0); for (const v of g) h[v]++; let sum = 0, wB = 0, sB = 0, best = 0, at = 127; for (let i = 0; i < 256; i++) sum += i * h[i]; for (let i = 0; i < 256; i++) { wB += h[i]; if (!wB) continue; const wF = g.length - wB; if (!wF) break; sB += i * h[i]; const d = sB / wB - (sum - sB) / wF, v = wB * wF * d * d; if (v > best) { best = v; at = i; } } return at; }
const area = (q: Dot[]) => { let a = 0; for (let i = 0; i < q.length; i++) { const p = q[i], n = q[(i + 1) % q.length]; a += p.x * n.y - n.x * p.y; } return Math.abs(a) / 2; };
/** The page is the biggest bright shape with four corners. null when nothing looks like a page. Works best on a small picture, about 240 wide. */
export function findPage(g: Uint8Array, w: number, h: number): Quad | null {
  const at = split(g), seen = new Uint8Array(w * h), stack = new Int32Array(w * h); let best: number[] | null = null, most = 0;
  for (let s = 0; s < g.length; s += 7) { if (seen[s] || g[s] <= at) continue; let top = 0, n = 0; stack[top++] = s; seen[s] = 1; const c = [1e9, 0, -1e9, 0, -1e9, 0, 1e9, 0]; // extremes of x+y and x-y are the corners
    while (top) { const p = stack[--top], x = p % w, y = (p / w) | 0, a = x + y, b = x - y; n++; if (a < c[0]) { c[0] = a; c[1] = p; } if (b > c[2]) { c[2] = b; c[3] = p; } if (a > c[4]) { c[4] = a; c[5] = p; } if (b < c[6]) { c[6] = b; c[7] = p; }
      if (x > 0 && !seen[p - 1] && g[p - 1] > at) { seen[p - 1] = 1; stack[top++] = p - 1; } if (x < w - 1 && !seen[p + 1] && g[p + 1] > at) { seen[p + 1] = 1; stack[top++] = p + 1; } if (y > 0 && !seen[p - w] && g[p - w] > at) { seen[p - w] = 1; stack[top++] = p - w; } if (y < h - 1 && !seen[p + w] && g[p + w] > at) { seen[p + w] = 1; stack[top++] = p + w; } }
    if (n > most) { most = n; best = [c[1], c[3], c[5], c[7]]; } }
  if (!best || most < w * h * 0.12) return null; const q = best.map((p) => ({ x: p % w, y: (p / w) | 0 })) as Quad, a = area(q); if (a < w * h * 0.15 || a > w * h * 0.985 || most / a < 0.72 || most / a > 1.25) return null;
  for (let i = 0; i < 4; i++) { const p = q[i], n = q[(i + 1) % 4], o = q[(i + 2) % 4]; if (Math.hypot(n.x - p.x, n.y - p.y) < Math.min(w, h) * 0.2) return null; const v1 = [p.x - n.x, p.y - n.y], v2 = [o.x - n.x, o.y - n.y], cos = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1])); if (Math.abs(cos) > 0.62) return null; }
  return q;
}
/** How much two outlines differ, as a share of the picture. */
export const drift = (a: Quad, b: Quad, w: number) => Math.max(...a.map((p, i) => Math.hypot(p.x - b[i].x, p.y - b[i].y))) / w;
/** Pulls a tilted page flat, the way it would look from straight above. */
export function flatten(src: Uint8ClampedArray, w: number, h: number, q: Quad, most = 1800): { data: Uint8ClampedArray<ArrayBuffer>; w: number; h: number } {
  const d = (a: Dot, b: Dot) => Math.hypot(a.x - b.x, a.y - b.y); let W = Math.max(d(q[0], q[1]), d(q[3], q[2])), H = Math.max(d(q[0], q[3]), d(q[1], q[2])); const k = most / Math.max(W, H); W = Math.max(8, Math.round(W * k)); H = Math.max(8, Math.round(H * k));
  // the square-to-quad projection, solved by hand
  const [a, b, c, e] = q, dx1 = b.x - c.x, dx2 = e.x - c.x, sx = a.x - b.x + c.x - e.x, dy1 = b.y - c.y, dy2 = e.y - c.y, sy = a.y - b.y + c.y - e.y, det = dx1 * dy2 - dx2 * dy1 || 1e-9, g = (sx * dy2 - dx2 * sy) / det, i = (dx1 * sy - sx * dy1) / det, m = [b.x - a.x + g * b.x, e.x - a.x + i * e.x, a.x, b.y - a.y + g * b.y, e.y - a.y + i * e.y, a.y];
  const out = new Uint8ClampedArray(W * H * 4); for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const u = X / W, v = Y / H, z = g * u + i * v + 1, x = Math.min(w - 1.001, Math.max(0, (m[0] * u + m[1] * v + m[2]) / z)), y = Math.min(h - 1.001, Math.max(0, (m[3] * u + m[4] * v + m[5]) / z)), x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, p = (y0 * w + x0) * 4, o = (Y * W + X) * 4; for (let ch = 0; ch < 3; ch++) out[o + ch] = (src[p + ch] * (1 - fx) + src[p + 4 + ch] * fx) * (1 - fy) + (src[p + w * 4 + ch] * (1 - fx) + src[p + w * 4 + 4 + ch] * fx) * fy; out[o + 3] = 255; }
  return { data: out, w: W, h: H };
}
/** Notebook lines are long, thin and straight. Letters are not. ink: black and white pixels, 0 is ink. */
export function unrule(ink: Uint8ClampedArray, w: number, h: number) {
  const on = (x: number, y: number) => y >= 0 && y < h && x >= 0 && x < w && ink[(y * w + x) * 4] === 0, wipe = (x: number, y: number) => { const i = (y * w + x) * 4; ink[i] = ink[i + 1] = ink[i + 2] = 255; };
  for (const across of [true, false]) { const A = across ? h : w, B = across ? w : h, hit = (i: number, j: number) => (across ? on(j, i) : on(i, j)); const kill: [number, number][] = [];
    for (let i = 0; i < A; i++) { let from = -1, gap = 0, n = 0; for (let j = 0; j <= B; j++) { if (j < B && (hit(i, j) || hit(i - 1, j) || hit(i + 1, j))) { if (from < 0) { from = j; n = 0; } n++; gap = 0; } else if (from >= 0 && (++gap > 6 || j === B)) { if (n > B * 0.3) for (let k = from; k < j; k++) { let t = 1; while (t < 7 && hit(i - t, k)) t++; let u = 1; while (u < 7 && hit(i + u, k)) u++; if (hit(i, k) && t + u - 1 <= 5) kill.push(across ? [k, i] : [i, k]); } from = -1; } } }
    for (const [x, y] of kill) wipe(x, y); }
}
export type Row = { y0: number; y1: number; x0: number; x1: number };
/** Where each written line sits: rows with ink, split at the thin places between them. */
export function rows(ink: Uint8ClampedArray, w: number, h: number, [L, Z]: [number, number] = [0, w]): Row[] {
  const n = new Float32Array(h); for (let y = 0; y < h; y++) { let c = 0; for (let x = L; x < Z; x++) if (ink[(y * w + x) * 4] === 0) c++; n[y] = c; } const R = Math.max(2, Math.round(h / 260)), s = n.map((_, y) => { let a = 0, k = 0; for (let d = -R; d <= R; d++) if (n[y + d] !== undefined) { a += n[y + d]; k++; } return a / k; });
  const sorted = [...s].filter((v) => v > 0).sort((a, b) => a - b), high = sorted[Math.floor(sorted.length * 0.9)] ?? 0, cut = Math.max(1.5, high * 0.16), out: Row[] = []; let from = -1;
  for (let y = 0; y <= h; y++) { if (y < h && s[y] > cut) { if (from < 0) from = y; } else if (from >= 0) { if (y - from > h / 130) out.push({ y0: from, y1: y, x0: L, x1: Z }); from = -1; } }
  const tall = [...out].map((r) => r.y1 - r.y0).sort((a, b) => a - b)[out.length >> 1] ?? 0, pieces = out.flatMap((r) => { const k = Math.round((r.y1 - r.y0) / (tall * 1.25)); if (k < 2 || out.length < 3) return [r]; return Array.from({ length: k }, (_, i) => ({ ...r, y0: Math.round(r.y0 + ((r.y1 - r.y0) * i) / k), y1: Math.round(r.y0 + ((r.y1 - r.y0) * (i + 1)) / k) })); });
  return pieces.map((r) => { const pad = Math.round((r.y1 - r.y0) * 0.28) + 2, y0 = Math.max(0, r.y0 - pad), y1 = Math.min(h, r.y1 + pad); let x0 = w, x1 = 0, c = 0; const tallInk = Math.max(4, (r.y1 - r.y0) * 0.12); for (let x = L; x < Z; x++) { let k = 0; for (let y = r.y0; y < r.y1; y++) if (ink[(y * w + x) * 4] === 0) k++; c += k; if (k >= tallInk) { if (x < x0) x0 = x; if (x > x1) x1 = x; } } /* a leftover bit of a ruled line is too thin to count */ return { y0, y1, x0: Math.max(L, x0 - 26), x1: Math.min(Z, x1 + 26), c }; }).filter((r) => r.x1 - r.x0 > w * 0.04 && r.c > 40).slice(0, 60);
}
/** Two columns of notes have an empty strip down the middle. Each column is then read on its own, so lines never run together. */
export function columns(ink: Uint8ClampedArray, w: number, h: number): [number, number][] {
  const n = new Uint32Array(w); let all = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (ink[(y * w + x) * 4] === 0) { n[x]++; all++; }
  const few = h * 0.004; let best = [0, 0], from = -1; for (let x = Math.round(w * 0.25); x <= w * 0.75; x++) { if (n[x] <= few) { if (from < 0) from = x; if (x - from > best[1] - best[0]) best = [from, x]; } else from = -1; }
  if (best[1] - best[0] < w * 0.03) return [[0, w]]; const mid = (best[0] + best[1]) >> 1; let left = 0; for (let x = 0; x < mid; x++) left += n[x]; return left > all * 0.25 && left < all * 0.75 ? [[0, mid], [mid, w]] : [[0, w]];
}
