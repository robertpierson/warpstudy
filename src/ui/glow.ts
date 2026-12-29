// What stands behind things in the shop: slow rays in the rarity's color, or a turning galaxy for Cosmic. All of it is in the stylesheet.
import { h } from './dom.ts';
import type { Rarity } from '../tuning.ts';
export const backdrop = (r: Rarity) => h('span', { class: `back rays ${r}`, 'aria-hidden': 'true' });
/** The pictures rendered by tools/props3d.py. */
export const art = (name: string) => `./art/${name}.webp`;
