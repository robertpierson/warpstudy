// Ship shapes as data. Nose is +x, up is +y, wings run along z. About 2 units long.
// Each face carries a paint slot: 0 hull, 1 second color, 2 stripe, 3 metal, 4 glow, 5 cockpit.
export type V3 = [number, number, number];
export type Tri = { p: [V3, V3, V3]; s: number };
type Sec = [x: number, h: number, w: number, y?: number, z?: number];
const quad = (out: Tri[], a: V3, b: V3, c: V3, d: V3, s: number) => { out.push({ p: [a, b, c], s }, { p: [a, c, d], s }); };

/** A tapered body: cross sections along x. paint(side 0..1 around from the top, section) picks the slot. */
export function body(secs: Sec[], n = 8, paint: (a: number, i: number) => number = () => 0): Tri[] {
  const out: Tri[] = [], ring = (s: Sec): V3[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * Math.PI * 2; return [s[0], (s[3] ?? 0) + Math.cos(a) * s[1], (s[4] ?? 0) + Math.sin(a) * s[2]]; });
  for (let k = 0; k + 1 < secs.length; k++) { const A = ring(secs[k]), B = ring(secs[k + 1]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(out, A[i], B[i], B[j], A[j], paint(((i + 1) / n) % 1, k)); } }
  for (const [s, flip] of [[secs[0], 1], [secs[secs.length - 1], 0]] as const) { const R = ring(s), c: V3 = [s[0], s[3] ?? 0, s[4] ?? 0]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; out.push({ p: flip ? [c, R[i], R[j]] : [c, R[j], R[i]], s: paint(0.5, flip ? 0 : secs.length - 2) }); } }
  return out;
}
/** A thin plate from an outline. pts are [x, y, z]; it gets thickness t along the up or side axis, with a colored rim. */
export function plate(pts: V3[], t: number, s: number, rim = s, axis: 1 | 2 = 1, inset = 0, insetSlot = 1): Tri[] {
  const out: Tri[] = [], up = pts.map((p) => { const q = [...p] as V3; q[axis] += t / 2; return q; }), dn = pts.map((p) => { const q = [...p] as V3; q[axis] -= t / 2; return q; });
  const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length, a[2] + p[2] / pts.length] as V3, [0, 0, 0] as V3);
  const n = pts.length;
  for (let i = 1; i + 1 < n; i++) { out.push({ p: [up[0], up[i], up[i + 1]], s: inset ? rim : s }, { p: [dn[0], dn[i + 1], dn[i]], s: rim }); }
  if (inset) for (const [side, k] of [[up, 1], [dn, -1]] as const) { // a lighter panel laid just above the face
    const inn = side.map((p) => { const q = p.map((v, j) => c[j] + (v - c[j]) * (1 - inset)) as V3; q[axis] = c[axis] + (p[axis] - c[axis]) * (1 - inset) + k * (t / 2 * inset + 0.006); return q; });
    for (let i = 1; i + 1 < n; i++) out.push({ p: [inn[0], inn[i], inn[i + 1]], s: insetSlot });
  }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(out, dn[i], dn[j], up[j], up[i], rim); }
  return out;
}
export const mirror = (t: Tri[]): Tri[] => [...t, ...t.map((x) => ({ s: x.s, p: [x.p[0], x.p[2], x.p[1]].map((v) => [v[0], v[1], -v[2]]) as Tri['p'] }))];
export const move = (t: Tri[], d: V3): Tri[] => t.map((x) => ({ s: x.s, p: x.p.map((v) => [v[0] + d[0], v[1] + d[1], v[2] + d[2]]) as Tri['p'] }));
export const spin = (t: Tri[], a: number, axis: 0 | 1 | 2 = 0): Tri[] => { const c = Math.cos(a), s = Math.sin(a), i = (axis + 1) % 3, j = (axis + 2) % 3; return t.map((x) => ({ s: x.s, p: x.p.map((v) => { const q = [...v] as V3; q[i] = v[i] * c - v[j] * s; q[j] = v[i] * s + v[j] * c; return q; }) as Tri['p'] })); };
export const size = (t: Tri[], k: V3): Tri[] => t.map((x) => ({ s: x.s, p: x.p.map((v) => [v[0] * k[0], v[1] * k[1], v[2] * k[2]]) as Tri['p'] }));
/** A flat hoop facing along x. */
export function hoop(r: number, w: number, t: number, n: number, slot: (i: number) => number): Tri[] {
  const out: Tri[] = [];
  for (let i = 0; i < n; i++) {
    const pt = (k: number, rr: number, x: number): V3 => [x, Math.cos((k / n) * Math.PI * 2) * rr, Math.sin((k / n) * Math.PI * 2) * rr], s = slot(i), j = i + 1, a = r, b = r - t, h = w / 2;
    quad(out, pt(i, a, -h), pt(i, a, h), pt(j, a, h), pt(j, a, -h), s); quad(out, pt(i, b, h), pt(i, b, -h), pt(j, b, -h), pt(j, b, h), s);
    quad(out, pt(i, a, h), pt(i, b, h), pt(j, b, h), pt(j, a, h), s); quad(out, pt(i, b, -h), pt(i, a, -h), pt(j, a, -h), pt(j, b, -h), s);
  }
  return out;
}
const engine = (x: number, y: number, z: number, len: number, r: number, slot = 3): Tri[] => body([[x - len, r * 0.8, r * 0.8, y, z], [x - len * 0.94, r * 1.05, r * 1.05, y, z], [x - len * 0.5, r, r, y, z], [x, r * 0.55, r * 0.55, y, z]], 8, (_, i) => (i === 0 ? 4 : slot));

export type Ship = { id: string; name: string; rarity: 'common' | 'rare' | 'epic' | 'cosmic'; say: string; tris: () => Tri[]; hoop?: () => Tri[]; jets: V3[]; idle?: 'flap' | 'pulse' | 'wobble' | 'tick' };
export const SHIPS: Ship[] = [
  {
    id: 'swift', name: 'Swiftwing', rarity: 'common', say: 'Swept wings and twin engines.', jets: [[-0.86, 0, 0.17], [-0.86, 0, -0.17]],
    tris: () => [
      ...body([[-0.62, 0.1, 0.12], [-0.3, 0.16, 0.19], [0.2, 0.15, 0.16], [0.62, 0.09, 0.1, -0.01], [1.12, 0.012, 0.016, -0.03]], 8, (a, i) => (a > 0.3 && a < 0.7 ? 5 : i >= 2 && (a < 0.13 || a > 0.87) ? 2 : i >= 3 ? 1 : 0)),
      ...body([[0.0, 0.02, 0.03, 0.13], [0.16, 0.08, 0.07, 0.13], [0.42, 0.07, 0.06, 0.1], [0.66, 0.012, 0.02, 0.07]], 6, () => 4),
      ...mirror([
        ...plate([[0.44, 0, 0.12], [0.16, 0, 0.5], [-0.2, -0.03, 1.0], [-0.5, -0.03, 1.04], [-0.52, 0, 0.5], [-0.5, 0, 0.14]], 0.045, 0, 0, 1, 0.3, 1),
        ...body([[-0.66, 0.035, 0.035, -0.03, 1.02], [-0.5, 0.05, 0.05, -0.03, 1.02], [0.02, 0.04, 0.04, -0.03, 1.02], [0.12, 0.022, 0.022, -0.03, 1.02], [0.24, 0.018, 0.018, -0.03, 1.02]], 6, (_, i) => (i >= 3 ? 2 : 3)),
        ...engine(-0.02, 0.02, 0.17, 0.84, 0.105),
        ...plate([[-0.3, 0.1, 0.2], [-0.62, 0.46, 0.32], [-0.8, 0.46, 0.32], [-0.68, 0.1, 0.2]], 0.035, 0, 0, 2, 0.35, 2),
      ]),
    ],
  },
  {
    id: 'manta', name: 'Manta', rarity: 'rare', say: 'A calm ray with slow wide wings.', jets: [[-0.72, 0, 0.13], [-0.72, 0, -0.13]], idle: 'flap',
    tris: () => [
      ...body([[-0.6, 0.05, 0.1], [-0.2, 0.13, 0.26], [0.3, 0.13, 0.26], [0.62, 0.05, 0.17]], 8, (a) => (a > 0.3 && a < 0.7 ? 3 : 0)),
      ...mirror([
        ...plate([[0.64, 0, 0.06], [0.66, 0, 0.2], [0.42, 0.02, 0.5], [0.12, 0.05, 0.86], [-0.3, 0.1, 1.12], [-0.2, 0.05, 0.78], [-0.36, 0, 0.42], [-0.5, 0, 0.08]], 0.07, 0, 1, 1, 0.1, 0),
        ...plate([[0.62, 0.01, 0.13], [0.94, 0.03, 0.17], [0.95, 0.03, 0.21], [0.6, 0.01, 0.23]], 0.05, 1, 1),
        ...body([[0.44, 0.02, 0.02, 0.1, 0.17], [0.5, 0.05, 0.05, 0.1, 0.17], [0.57, 0.02, 0.02, 0.08, 0.17]], 6, () => 4),
        ...engine(-0.36, 0, 0.13, 0.34, 0.07),
      ]),
      ...body([[-1.34, 0.012, 0.012, 0.03], [-0.9, 0.024, 0.024, 0.01], [-0.5, 0.045, 0.05]], 6, () => 1),
      ...plate([[-1.2, 0.03, 0], [-1.42, 0.16, 0], [-1.5, 0.16, 0], [-1.38, 0.0, 0]], 0.03, 4, 4, 2),
    ],
  },
];
export const shipById = (id: string) => SHIPS.find((s) => s.id === id) ?? SHIPS[0];
