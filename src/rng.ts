export type Rng = () => number;
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number | string): Rng {
  let a = typeof seed === 'string' ? hash(seed) : seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle<A>(list: readonly A[], r: Rng): A[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** The order for a row of answers. The right one never sits in the same place three times running. `past` remembers where it was. */
export function deal(n: number, right: number, r: Rng, past: number[]): number[] {
  const p = shuffle([...Array(n).keys()], r), at = p.indexOf(right), same = n > 1 && past.length > 1 && past.at(-1) === at && past.at(-2) === at;
  if (same) { const to = (at + 1 + Math.floor(r() * (n - 1))) % n; [p[at], p[to]] = [p[to], p[at]]; }
  if (n) past.push(p.indexOf(right)); return p;
}
export const pick = <A>(list: readonly A[], r: Rng): A => list[Math.floor(r() * list.length)];
export const randomSeed = () => crypto.getRandomValues(new Uint32Array(1))[0] >>> 1;
