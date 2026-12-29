// Opening a crate or a gift: it shakes, light gets out, and the prize jumps up. The better it is, the longer it makes you wait.
import { img, stage } from '../app.ts';
import { btn, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { after } from '../time.ts';
import { fx } from '../audio.ts';
import { KIND_ONE, RARE, bigPic, coins, rarityTag } from './pieces.ts';
import { art, backdrop } from './glow.ts';
import type { Rarity } from '../tuning.ts';
import { wear, type Prize } from '../shop.ts';
const HOLD: Record<Rarity, number> = { common: 0.9, uncommon: 1, rare: 1.15, epic: 1.4, legendary: 1.8, cosmic: 2.5 };
export function reveal(kind: 'crate' | 'gift', prize: Prize, done: () => void, title: string) {
  const p = prize.piece, rare: Rarity = p?.item.rarity ?? 'legendary', name = kind === 'crate' ? 'chest' : 'gift', wait = stage.calm ? 0 : HOLD[rare];
  const box = img(art(name), 'box', 400, 400), loot = h('div', { class: 'loot' }), text = h('div', { class: 'col center told' }), skip = btn(T('Skip'), () => open(), 'ghost small');
  const sparks = Array.from({ length: 28 }, (_, i) => h('i', { style: `--a:${Math.round(i * 137.5)}deg;--d:${150 + ((i * 53) % 150)}px;--t:${(i % 5) * 0.04}s` })), room = h('div', { class: 'theater' }, backdrop(rare), box, h('div', { class: 'sparks', 'aria-hidden': 'true' }, sparks), loot);
  const dlg = h('dialog', { class: `reveal ${rare}`, 'aria-label': title, style: `--wait:${wait}s` }, h('h2', null, title), room, text);
  const stops = Array.from({ length: Math.floor(wait / 0.22) }, (_, i) => after((i + 1) * 0.22, () => fx('tap'))), close = () => { dlg.close(); dlg.remove(); done(); }; let shown = false;
  const open = () => {
    if (shown) return; shown = true; for (const s of stops) s(); fx(p && ['epic', 'legendary', 'cosmic'].includes(rare) ? 'level' : 'open'); if (!p) fx('coin'); box.src = art(name + '-open'); dlg.classList.add('open');
    loot.append(p ? img(bigPic(p), 'pix', 330, 220) : img(art('coins'), '', 330, 330)); const ok = btn(T('Nice'), close, 'main big'), n = T('{n} coins', { n: prize.coins });
    text.replaceChildren(h('h3', { class: 'won' }, p ? T(p.item.name) : `+${n}`), p ? h('div', { class: 'row' }, rarityTag(rare), h('span', { class: 'tag' }, T(KIND_ONE[p.kind]))) : '', prize.repeat ? h('p', { class: 'row' }, T('You already have this one.'), coins(prize.coins, '+')) : '', h('div', { class: 'row' }, ok, p && !prize.repeat ? btn(T('Wear it now'), () => { wear(p); fx('tap'); close(); }, 'big') : null));
    ok.focus(); say(p ? `${T(p.item.name)}. ${T(RARE[rare].name)}. ${prize.repeat ? T('You already have this one.') : ''}` : n);
  };
  text.append(skip); stops.push(after(wait, open)); new Image().src = art(name + '-open'); new Image().src = art('coins');
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); if (shown) close(); else open(); }); room.addEventListener('click', open); document.body.append(dlg); dlg.showModal(); if (wait) skip.focus(); else open();
}
