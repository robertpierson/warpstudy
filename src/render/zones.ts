import { C } from './palette.ts';
/** kind of body: 0 none, 1 earth, 2 moon, 3 jupiter, 4 saturn, 5 pluto, 6 star, 7 galaxy, 8 mars. back: 0 nebula, 1 galaxy arm, 2 faint web, 3 plain, 4 the edge. */
export type ZoneArt = { kind: number; r: number; x?: number; y?: number; sky: [number, number, number, number]; ramp: number[]; back?: number };
const std: ZoneArt['sky'] = [C.night, C.night, C.deep, C.indigo];
export const ZONE_ART: ZoneArt[] = [
  { kind: 1, r: 1.0, sky: [C.night, C.night, C.deep, C.navy], ramp: [1, 8, 9, 10, 11, 12] },
  { kind: 2, r: 0.8, sky: [C.ink, C.night, C.deep, C.dusk], ramp: [C.dusk, C.slate, C.steel, C.silver, C.pale, C.white] },
  { kind: 8, r: 0.85, sky: [C.ink, C.night, C.plum, C.mauve], ramp: [C.plum, C.crimson, C.brick, C.red, C.orange, C.butter] },
  { kind: 3, r: 1.35, sky: std, ramp: [C.plum, C.crimson, C.mauve, C.orange, C.tan, C.cream] },
  { kind: 4, r: 0.95, sky: std, ramp: [C.plum, C.crimson, C.red, C.orange, C.gold, C.butter] },
  { kind: 5, r: 0.55, sky: [C.ink, C.night, C.navy, C.teal], ramp: [C.dusk, C.mauve, C.steel, C.tan, C.pale, C.white] },
  { kind: 6, r: 0.95, sky: [C.night, C.deep, C.plum, C.purple], ramp: [C.red, C.orange, C.gold, C.cream, C.none, C.crimson, C.red, C.gold] },
  { kind: 0, r: 1, back: 1, sky: [C.ink, C.deep, C.indigo, C.violet], ramp: [0, 0, 0, 0, 0, 0] },
  { kind: 7, r: 1.25, x: -0.12, y: 0.12, sky: [C.ink, C.ink, C.night, C.deep], ramp: [C.deep, C.purple, C.pink, C.rose, C.butter, C.white] },
  { kind: 0, r: 1, back: 2, sky: [C.ink, C.ink, C.night, C.dusk], ramp: [0, 0, 0, 0, 0, 0] },
  { kind: 0, r: 1, back: 4, sky: [C.ink, C.night, C.deep, C.indigo], ramp: [0, 0, 0, 0, 0, 0] },
];
