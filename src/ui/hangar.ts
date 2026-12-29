// The hangar, where you change ships, and the shop, where coins go.
import { img, show, stage } from '../app.ts';
import { btn, fill, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { S, today } from '../save.ts';
import { MONEY } from '../tuning.ts';
import { pilotLevel } from '../learn.ts';
import { fx } from '../audio.ts';
import { mendEq } from '../items.ts';
import { PIECES, RARITIES, SHOWN, backIn, buy, byRarity, canWear, giftWaiting, inCrates, minutesLeft, openCrate, openGift, owns, pieceOf, price, todays, unlockVisit, visit, wear, type Kind, type Piece } from '../shop.ts';
import { KIND_NAMES, KIND_ONE, badge, bigPic, coins, flyCoins, forget, rarityTag, tile } from './pieces.ts';
import { art, backdrop } from './glow.ts';
import { reveal } from './reveal.ts';
import { extra, tabs } from './menu.ts';

let tab: Kind = 'ship';
const wallet = () => h('span', { class: 'stat gold wallet' }, coins(S.coins));
/** Things you don't have are only a shadow here, unless you came from the shop to try one on. */
export function hangar(open?: Piece) {
  let on: Piece = open ?? pieceOf(`${tab}:${S.eq[tab]}`)!; tab = on.kind;
  const bay = h('div', { class: 'bay' }), plate = h('div', { class: 'plate' }), grid = h('div', { class: 'tiles' }), bar = h('div', { class: 'buybar' }), purse = h('span');
  const shade = (p: Piece) => !canWear(p.key) && p.key !== open?.key;
  const paint = () => {
    const e = mendEq({ ...S.eq, [on.kind]: on.item.id }), dark = shade(on); stage.show(e, dark); fill(purse, wallet());
    fill(plate, badge(pilotLevel(), 56), h('div', null, h('b', null, S.name || T('You')), h('div', { class: 'small dim' }, T(pieceOf(`ship:${e.ship}`)!.item.name))));
    const short = price(on) - S.coins, away = owns(on.key) ? 0 : backIn(on), worn = S.eq[on.kind] === on.item.id;
    fill(bar, h('div', { class: 'grow' }, h('b', { style: 'font-size:1.15rem' }, T(on.item.name)), ' ', rarityTag(on.item.rarity), !dark && on.item.say && h('div', { class: 'small dim' }, T(on.item.say))),
      canWear(on.key) ? btn(worn ? T('Wearing it') : T('Wear it'), () => { wear(on); fx('right'); say(T('Wearing {n}.', { n: T(on.item.name) })); refresh(); }, worn ? '' : 'main', { 'aria-disabled': worn ? 'true' : undefined })
        : away < 0 ? h('span', { class: 'need' }, T('Only in the daily gifts.')) : away ? h('span', { class: 'need' }, away === 1 ? T('In the shop tomorrow.') : T('In the shop in {n} days. Crates can have it any day.', { n: away })) : short > 0 ? h('span', { class: 'need' }, T('You need {n} more coins.', { n: short })) : btn([T('Buy'), coins(price(on))], () => { if (buy(on) === 'ok') { wear(on); fx('level'); stage.spark(stage.view.x + stage.view.w * 0.5, stage.view.y + stage.view.h * 0.5, 90, [22, 23, 17, 12], 110, 40, 1.1, 2); say(T('It\'s yours: {n}.', { n: T(on.item.name) })); refresh(); } }, 'main'));
  };
  const list = () => { forget(); fill(grid, byRarity(PIECES.filter((p) => p.kind === tab)).map((p) => tile(p, () => { on = p; fx('tap'); mark(); paint(); }, { sel: p.key === on.key, shade: shade(p) }))); };
  const mark = () => grid.querySelectorAll<HTMLElement>('.tile').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === on.key)));
  const refresh = () => { const key = on.key, had = grid.contains(document.activeElement) || bar.contains(document.activeElement); list(); paint(); if (had) (bar.querySelector<HTMLElement>('button') ?? grid.querySelector<HTMLElement>(`[data-key="${key}"]`))?.focus(); };
  const all = h('label', { class: 'row small judge' }, h('input', { type: 'checkbox', checked: visit.all, onchange: (e: Event) => { unlockVisit((e.target as HTMLInputElement).checked); on = pieceOf(`${tab}:${S.eq[tab]}`)!; refresh(); } }), h('span', null, h('b', null, T('Unlock everything for this visit')), h('span', { class: 'dim' }, ' ', T('For judges.'))));
  const kinds = h('div', { class: 'tabs', role: 'group', 'aria-label': T('What to look at') }, SHOWN.map((k) => btn(T(KIND_NAMES[k]), () => { tab = k; fx('tap'); on = pieceOf(`${tab}:${S.eq[tab]}`)!; look(); list(); paint(); grid.parentElement!.scrollTop = 0; }, '', { 'data-kind': k }))), look = () => kinds.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === tab))); look();
  const el = h('div', { class: 'withbar' }, tabs('hangar', purse), h('main', { class: 'hangar' }, h('section', { class: 'bayside' }, h('h1', { class: 'sr' }, T('Hangar')), bay, plate),
    h('section', { class: 'rack' }, h('div', { class: 'rackhead' }, kinds), h('div', { class: 'rackbody' }, grid, all), bar)));
  const fit = () => { const r = bay.getBoundingClientRect(); stage.setView({ x: r.x, y: r.y, w: r.width, h: r.height }); };
  stage.show(S.eq); show('hangar', el, { scene: 'show', tune: 'dock', title: T('Hangar'), leave: () => { forget(); stage.show(S.eq); removeEventListener('resize', fit); } }); addEventListener('resize', fit); fit(); list(); paint();
}
/** One thing up close, with the button that buys it. */
function closer(p: Piece, done: () => void) {
  const r = p.item.rarity, act = h('div', { class: 'row' }), dlg = h('dialog', { class: `closer ${r}`, 'aria-label': T(p.item.name) }), close = () => { dlg.close(); dlg.remove(); done(); };
  const draw = () => {
    const short = price(p) - S.coins, worn = S.eq[p.kind] === p.item.id;
    fill(act, owns(p.key) ? btn(worn ? T('Wearing it') : T('Wear it'), () => { wear(p); fx('right'); say(T('Wearing {n}.', { n: T(p.item.name) })); draw(); act.querySelector('button')?.focus(); }, worn ? 'big' : 'main big', { 'aria-disabled': worn ? 'true' : undefined })
      : btn([T('Buy'), coins(price(p))], () => { if (buy(p) !== 'ok') return; fx('level'); say(T('It\'s yours: {n}.', { n: T(p.item.name) })); dlg.classList.add('sold'); draw(); act.querySelector('button')?.focus(); }, short > 0 ? 'big' : 'main big', { disabled: short > 0 }),
      btn(T('Try it on'), () => { dlg.close(); dlg.remove(); hangar(p); }, 'big'), btn(T('Close'), close, 'ghost big'), !owns(p.key) && short > 0 && h('p', { class: 'need' }, T('You need {n} more coins. Races and fixed mistakes earn them.', { n: short })));
  };
  dlg.append(h('div', { class: 'art' }, backdrop(r), img(bigPic(p), 'pix', 396, 264)), h('div', { class: 'col about' }, h('div', { class: 'row' }, rarityTag(r), h('span', { class: 'tag' }, T(KIND_ONE[p.kind]))), h('h2', null, T(p.item.name)), p.item.say && h('p', null, T(p.item.say)), act));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); }); draw(); document.body.append(dlg); dlg.showModal(); (act.querySelector<HTMLElement>('button:not([disabled])'))?.focus();
}
export function shop() {
  let day = today(); const purse = h('span'), shelf = h('div', { class: 'shelf' }), clock = h('p', { class: 'fresh' }), crate = h('div', { class: 'crate' }), gift = h('div', { class: 'crate' }), refocus = (el: Element) => el.querySelector<HTMLElement>('.btn:not([disabled])')?.focus();
  const chest = img(art('chest'), 'boxpic', 400, 400), present = img(art('gift'), 'boxpic', 400, 400);
  const list = () => { forget(); fill(shelf, todays(day).map((p, i) => tile(p, () => { fx('tap'); closer(p, () => { list(); draw(); shelf.querySelector<HTMLElement>(`[data-key="${p.key}"]`)?.focus(); }); }, { shop: true, big: !i }))); };
  const tick = () => { if (today() !== day) { day = today(); list(); draw(); } const m = minutesLeft(); clock.textContent = m >= 60 ? T('New things in {h} h {m} min', { h: Math.floor(m / 60), m: m % 60 }) : T('New things in {m} min', { m }); };
  const draw = () => {
    const can = S.coins >= MONEY.crate; fill(purse, wallet()); present.src = art(giftWaiting() ? 'gift' : 'gift-open');
    fill(gift, h('h2', null, T('Daily gift')), h('p', null, T('Big ones ahead: {a} on day 7 and {b} on day 28.', { a: T(pieceOf('ship:ace')!.item.name), b: T(pieceOf('ship:rex')!.item.name) })),
      giftWaiting() ? btn(T('Open today\'s gift'), () => { const p = openGift(); if (p) reveal('gift', p, () => { if (p.coins) flyCoins(present, document.querySelector('.wallet'), 10); draw(); list(); refocus(crate); }, T('Daily gift')); }, 'main big') : h('p', { class: 'mint' }, T('Opened. The next one is here whenever you come back.')), h('p', { class: 'small dim' }, T('It counts the days you came. Miss a day, or a month, and you lose nothing.')));
    fill(crate, h('h2', null, T('Mystery crate')), h('p', null, T('One surprise out of all {n} things. A repeat gives {c} coins back.', { n: inCrates, c: MONEY.repeat })),
      btn([T('Open a crate'), coins(MONEY.crate)], () => { const p = openCrate(); if (!p) return; fill(purse, wallet()); reveal('crate', p, () => { if (p.coins) flyCoins(chest, document.querySelector('.wallet'), 6); draw(); list(); refocus(crate); }, T('Mystery crate')); }, can ? 'main big' : 'big', { disabled: !can }), !can && h('p', { class: 'need' }, T('You need {n} more coins.', { n: MONEY.crate - S.coins })),
      h('details', null, h('summary', null, T('Your chances')), h('ul', { class: 'odds' }, RARITIES.map((r) => h('li', { class: r }, h('b', { class: 'num' }, `${Math.round(MONEY.odds[r] * 100)}%`), rarityTag(r)))), h('p', { class: 'small dim' }, T('The chances never change. Nothing here costs real money.'))));
  };
  const left = PIECES.filter((p) => !owns(p.key)).length, timer = setInterval(tick, 5000), card = (cls: string, name: string, pic: HTMLElement, box: HTMLElement) => h('section', { class: `boxcard ${cls}`, 'aria-label': T(name) }, h('div', { class: 'boxbay' }, h('span', { class: 'back rays', 'aria-hidden': 'true' }), pic), box);
  const el = h('div', { class: 'withbar' }, tabs('shop', purse), h('main', { class: 'page shop' }, h('h1', { class: 'sr' }, T('Shop')),
    h('div', { class: 'head' }, h('h2', null, T('Today')), clock), shelf, h('p', { class: 'dim' }, T('Everything comes back, so there is no rush.'), ' ', T('{n} left to find.', { n: left })), h('div', { class: 'boxes' }, card('gifted', 'Daily gift', present, gift), card('', 'Mystery crate', chest, crate))));
  show('shop', el, { scene: 'dock', tune: 'dock', title: T('Shop'), leave: () => { forget(); clearInterval(timer); } }); tick(); draw(); list();
}
export function plugHangar() { extra.hangar = () => hangar(); extra.shop = shop; extra.badge = () => (giftWaiting() ? h('span', { class: 'pill' }, T('Gift')) : null); }
