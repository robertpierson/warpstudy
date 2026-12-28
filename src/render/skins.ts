import { C } from './palette.ts';
import type { Rarity } from '../tuning.ts';
/** cols: hull, second, stripe, metal, glow, cockpit (palette numbers). pat: 0 plain, or a pattern from the ship shader. */
export type Skin = { id: string; name: string; rarity: Rarity; cols: [number, number, number, number, number, number]; pat?: number; a?: number; b?: number; k?: number };
const s = (id: string, name: string, rarity: Rarity, cols: Skin['cols'], pat = 0, a = 17, b = 17, k = 1): Skin => ({ id, name, rarity, cols, pat, a, b, k });
export const SKINS: Skin[] = [
  s('ember', 'Ember', 'common', [C.red, C.cream, C.white, C.steel, C.cyan, C.plum]),
  s('lagoon', 'Lagoon', 'common', [C.sea, C.pink, C.butter, C.slate, C.gold, C.teal], 5, C.teal, C.cyan, 0.9),
];
export const skinById = (id: string) => SKINS.find((k) => k.id === id) ?? SKINS[0];
