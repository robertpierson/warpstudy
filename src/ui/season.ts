import { cached, img, shipPic, show, stage } from '../app.ts';
import { Layer } from '../render/layer.ts';
import { layerUrl } from '../render/pixel.ts';
import { C } from '../render/palette.ts';
import { add, btn, fill, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep } from '../save.ts';
import { XP } from '../tuning.ts';
import { MISSIONS, MISSION_PAY, missionsToday, pilotLevel, seasonLevel, swapMission } from '../learn.ts';
import { fx } from '../audio.ts';
import { onFrame } from '../time.ts';
import { rng } from '../rng.ts';
import { GIFTS, SEASON, claimNext, giftWaiting, openGift, pieceOf, rewardsWaiting } from '../shop.ts';
import { badge, coins, flyCoins, piecePic, soonPic, forget } from './pieces.ts';
import { reveal } from './reveal.ts';
import { extra, menu } from './menu.ts';

const LOOKS: [number, number, number][] = [[C.teal, C.sea, C.mint], [C.brick, C.orange, C.butter], [C.indigo, C.violet, C.lilac], [C.crimson, C.pink, C.rose], [C.steel, C.silver, C.white], [C.navy, C.cyan, C.ice], [C.mauve, C.tan, C.cream], [C.purple, C.red, C.gold]];
/** Forty little worlds, each from its number. Dark until you reach it. */
const planet = (i: number, lit: boolean, big: boolean) => cached(`w${i}${lit}`, () => {
  const s = big ? 34 : 24, l = new Layer(s + 12, s), r = rng('world' + i), [a, b, c] = lit ? LOOKS[(i * 3 + (i >> 3)) % 8] : [C.dusk, C.dusk, C.slate], R = s / 2 - 2, x = s / 2 + 6, y = s / 2, ring = big || i % 5 === 2, kind = i % 4;
  if (ring) l.line(x - R - 5, y + 4, x + R + 5, y - 4, c); l.disc(x, y, R, a); l.disc(x - R * 0.18, y - R * 0.18, R * 0.78, b);
  for (let k = 0; k < 6; k++) { const px = x + (r() - 0.5) * R * 1.3, py = y + (r() - 0.5) * R * 1.3; if (kind === 0) l.disc(px, py, 1 + r() * 1.6, a); else if (kind === 1) l.rect(x - R * 0.6 + r() * 3, y - R * 0.6 + k * 2.6, R * (0.7 + r() * 0.5), 1, k % 2 ? c : a); else if (kind === 2) l.rect(px, py, 2 + r() * 3, 2, c); else l.px(px, py, c); }
  l.px(x - R * 0.5, y - R * 0.55, C.white); if (ring) { l.line(x - R - 5, y + 5, x - R * 0.2, y + 2, c); l.line(x + R * 0.2, y + 1, x + R + 5, y - 3, c); } return layerUrl(l);
});
const giftPic = (open: boolean, on: boolean) => cached(`g${open}${on}`, () => { const l = new Layer(18, 18), [a, b] = open ? [C.dusk, C.slate] : on ? [C.violet, C.gold] : [C.indigo, C.lilac]; l.rect(2, 7, 14, 10, a); l.rect(8, 7, 2, 10, b); l.rect(1, 5, 16, 3, open ? C.dusk : C.violet); l.rect(8, 5, 2, 3, b); if (!open) { l.poly([[9, 5], [3, 1], [4, 5]], b); l.poly([[9, 5], [15, 1], [14, 5]], b); } else { l.line(5, 11, 8, 14, C.mint); l.line(8, 14, 13, 8, C.mint); } return layerUrl(l); });
const STEP = 104;
export function season() {
  const lv = seasonLevel(), xp = S.xp - lv * XP.perSeason, from = Math.min(lv, S.season), road = h('div', { class: 'road', style: `width:${(XP.seasonLevels + 1) * STEP + 60}px` }), track = h('div', { class: 'roadwrap', tabindex: '0', role: 'region', 'aria-label': T('Season trail') }, road), head = h('div', { class: 'panel col' }), left = h('section', { class: 'panel col' }), right = h('section', { class: 'panel col' }), at = (i: number) => ({ x: 60 + i * STEP, y: 86 + Math.sin(i * 0.9) * 22 }), purse = h('span', { class: 'stat gold wallet' });
  const nodes = SEASON.gifts.map((g, k) => { const i = k + 1, p = at(i), big = i % 10 === 0, piece = g.key ? pieceOf(g.key)! : null, world = img(planet(i, i <= from, big), 'pix', big ? 92 : 72, big ? 68 : 48), got = h('span', { class: 'tick' });
    return h('div', { class: `node ${big ? 'big' : ''} ${i <= from ? 'lit' : ''}`, style: `left:${p.x}px;top:${p.y}px`, 'data-i': i }, world, h('b', { class: 'num' }, String(i)), h('div', { class: 'loot' }, piece ? soonPic(() => piecePic(piece), piece.kind === 'banner' ? 54 : 66, piece.kind === 'banner' ? 30 : 44) : coins(g.coins!), piece && h('small', null, T(piece.item.name)), got)); });
  const ship = img(shipPic(S.eq, 66, 40, false, true), 'pix roadship', 99, 60), dots = Array.from({ length: (XP.seasonLevels) * 5 }, (_, j) => { const f = j / 5, p = at(f); return h('i', { style: `left:${p.x}px;top:${p.y}px`, 'data-f': String(f) }); }); add(road, [dots, nodes, ship]);
  const put = (f: number) => { const p = at(f); ship.style.left = `${p.x}px`; ship.style.top = `${p.y}px`; for (const d of dots) d.classList.toggle('on', Number(d.dataset.f) <= f); };
  const ticks = () => nodes.forEach((n, k) => { const got = k < S.claimed; n.classList.toggle('got', got); n.classList.toggle('ready', !got && k < seasonLevel()); n.querySelector('.tick')!.textContent = got ? T('Collected') : ''; });
  const top = () => {
    fill(purse, coins(S.coins)); const n = rewardsWaiting(); ticks();
    fill(head, h('div', { class: 'row', style: 'gap:1rem' }, badge(pilotLevel(), 84), h('div', { class: 'grow col', style: 'gap:.35rem;min-width:10rem' }, h('h2', null, T('Pilot level {n}', { n: pilotLevel() })), h('div', { class: 'meter', role: 'img', 'aria-label': T('{a} of {b} XP', { a: S.xp % XP.perPilot, b: XP.perPilot }) }, h('i', { style: `width:${Math.max(3, ((S.xp % XP.perPilot) / XP.perPilot) * 100)}%` })), h('span', { class: 'small dim' }, lv >= XP.seasonLevels ? T('You flew the whole season.') : T('Season level {a} of {b}. {n} XP to the next planet.', { a: lv, b: XP.seasonLevels, n: XP.perSeason - xp }))),
      n > 0 && btn(n === 1 ? T('Collect 1 reward') : T('Collect {n} rewards', { n }), () => { const p = claimNext(); if (!p) return; const node = nodes[p.level - 1]; node.scrollIntoView({ block: 'nearest', inline: 'center' }); if (p.piece) reveal('gift', p, () => { top(); head.querySelector<HTMLElement>('.btn')?.focus(); }, T('Season level {n}', { n: p.level })); else { flyCoins(node, purse, 8); say(T('{n} coins', { n: p.coins })); top(); head.querySelector<HTMLElement>('.btn')?.focus(); } }, 'main big')), h('p', { class: 'small dim' }, T('XP comes from learning: a race, a new lesson, a fixed mistake, a question you brought back. Winning adds nothing. The season has no end date and rewards never leave.')));
  };
  const missions = () => { const m = missionsToday(); fill(left, h('h2', null, T('Today\'s missions')), m.list.map((id) => { const x = MISSIONS.find((y) => y.id === id)!, done = m.done.includes(id), got = Math.min(x.need, m.got[id] ?? 0); return h('div', { class: `mission ${done ? 'done' : ''}` }, h('div', { class: 'grow' }, h('b', null, T(x.text)), h('div', { class: 'pips', role: 'img', 'aria-label': T('{a} of {b}', { a: got, b: x.need }) }, Array.from({ length: x.need }, (_, i) => h('i', { class: i < got ? 'on' : '' })))), done ? h('span', { class: 'mint' }, T('Done')) : h('span', { class: 'dim small num' }, `+${MISSION_PAY.coins}`, ' ', T('coins'), `, +${MISSION_PAY.xp} XP`), !done && !m.swapped && btn(T('Swap'), () => { swapMission(id); fx('tap'); missions(); left.querySelector<HTMLElement>('h2')?.setAttribute('tabindex', '-1'); left.querySelector<HTMLElement>('h2')?.focus(); }, 'small ghost', { 'aria-label': T('Swap this mission: {m}', { m: T(x.text) }) })); }), h('p', { class: 'small dim' }, m.swapped ? T('You already swapped one today. Three new ones tomorrow.') : T('You can swap one a day. Three new ones tomorrow, and nothing is lost.'))); };
  const gift = () => { const can = giftWaiting(), n = S.gifts % GIFTS.length, day = can ? n : (n + GIFTS.length - 1) % GIFTS.length; fill(right, h('h2', null, T('Daily gift')), h('div', { class: 'gifts', role: 'img', 'aria-label': T('Gift {a} of {b}', { a: day + 1, b: GIFTS.length }) }, GIFTS.map((g, i) => h('span', { class: `${i === day && can ? 'now' : ''} ${g.key ? 'item' : ''}` }, img(giftPic(can ? i < n : i <= day, i === day && can), 'pix', 36, 36), h('small', { class: 'num' }, String(i + 1))))),
    can ? btn(T('Open today\'s gift'), () => { const p = openGift(); if (!p) return; reveal('gift', p, () => { if (p.coins) flyCoins(right, purse, 10); gift(); top(); right.querySelector('h2')?.setAttribute('tabindex', '-1'); right.querySelector<HTMLElement>('h2')?.focus(); }, T('Daily gift')); }, 'main') : h('p', { class: 'mint' }, T('Opened. The next one is here whenever you come back.')), h('p', { class: 'small dim' }, T('It counts the days you came. Miss a day, or a month, and you lose nothing.'))); };
  top(); missions(); gift(); put(from);
  let stop = () => {}; show('season', h('main', { class: 'page season' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost'), h('h1', null, `${T('Season 1')}: ${T(SEASON.name)}`), purse), head, h('div', { class: 'panel roadpanel' }, track), h('div', { class: 'two' }, left, right)), { scene: 'dock', tune: 'dock', title: T('Season'), leave: () => { stop(); forget(); } });
  const look = (f: number) => { track.scrollLeft = at(f).x - track.clientWidth * 0.4; }; look(from);
  const light = (i: number) => { const n = nodes[i - 1]; if (!n || n.classList.contains('lit')) return; n.classList.add('lit', 'burst'); n.querySelector('img')!.src = planet(i, true, i % 10 === 0); fx('coin'); };
  // New planets since last time light up one by one as the ship flies past them.
  if (lv > from) { S.season = lv; keep(); if (stage.calm) { for (let i = from + 1; i <= lv; i++) light(i); put(lv); look(lv); } else { let t = 0; const len = Math.min(3, 0.7 + (lv - from) * 0.25); stop = onFrame((_, dt) => { t += dt; const f = from + (lv - from) * Math.min(1, Math.max(0, t - 0.4) / len); put(f); look(f); for (let i = from + 1; i <= f + 0.02; i++) light(i); if (t > len + 0.45) stop(); }); } }
}
export function plugSeason() { extra.season = season; extra.badge = () => (giftWaiting() ? h('span', { class: 'pill' }, T('Gift')) : rewardsWaiting() ? h('span', { class: 'pill' }, T('Reward')) : null); }
