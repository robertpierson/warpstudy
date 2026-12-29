// How the paper plane climbs, and what a ship does when it wins a moment. Every path starts and ends at rest.
import type { Rarity } from '../tuning.ts';
type Move = { x?: number; y?: number; roll?: number; pitch?: number; yaw?: number; size?: number };
export type Path = { id: string; name: string; rarity: Rarity; say: string; f: (f: number) => Move };
const PI = Math.PI, sin = Math.sin, cos = Math.cos, hill = (f: number) => sin(f * PI), ez = (f: number) => f * f * (3 - 2 * f), P = (id: string, name: string, rarity: Rarity, say: string, f: Path['f']): Path => ({ id, name, rarity, say, f });
/** x and y are in ship lengths. New ones go at the end: run codes store the position. */
export const LAUNCHES: Path[] = [
  P('straight', 'Straight up', 'common', 'No fuss.', () => ({})),
  P('leaf', 'Falling leaf', 'common', 'Side to side, but upward.', (f) => ({ x: sin(f * PI * 4) * 0.3 * hill(f), roll: -sin(f * PI * 4 + 0.6) * 0.6 * hill(f), pitch: cos(f * PI * 4) * 0.2 * hill(f) })),
  P('sling', 'Slingshot', 'uncommon', 'Down first. Then very up.', (f) => ({ y: f < 0.35 ? hill(f / 0.35 / 2) * 0.35 * (1 - f) : 0.23 * (1 - ez((f - 0.35) / 0.65)) - hill((f - 0.35) / 0.65) * 0.25, pitch: f < 0.35 ? -0.5 * hill(f / 0.35) : 0.3 * hill((f - 0.35) / 0.65) })),
  P('hops', 'Pogo', 'uncommon', 'Three bounces and away.', (f) => ({ y: -Math.abs(sin(f * PI * 3)) * 0.32 * (1 - f * 0.5) * hill(Math.min(1, f + 0.25)), pitch: sin(f * PI * 6) * 0.22 * hill(f) })),
  P('zigzag', 'Zigzag', 'uncommon', 'Sharp turns only.', (f) => { const u = f * 4, k = Math.floor(u), v = u - k, a = (k % 2 ? 1 - v : v) * 2 - (k < 2 ? 0 : 0); return { x: (a - 0.0) * 0.32 * (k < 2 ? 1 : -1), pitch: (k % 2 ? 0.45 : -0.45) * (k < 2 ? 1 : -1) * hill(v) }; }),
  P('corkscrew', 'Corkscrew', 'rare', 'Three rolls on the way up.', (f) => ({ roll: ez(f) * PI * 6, x: sin(f * PI * 6) * 0.16 * hill(f), y: cos(f * PI * 6) * 0.05 * hill(f) })),
  P('loop', 'Loop', 'rare', 'One big circle, nose first.', (f) => { const a = ez(f) * PI * 2; return { x: -sin(a) * 0.42, y: (cos(a) - 1) * 0.3 + hill(f) * 0.3, pitch: a }; }),
  P('swan', 'Swan', 'rare', 'A slow wide curve.', (f) => ({ x: -hill(f) * 0.5, roll: sin(f * PI * 2) * 0.7, pitch: -sin(f * PI * 2) * 0.45 })),
  P('stall', 'Second thoughts', 'epic', 'Stops. Thinks. Goes.', (f) => (f < 0.55 ? { y: hill(f / 0.55) * 0.12, pitch: sin(f * 60) * 0.06 * hill(f / 0.55), roll: sin(f * 47) * 0.12 * hill(f / 0.55) } : { roll: ez((f - 0.55) / 0.45) * PI * 2, y: -hill((f - 0.55) / 0.45) * 0.4 })),
  P('waltz', 'Waltz', 'epic', 'One, two, three.', (f) => ({ x: sin(f * PI * 6) * 0.28 * hill(f), y: -Math.abs(sin(f * PI * 6)) * 0.12 * hill(f), yaw: ez(f) * PI * 2, roll: sin(f * PI * 6) * 0.3 * hill(f) })),
  P('moonwalk', 'Backslide', 'legendary', 'Leaves in the wrong direction on purpose.', (f) => ({ x: f < 0.6 ? -ez(f / 0.6) * 0.55 : -0.55 * (1 - ez((f - 0.6) / 0.4)), y: f < 0.6 ? -Math.abs(sin(f * 26)) * 0.04 : -hill((f - 0.6) / 0.4) * 0.2, pitch: f > 0.6 ? -hill((f - 0.6) / 0.4) * 0.6 : 0.12 * hill(f / 0.6) })),
  P('knot', 'Figure eight', 'cosmic', 'Ties a knot in the sky.', (f) => { const a = ez(f) * PI * 2; return { x: sin(a) * 0.5, y: -sin(a * 2) * 0.22, pitch: -sin(a) * 0.9, roll: ez(f) * PI * 4 }; }),
];
/** After a big moment. x and y in ship lengths, under a second and a half. */
export const VICTORIES: Path[] = [
  P('roll', 'Barrel roll', 'common', 'The classic.', (f) => ({ roll: ez(f) * PI * 2 })),
  P('nod', 'Polite nod', 'common', 'Good race, everyone.', (f) => ({ pitch: -Math.abs(sin(f * PI * 2)) * 0.45 })),
  P('hop', 'Happy hop', 'uncommon', 'Two little jumps.', (f) => ({ y: -Math.abs(sin(f * PI * 2)) * 0.22, pitch: sin(f * PI * 4) * 0.12 })),
  P('shimmy', 'Shimmy', 'uncommon', 'Mostly shoulders.', (f) => ({ roll: sin(f * PI * 8) * 0.45 * hill(f), x: sin(f * PI * 8) * 0.03 })),
  P('loop', 'Loop the loop', 'rare', 'All the way around.', (f) => { const a = ez(f) * PI * 2; return { x: sin(a) * 0.3, y: (cos(a) - 1) * 0.24, pitch: a }; }),
  P('spin', 'Pirouette', 'rare', 'On tiptoe, if it had toes.', (f) => ({ yaw: ez(f) * PI * 4, y: -hill(f) * 0.12 })),
  P('puff', 'Big breath', 'uncommon', 'Puffs up with pride.', (f) => ({ size: 1 + hill(f) * 0.38 + sin(f * PI * 6) * 0.04 * hill(f) })),
  P('dash', 'There and back', 'rare', 'Forgot something.', (f) => ({ x: f < 0.4 ? ez(f / 0.4) * 0.7 : 0.7 * (1 - ez((f - 0.4) / 0.6)), yaw: f > 0.4 ? hill((f - 0.4) / 0.6) * PI * 0.9 : 0, roll: hill(f) * 0.4 })),
  P('stand', 'Tailstand', 'epic', 'Balances on one engine.', (f) => { const u = f < 0.25 ? ez(f / 0.25) : f > 0.8 ? 1 - ez((f - 0.8) / 0.2) : 1; return { pitch: u * 1.45 + sin(f * 38) * 0.06 * u, y: -u * 0.16 }; }),
  P('leaf', 'Feather', 'epic', 'Floats up, drifts down.', (f) => ({ y: -hill(f) * 0.32, x: sin(f * PI * 3) * 0.16 * hill(f), roll: sin(f * PI * 3) * 0.7 * hill(f), pitch: cos(f * PI * 3) * 0.2 * hill(f) })),
  P('tumble', 'On purpose', 'legendary', 'It meant to do that.', (f) => ({ pitch: -ez(f) * PI * 2, roll: ez(f) * PI * 2, y: hill(f) * 0.12 })),
  P('orbit', 'Tiny orbit', 'cosmic', 'Goes around nothing at all, twice.', (f) => { const a = ez(f) * PI * 4; return { x: sin(a) * 0.34, y: (1 - cos(a)) * -0.1, size: 1 + sin(a * 0.5) * 0.12 - (1 - cos(a)) * 0.1, yaw: a }; }),
  P('encore', 'Encore', 'legendary', 'Loop, bow, loop again.', (f) => { const a = ez(f) * PI * 4; return { x: sin(a) * 0.26, y: (cos(a) - 1) * 0.2, pitch: a, roll: hill(f) * hill(f) * PI * 0.5, size: 1 + hill(f) * 0.2 }; }),
];
export const launchById = (id: string) => LAUNCHES.find((x) => x.id === id) ?? LAUNCHES[0], victoryById = (id: string) => VICTORIES.find((x) => x.id === id) ?? VICTORIES[0];
