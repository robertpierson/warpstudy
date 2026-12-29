// Pictures and tiles for everything you can wear, shared by the hangar, the shop and the season page.
import { cached, coinPic, img, shipPic, stage } from '../app.ts';
import { layerUrl } from '../render/pixel.ts';
import { C } from '../render/palette.ts';
import { drawBadge } from '../render/badge.ts';
import { mendEq } from '../items.ts';
import { S, keep } from '../save.ts';
import { volumes } from '../audio.ts';
import { backIn, canWear, owns, price, visit, type Kind, type Piece } from '../shop.ts';
import { art, backdrop } from './glow.ts';
import { btn, fill, h } from './dom.ts';
import { T } from '../i18n.ts';
import { fx } from '../audio.ts';
import type { Rarity } from '../tuning.ts';

export const RARE: Record<Rarity, { name: string; c: number[] }> = { common: { name: 'Common', c: [C.silver, C.white] }, uncommon: { name: 'Uncommon', c: [C.sea, C.mint] }, rare: { name: 'Rare', c: [C.cyan, C.ice] }, epic: { name: 'Epic', c: [C.pink, C.rose] }, legendary: { name: 'Legendary', c: [C.gold, C.butter] }, cosmic: { name: 'Cosmic', c: [C.pink, C.cyan] } };
export const KIND_NAMES: Record<Kind, string> = { ship: 'Ships', trail: 'Trails' };
export const KIND_ONE: Record<Kind, string> = { ship: 'Ship', trail: 'Trail' };
const wearing = (p: Piece) => mendEq({ ...S.eq, [p.kind]: p.item.id });
const piecePic = (p: Piece) => shipPic(wearing(p), 66, 44, false, p.kind === 'trail');
export const badgePic = (level: number) => cached('lv' + level, () => layerUrl(drawBadge(level)));
export const badge = (level: number, w = 60) => h('span', { class: 'lvl', style: `width:${w}px;height:${w * 0.8}px;font-size:${w * 0.27}px` }, img(badgePic(level), 'pix', w, w * 0.8), h('b', { class: 'num' }, String(level)));
// Pictures are made a few at a time, so opening a page of 144 things never freezes the game.
let queue: (() => void)[] = [], busy = false;
const work = () => { const end = performance.now() + 7; while (queue.length && performance.now() < end) queue.shift()!(); if (queue.length) requestAnimationFrame(work); else busy = false; };
export const forget = () => { queue = []; };
export function soonPic(make: () => string, w: number, hh: number): HTMLElement { const el = img('data:,', 'pix', w, hh); el.style.visibility = 'hidden'; queue.push(() => { el.src = make(); el.style.visibility = ''; }); if (!busy) { busy = true; requestAnimationFrame(work); } return el; }
export const coins = (n: number | string, sign = '') => h('span', { class: 'coins num' }, img(coinPic(), '', 26, 26), `${sign}${n}`);
export const rarityTag = (r: Rarity) => h('span', { class: `rar ${r}` }, T(RARE[r].name));
/** The same picture, larger, for the shop window. A trail is shown behind the player's own ship. */
export const bigPic = (p: Piece) => shipPic(wearing(p), 132, 88, false, p.kind === 'trail');
/** Full picture, rarity in the corner, name and price on a colored strip. shade: only its shadow, for things you don't have yet. */
export function tile(p: Piece, on: () => void, o: { sel?: boolean; big?: boolean; shop?: boolean; shade?: boolean } = {}) {
  const r = p.item.rarity, mine = owns(p.key), worn = S.eq[p.kind] === p.item.id && canWear(p.key), k = o.big ? 6 : o.shop ? 2.5 : 1.5, away = o.shop ? 0 : backIn(p);
  const state = worn ? h('span', null, T('Wearing')) : mine ? h('span', null, T('Yours')) : visit.all && !o.shop ? h('span', null, T('Try it')) : away ? h('span', { class: 'away' }, away < 0 ? T('Daily gift') : away === 1 ? T('Tomorrow') : T('In {n} days', { n: away })) : coins(price(p));
  const b = btn([h('span', { class: 'art' }, backdrop(r), soonPic(() => (o.big ? bigPic(p) : piecePic(p)), 66 * k, 44 * k)), h('span', { class: 'strip' }, h('b', null, T(p.item.name)), state), rarityTag(r)], on, `tile ${r}${mine ? ' mine' : ''}${o.big ? ' big' : ''}${o.shade ? ' shade' : ''}`, { 'data-key': p.key });
  if (o.sel !== undefined) b.setAttribute('aria-pressed', String(o.sel)); return b;
}
/** Coins hop out of one thing and land in another. Only for show: the count is already saved. */
export function flyCoins(from: Element | null, to: Element | null, n = 10) {
  if (stage.calm || !from || !to) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(); if (!a.width || !b.width) return;
  const x0 = a.x + a.width / 2, y0 = a.y + a.height / 2, x1 = b.x + 11, y1 = b.y + b.height / 2;
  for (let i = 0; i < n; i++) { const c = img(coinPic(), 'flycoin', 44, 44); c.style.left = `${x0 - 22}px`; c.style.top = `${y0 - 22}px`; document.body.append(c); const dx = Math.sin(i * 2.4) * 60, dy = -30 - ((i * 37) % 50);
    const go = c.animate([{ transform: 'translate(0,0) scale(.4)' }, { transform: `translate(${dx}px,${dy}px) scale(1.2)`, offset: 0.35, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.8)` }], { duration: 620 + i * 22, delay: i * 26, fill: 'both', easing: 'ease-out' }); go.onfinish = () => { c.remove(); if (i % 3 === 0) fx('coin'); }; }
}
/** An icon with its word. Phones show only the icon, and the button's own label says the rest. */
export const tool = (pic: string, t: string): Node[] => [img(pic, 'pix', 22, 22), h('span', { class: 'tl' }, t)];
/** The speaker: press it and the two volumes slide out. */
export function soundButton() {
  const pic = img(art('sound'), '', 34, 34), mute = btn('', () => { S.set.mute = !S.set.mute; save(); }, 'small'), save = () => { volumes(); keep(); face(); }, face = () => { pic.src = art(S.set.mute ? 'mute' : 'sound'); mute.textContent = S.set.mute ? T('Sound on') : T('Mute'); };
  const slide = (label: string, k: 'music' | 'fx') => h('label', null, label, h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(S.set[k]), oninput: (e: Event) => { S.set[k] = Number((e.target as HTMLInputElement).value); S.set.mute = false; save(); }, onchange: () => fx('coin') }));
  const el = h('details', { class: 'vol' }, h('summary', { class: 'btn small ghost', 'aria-label': T('Sound') }, pic), h('div', { class: 'volbox' }, slide(T('Music'), 'music'), slide(T('Effects'), 'fx'), mute)); face();
  const away = (e: Event) => { if (!el.isConnected) removeEventListener('pointerdown', away); else if (!el.contains(e.target as Node)) el.open = false; }; addEventListener('pointerdown', away); el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.open) { e.stopPropagation(); el.open = false; el.querySelector('summary')!.focus(); } }); return el;
}
