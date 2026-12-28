// Everything a player can wear, in one place. Lists only ever grow at the end, because run codes store the position.
import { SHIPS } from './render/ships.ts';
import { SKINS } from './render/skins.ts';
import { TRAILS } from './render/trails.ts';
import { BEAMS } from './scene/show.ts';
import { LAUNCHES, VICTORIES } from './scene/moves.ts';
import { BANNERS } from './render/banners.ts';
import type { Equip } from './save.ts';
import type { Rarity } from './tuning.ts';
export type Item = { id: string; name: string; rarity: Rarity; say?: string };
export const KINDS = ['ship', 'skin', 'trail', 'beam', 'launch', 'victory', 'banner'] as const;
export const ITEMS: Record<keyof Equip, Item[]> = { ship: SHIPS, skin: SKINS, trail: TRAILS, beam: BEAMS, launch: LAUNCHES, victory: VICTORIES, banner: BANNERS };
/** Unknown items become the starter one, so an old link never breaks. */
export const mendEq = (e: unknown): Equip => { const o = (e && typeof e === 'object' ? e : {}) as Record<string, unknown>; return Object.fromEntries(KINDS.map((k) => [k, ITEMS[k].find((i) => i.id === o[k])?.id ?? ITEMS[k][0].id])) as Equip; };
