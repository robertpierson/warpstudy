// Pictures and tiles for everything you can wear, shared by the hangar, the shop and the season page.
import { bannerPic, cached, coinPic, img, shipPic, stage, toolPic } from '../app.ts';
import { Layer } from '../render/layer.ts';
import { layerUrl } from '../render/pixel.ts';
import { C } from '../render/palette.ts';
import { drawBadge } from '../render/badge.ts';
import { trailById } from '../render/trails.ts';
import { drawBeam } from '../scene/show.ts';
import { launchById, victoryById } from '../scene/moves.ts';
import { S, keep } from '../save.ts';
import { volumes } from '../audio.ts';
import { ONLY, backIn, canWear, owns, price, visit, type Kind, type Piece } from '../shop.ts';
import { backdrop } from './glow.ts';
import { btn, fill, h } from './dom.ts';
import { T } from '../i18n.ts';
import { fx } from '../audio.ts';
import type { Rarity } from '../tuning.ts';

export const RARE: Record<Rarity, { name: string; c: number[] }> = { common: { name: 'Common', c: [C.silver, C.white] }, uncommon: { name: 'Uncommon', c: [C.sea, C.mint] }, rare: { name: 'Rare', c: [C.cyan, C.ice] }, epic: { name: 'Epic', c: [C.pink, C.rose] }, legendary: { name: 'Legendary', c: [C.gold, C.butter] }, cosmic: { name: 'Cosmic', c: [C.pink, C.cyan] } };
export const KIND_NAMES: Record<Kind, string> = { ship: 'Ships', skin: 'Skins', trail: 'Trails', beam: 'Beams', launch: 'Launches', victory: 'Victory moves', banner: 'Banners' };
export const KIND_ONE: Record<Kind, string> = { ship: 'Ship', skin: 'Skin', trail: 'Trail', beam: 'Beam', launch: 'Launch', victory: 'Victory move', banner: 'Banner' };
const path = (f: (f: number) => { x?: number; y?: number; roll?: number; pitch?: number; size?: number }, up: boolean) => {
  const l = new Layer(66, 44); let was: [number, number] | null = null;
  for (let i = 0; i <= 40; i++) { const g = i / 40, m = f(g), p: [number, number] = [33 + (m.x ?? 0) * 34, (up ? 38 - g * 30 : 27) + (m.y ?? 0) * 34]; if (was && i % 2) l.line(was[0], was[1], p[0], p[1], C.violet); was = p; }
  for (const g of up ? [0, 0.28, 0.5, 0.72, 1] : [0.2, 0.4, 0.6, 0.8, 1]) { const m = f(g), a = (up ? Math.PI / 2 : 0) + (m.pitch ?? 0), X = 33 + (m.x ?? 0) * 34, Y = (up ? 38 - g * 30 : 27) + (m.y ?? 0) * 34, z = 5 * (m.size ?? 1), w = Math.max(0.3, Math.abs(Math.cos(m.roll ?? 0))), at = (b: number, r: number): [number, number] => [X + Math.cos(a + b) * z * r, Y - Math.sin(a + b) * z * r]; l.poly([at(0, 1.3), at(2.5, w), at(Math.PI, 0.4), at(-2.5, w)], g === 1 ? C.white : g > 0.6 ? C.cyan : C.lilac); }
  return layerUrl(l);
};
export function piecePic(p: Piece): string {
  const { kind, item } = p, eq = S.eq;
  if (kind === 'ship') return shipPic({ ...eq, ship: item.id }, 66, 44);
  if (kind === 'skin') return shipPic({ ...eq, skin: item.id }, 66, 44);
  if (kind === 'trail') return shipPic({ ...eq, trail: item.id }, 66, 44, false, true);
  if (kind === 'banner') return bannerPic(item.id);
  return cached(`p${p.key}`, () => {
    if (kind === 'launch') return path(launchById(item.id).f, true); if (kind === 'victory') return path(victoryById(item.id).f, false);
    const l = new Layer(66, 44); drawBeam(l, item.id, 3, 22, 60, 4, 2.1, [C.ice, C.cyan]); return layerUrl(l);
  });
}
export const badgePic = (level: number) => cached('lv' + level, () => layerUrl(drawBadge(level)));
export const badge = (level: number, w = 60) => h('span', { class: 'lvl', style: `width:${w}px;height:${w * 0.8}px;font-size:${w * 0.27}px` }, img(badgePic(level), 'pix', w, w * 0.8), h('b', { class: 'num' }, String(level)));
// Pictures are made a few at a time, so opening a page of 144 things never freezes the game.
let queue: (() => void)[] = [], busy = false;
const work = () => { const end = performance.now() + 7; while (queue.length && performance.now() < end) queue.shift()!(); if (queue.length) requestAnimationFrame(work); else busy = false; };
export const forget = () => { queue = []; };
export function soonPic(make: () => string, w: number, hh: number): HTMLElement { const el = img('data:,', 'pix', w, hh); el.style.visibility = 'hidden'; queue.push(() => { el.src = make(); el.style.visibility = ''; }); if (!busy) { busy = true; requestAnimationFrame(work); } return el; }
export const coins = (n: number | string, sign = '') => h('span', { class: 'coins num' }, img(coinPic(), 'pix', 22, 22), `${sign}${n}`);
export const rarityTag = (r: Rarity) => h('span', { class: `rar ${r}` }, T(RARE[r].name));
/** The same picture, larger, for the shop window. A trail is shown behind the player's own ship. */
export const bigPic = (p: Piece): string => { const { kind, item } = p; return kind === 'ship' || kind === 'skin' ? shipPic({ ...S.eq, [kind]: item.id }, 132, 88) : kind === 'trail' ? shipPic({ ...S.eq, trail: item.id }, 132, 88, false, true) : piecePic(p); };
/** Full picture, rarity in the corner, name and price on a colored strip. w is how wide the picture is drawn. */
export function tile(p: Piece, on: () => void, o: { sel?: boolean; big?: boolean; shop?: boolean } = {}) {
  const r = p.item.rarity, mine = owns(p.key), worn = S.eq[p.kind] === p.item.id && canWear(p.key), wide = p.kind === 'banner', k = o.big ? 3 : 1.5, away = o.shop ? 0 : backIn(p);
  const state = worn ? h('span', null, T('Wearing')) : mine ? h('span', null, T('Yours')) : visit.all && !o.shop ? h('span', null, T('Try it')) : away ? h('span', { class: 'away' }, away < 0 ? (ONLY[p.key] === 'gift' ? T('Daily gift') : T('Season trail')) : away === 1 ? T('Tomorrow') : T('In {n} days', { n: away })) : coins(price(p));
  const pic = o.shop ? soonPic(() => (o.big ? bigPic(p) : piecePic(p)), wide ? (o.big ? 270 : 135) : o.big ? 396 : 165, wide ? (o.big ? 150 : 75) : o.big ? 264 : 110) : soonPic(() => piecePic(p), wide ? 54 * k : 66 * k, wide ? 30 * k : 44 * k);
  const b = btn([h('span', { class: 'art' }, o.big ? backdrop(r, 192, 144) : backdrop(r), pic), h('span', { class: 'strip' }, h('b', null, T(p.item.name)), state), rarityTag(r)], on, `tile ${r}${mine ? ' mine' : ''}${o.big ? ' big' : ''}`, { 'data-key': p.key });
  if (o.sel !== undefined) b.setAttribute('aria-pressed', String(o.sel)); return b;
}
/** Coins hop out of one thing and land in another. Only for show: the count is already saved. */
export function flyCoins(from: Element | null, to: Element | null, n = 10) {
  if (stage.calm || !from || !to) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(); if (!a.width || !b.width) return;
  const x0 = a.x + a.width / 2, y0 = a.y + a.height / 2, x1 = b.x + 11, y1 = b.y + b.height / 2;
  for (let i = 0; i < n; i++) { const c = img(coinPic(), 'pix flycoin', 22, 22); c.style.left = `${x0 - 11}px`; c.style.top = `${y0 - 11}px`; document.body.append(c); const dx = Math.sin(i * 2.4) * 60, dy = -30 - ((i * 37) % 50);
    const go = c.animate([{ transform: 'translate(0,0) scale(.4)' }, { transform: `translate(${dx}px,${dy}px) scale(1.2)`, offset: 0.35, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.8)` }], { duration: 620 + i * 22, delay: i * 26, fill: 'both', easing: 'ease-out' }); go.onfinish = () => { c.remove(); if (i % 3 === 0) fx('coin'); }; }
}
/** An icon with its word. Phones show only the icon, and the button's own label says the rest. */
export const tool = (pic: string, t: string): Node[] => [img(pic, 'pix', 22, 22), h('span', { class: 'tl' }, t)];
export function muteButton() {
  const face = () => { fill(b, tool(toolPic(S.set.mute ? 'off' : 'on'), S.set.mute ? T('Sound on') : T('Mute'))); b.setAttribute('aria-label', S.set.mute ? T('Sound on') : T('Mute')); }, b = btn('', () => { S.set.mute = !S.set.mute; volumes(); keep(); face(); }, 'small ghost'); face(); return b;
}
