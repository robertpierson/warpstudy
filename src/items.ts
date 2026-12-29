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
/** Every ship has its own colors. */
const LOOK: Record<string, string> = { swift: 'ember', needle: 'arctic', pencil: 'taxi', twin: 'melon', saucer: 'mintchip', duck: 'bee', manta: 'lagoon', halo: 'graph', koi: 'koi', snail: 'bubble', ace: 'racer', jelly: 'reef', beetle: 'copper', moth: 'grape', blackout: 'neon', shard: 'void', moon: 'chrome', shark: 'frost', rex: 'slime', dragon: 'dawn', horizon: 'cosmos', whale: 'galaxy', phoenix: 'lava' };
/** Unknown items become the starter one, so an old link never breaks. Only the ship and the trail are a choice. */
export const mendEq = (e: unknown): Equip => { const o = (e && typeof e === 'object' ? e : {}) as Record<string, unknown>, own = (k: keyof Equip) => ITEMS[k].find((i) => i.id === o[k])?.id ?? ITEMS[k][0].id, ship = own('ship'); return { ship, skin: LOOK[ship], trail: own('trail'), beam: 'classic', launch: 'straight', victory: 'roll', banner: 'plain' }; };
