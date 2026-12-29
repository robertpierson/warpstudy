// How long each story scene of the demo video lasts, and what is heard when. tools/story3d.py draws them in Blender to these times.
import { rng } from '../rng.ts';
export type Cue = { t: number; k: string; p?: number };
/** Key taps, grouped like someone thinking: a burst, a pause, a burst. */
const taps = (from: number, to: number, seed: number) => { const r = rng(seed), out: number[] = []; for (let t = from; t < to;) { const n = 3; for (let i = 0; i < n && t < to; i++) { out.push(t); t += 0.27; } t += 0.3 + r() * 0.25; } return out; };
const typing = (times: number[]): Cue[] => times.flatMap((t, i) => [{ t, k: 'key' }, { t: t + 0.01, k: 'huss', p: i % 3 }]);
/** Taps that get faster and faster, until nobody could type that fast. */
const faster = (from: number, to: number) => { const out: number[] = []; for (let t = from, gap = 0.46; t < to; t += gap, gap = Math.max(0.085, gap * 0.93)) out.push(t); return out; };
const booms = (...ts: number[]): Cue[] => ts.map((t) => ({ t, k: 'boom' }));
/** Every boom also punches the camera in, in tools/story3d.py. */
export const SCENES: Record<string, { len: number; cues: Cue[] }> = {
  party: { len: 5.2, cues: [{ t: 0, k: 'party', p: 0.9 }, { t: 3.4, k: 'party', p: 0.35 }, ...typing([4.1, 4.4, 4.7])] },
  face: { len: 5.5, cues: [{ t: 0, k: 'party', p: 0.12 }, ...typing([0.2, 0.47, 0.74]), ...typing(taps(1.9, 5.3, 4)), ...booms(4.3)] },
  build: { len: 8.8, cues: [{ t: 0, k: 'party', p: 0.16 }, ...typing(faster(0.4, 8.6)), ...booms(5.4, 6.3, 7.3)] },
  dive: { len: 5, cues: [{ t: 0, k: 'party', p: 0.12 }, { t: 1.55, k: 'tap' }, { t: 1.6, k: 'gather' }, { t: 2.2, k: 'party', p: -1 }, { t: 3.2, k: 'whoosh' }] },
  phone: { len: 4.8, cues: [{ t: 0, k: 'whoosh' }, { t: 1.2, k: 'party', p: 0.95 }] },
  bored: { len: 3.4, cues: [{ t: 0, k: 'party', p: 0.95 }, { t: 1.5, k: 'huss', p: 0 }, { t: 1.75, k: 'huss', p: 1 }, { t: 1.95, k: 'huss', p: 2 }, { t: 2.1, k: 'huss', p: 0 }, { t: 2.22, k: 'huss', p: 1 }, ...booms(1.5, 2.45), { t: 2.5, k: 'right' }] },
  dj: { len: 4, cues: [{ t: 0, k: 'party', p: 1 }, { t: 1.9, k: 'scratch' }, { t: 1.9, k: 'party', p: -1 }, { t: 2.5, k: 'huss', p: 0 }, { t: 2.8, k: 'huss', p: 1 }, { t: 3.05, k: 'huss', p: 2 }, { t: 3.25, k: 'huss', p: 0 }, { t: 3.4, k: 'huss', p: 1 }, { t: 3.52, k: 'huss', p: 2 }, ...booms(2.0, 3.0)] },
  pizza: { len: 2.8, cues: [{ t: 0.4, k: 'huss', p: 1 }, { t: 0.7, k: 'huss', p: 2 }, { t: 0.95, k: 'huss', p: 0 }, { t: 1.15, k: 'huss', p: 1 }, ...booms(0.4), { t: 1.8, k: 'poke', p: 0 }] },
  crowd: { len: 6, cues: [...booms(0.4), { t: 1.0, k: 'huss', p: 0 }, { t: 1.3, k: 'huss', p: 1 }, ...typing(faster(1.5, 3.3)), { t: 3.4, k: 'whoosh' }, { t: 3.6, k: 'surge', p: 0.8 }, { t: 4.1, k: 'surge', p: 1 }, { t: 5.0, k: 'cheer' }] },
  door: { len: 6.6, cues: [{ t: 0, k: 'key' }, ...typing([0.1, 0.4, 0.7]), { t: 1.1, k: 'knock' }, ...booms(4.0), ...typing([5.0, 5.25, 5.45, 5.6, 5.72, 5.82, 5.92, 6.02, 6.12, 6.22, 6.32])] },
  end: { len: 7.5, cues: [{ t: 0, k: 'edge' }] },
};
