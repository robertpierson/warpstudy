import { img, show, stage } from '../app.ts';
import { btn, fill, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { S, today, type Equip } from '../save.ts';
import { MONEY } from '../tuning.ts';
import { pilotLevel } from '../learn.ts';
import { now } from '../time.ts';
import { fx } from '../audio.ts';
import { KINDS } from '../items.ts';
import { launchById } from '../scene/moves.ts';
import { PIECES, RARITIES, ONLY, backIn, buy, inCrates, byRarity, canWear, minutesLeft, openCrate, owns, pieceOf, price, todays, unlockVisit, visit, wear, type Kind, type Piece } from '../shop.ts';
import { KIND_NAMES, KIND_ONE, RARE, badge, bigPic, coins, flyCoins, forget, piecePic, rarityTag, tile } from './pieces.ts';
import { backdrop, crateArt } from './glow.ts';
import { reveal } from './reveal.ts';
import { extra, tabs } from './menu.ts';

type Filter = 'all' | 'mine' | 'new' | (typeof RARITIES)[number];
let tab: Kind = 'ship', filter: Filter = 'all';
const wallet = () => h('span', { class: 'stat gold wallet' }, coins(S.coins));
const FILTERS = (): [Filter, string][] => [['all', T('Everything')], ['mine', T('Mine')], ['new', T('Not mine yet')], ...RARITIES.map((r): [Filter, string] => [r, T(RARE[r].name)])];
const fits = (p: Piece) => filter === 'all' || (filter === 'mine' ? owns(p.key) : filter === 'new' ? !owns(p.key) : p.item.rarity === filter);
/** Kinds as buttons plus one filter. */
function chooser(redraw: () => void) {
  const row = h('div', { class: 'tabs', role: 'group', 'aria-label': T('What to look at') }, KINDS.map((k) => btn(T(KIND_NAMES[k]), () => { tab = k; fx('tap'); mark(); redraw(); }, 'small', { 'data-kind': k }))), mark = () => row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === tab))); mark();
  const sel = h('select', { 'aria-label': T('Show'), onchange: (e: Event) => { filter = (e.target as HTMLSelectElement).value as Filter; redraw(); } }, FILTERS().map(([v, t]) => h('option', { value: v, selected: v === filter }, t)));
  return { row, sel };
}
export function hangar(open?: Piece) {
  let on: Piece = open ?? pieceOf(`${tab}:${S.eq[tab]}`)!; tab = on.kind;
  const bay = h('div', { class: 'bay' }), plate = h('div', { class: 'plate' }), grid = h('div', { class: 'tiles' }), bar = h('div', { class: 'buybar' }), purse = h('span'), act = h('div', { class: 'row acts' });
  const trying = (): Equip => ({ ...S.eq, [on.kind]: on.item.id });
  const showOff = () => { const e = trying(); if (on.kind === 'beam') stage.showFire = now(); else if (on.kind === 'victory') stage.victory(e.victory); else if (on.kind === 'launch') stage.play(launchById(e.launch), 1.8); };
  const paint = () => {
    const e = trying(); stage.show(e); fill(purse, wallet());
    fill(plate, img(piecePic(pieceOf(`banner:${e.banner}`)!), 'pix', 81, 45), h('div', null, h('b', null, S.name || T('You')), h('div', { class: 'small dim' }, T(pieceOf(`ship:${e.ship}`)!.item.name), ', ', T(pieceOf(`skin:${e.skin}`)!.item.name))), badge(pilotLevel(), 56));
    const short = price(on) - S.coins, away = owns(on.key) ? 0 : backIn(on), worn = S.eq[on.kind] === on.item.id;
    fill(bar, h('div', { class: 'grow' }, h('b', { style: 'font-size:1.15rem' }, T(on.item.name)), ' ', rarityTag(on.item.rarity), on.item.say && h('div', { class: 'small dim' }, T(on.item.say))),
      canWear(on.key) ? btn(worn ? T('Wearing it') : T('Wear it'), () => { wear(on); fx('right'); say(T('Wearing {n}.', { n: T(on.item.name) })); refresh(); }, worn ? '' : 'main', { 'aria-disabled': worn ? 'true' : undefined })
        : away < 0 ? h('span', { class: 'need' }, ONLY[on.key] === 'gift' ? T('Only in the daily gifts.') : T('Only on the season trail.')) : away ? h('span', { class: 'need' }, away === 1 ? T('In the shop tomorrow.') : T('In the shop in {n} days. Crates can have it any day.', { n: away })) : short > 0 ? h('span', { class: 'need' }, T('You need {n} more coins.', { n: short })) : btn([T('Buy'), coins(price(on))], () => { if (buy(on) === 'ok') { wear(on); fx('level'); stage.spark(stage.view.x + stage.view.w * 0.5, stage.view.y + stage.view.h * 0.5, 90, [22, 23, 17, 12], 110, 40, 1.1, 2); say(T('It\'s yours: {n}.', { n: T(on.item.name) })); refresh(); } }, 'main'));
  };
  const list = () => { forget(); const all = byRarity(PIECES.filter((p) => p.kind === tab && fits(p))); fill(grid, all.length ? all.map((p) => tile(p, () => { on = p; fx('tap'); mark(); paint(); showOff(); }, { sel: p.key === on.key })) : h('p', { class: 'dim' }, T('Nothing here yet. Fly a race to earn coins.'))); };
  const mark = () => grid.querySelectorAll<HTMLElement>('.tile').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === on.key)));
  const refresh = () => { const key = on.key, had = grid.contains(document.activeElement) || bar.contains(document.activeElement); list(); paint(); if (had) (bar.querySelector<HTMLElement>('button') ?? grid.querySelector<HTMLElement>(`[data-key="${key}"]`))?.focus(); };
  fill(act, btn(T('Test fire'), () => { stage.showFire = now(); }, 'small'), btn(T('Victory move'), () => stage.victory(trying().victory), 'small'), btn(T('Launch'), () => stage.play(launchById(trying().launch), 1.8), 'small'));
  const all = h('label', { class: 'row small judge' }, h('input', { type: 'checkbox', checked: visit.all, onchange: (e: Event) => { unlockVisit((e.target as HTMLInputElement).checked); on = pieceOf(`${tab}:${S.eq[tab]}`)!; refresh(); } }), h('span', null, h('b', null, T('Unlock everything for this visit')), h('span', { class: 'dim' }, ' ', T('For judges.'))));
  const pickers = chooser(() => { on = pieceOf(`${tab}:${S.eq[tab]}`)!; list(); paint(); showOff(); grid.parentElement!.scrollTop = 0; });
  const el = h('div', { class: 'withbar' }, tabs('hangar', purse), h('main', { class: 'hangar' }, h('section', { class: 'bayside' }, h('h1', { class: 'sr' }, T('Hangar')), bay, plate, act),
    h('section', { class: 'rack' }, h('div', { class: 'rackhead' }, pickers.row), h('div', { class: 'rackbody' }, h('div', { class: 'rackopts' }, pickers.sel, all), grid), bar)));
  const fit = () => { const r = bay.getBoundingClientRect(); stage.setView({ x: r.x, y: r.y, w: r.width, h: r.height }); };
  stage.show(trying()); show('hangar', el, { scene: 'show', tune: 'dock', title: T('Hangar'), leave: () => { forget(); removeEventListener('resize', fit); } }); addEventListener('resize', fit); fit(); list(); paint();
}
/** One thing up close, with the button that buys it. */
function closer(p: Piece, done: () => void) {
  const r = p.item.rarity, wide = p.kind === 'banner', act = h('div', { class: 'row' }), dlg = h('dialog', { class: `closer ${r}`, 'aria-label': T(p.item.name) }), close = () => { dlg.close(); dlg.remove(); done(); };
  const draw = () => {
    const short = price(p) - S.coins, worn = S.eq[p.kind] === p.item.id;
    fill(act, owns(p.key) ? btn(worn ? T('Wearing it') : T('Wear it'), () => { wear(p); fx('right'); say(T('Wearing {n}.', { n: T(p.item.name) })); draw(); act.querySelector('button')?.focus(); }, worn ? 'big' : 'main big', { 'aria-disabled': worn ? 'true' : undefined })
      : btn([T('Buy'), coins(price(p))], () => { if (buy(p) !== 'ok') return; fx('level'); say(T('It\'s yours: {n}.', { n: T(p.item.name) })); dlg.classList.add('sold'); draw(); act.querySelector('button')?.focus(); }, short > 0 ? 'big' : 'main big', { disabled: short > 0 }),
      btn(T('Try it on'), () => { dlg.close(); dlg.remove(); hangar(p); }, 'big'), btn(T('Close'), close, 'ghost big'), !owns(p.key) && short > 0 && h('p', { class: 'need' }, T('You need {n} more coins. Races and fixed mistakes earn them.', { n: short })));
  };
  dlg.append(h('div', { class: 'art' }, backdrop(r, 192, 108), img(bigPic(p), 'pix', wide ? 270 : 396, wide ? 150 : 264)), h('div', { class: 'col about' }, h('div', { class: 'row' }, rarityTag(r), h('span', { class: 'tag' }, T(KIND_ONE[p.kind]))), h('h2', null, T(p.item.name)), p.item.say && h('p', null, T(p.item.say)), act));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); }); draw(); document.body.append(dlg); dlg.showModal(); (act.querySelector<HTMLElement>('button:not([disabled])'))?.focus();
}
export function shop() {
  let day = today(); const purse = h('span'), shelf = h('div', { class: 'shelf' }), clock = h('p', { class: 'fresh' }), box = h('div', { class: 'crate' });
  const list = () => { forget(); fill(shelf, todays(day).map((p, i) => tile(p, () => { fx('tap'); closer(p, () => { fill(purse, wallet()); list(); draw(); shelf.querySelector<HTMLElement>(`[data-key="${p.key}"]`)?.focus(); }); }, { shop: true, big: !i }))); };
  const tick = () => { const m = minutesLeft(); fill(clock, T('New items in {h}h {m}m', { h: Math.floor(m / 60), m: m % 60 })); if (today() !== day && !document.querySelector('dialog')) { day = today(); list(); } };
  const pals = ['ship:horizon', 'ship:shard', 'ship:whale'].map((k, i) => h('span', { class: `pal p${i}` }, img(piecePic(pieceOf(k)!), 'pix', 132, 88)));
  const art = h('div', { class: 'cratebay', 'aria-hidden': 'true' }, backdrop('epic', 192, 120), pals, crateArt());
  const draw = () => {
    const can = S.coins >= MONEY.crate, pct = (r: (typeof RARITIES)[number]) => `${Math.round(MONEY.odds[r] * 100)}%`;
    fill(purse, wallet());
    fill(box, h('h2', null, T('Mystery crate')), h('p', null, T('One surprise out of all {n} things. A repeat gives {c} coins back.', { n: inCrates, c: MONEY.repeat })),
      btn([T('Open a crate'), coins(MONEY.crate)], () => { const p = openCrate(); if (!p) return; fill(purse, wallet()); reveal('crate', p, () => { if (p.coins) flyCoins(art, document.querySelector('.wallet'), 6); draw(); list(); box.querySelector<HTMLElement>('.btn')?.focus(); }, T('Mystery crate')); }, can ? 'main big' : 'big', { disabled: !can }), !can && h('p', { class: 'need' }, T('You need {n} more coins.', { n: MONEY.crate - S.coins })),
      h('h3', null, T('Your chances')), h('ul', { class: 'odds' }, RARITIES.map((r) => h('li', { class: r }, h('b', { class: 'num' }, pct(r)), rarityTag(r)))), h('p', { class: 'small dim' }, T('The chances never change. Nothing here costs real money.')));
  };
  const left = PIECES.filter((p) => !owns(p.key)).length, timer = setInterval(tick, 5000);
  const el = h('div', { class: 'withbar' }, tabs('shop', purse), h('main', { class: 'page shop' }, h('h1', { class: 'sr' }, T('Shop')),
    h('div', { class: 'head' }, h('h2', null, T('Today')), clock), shelf, h('p', { class: 'dim' }, T('Everything comes back, so there is no rush.'), ' ', T('{n} left to find.', { n: left })), h('section', { class: 'cratebox', 'aria-label': T('Mystery crate') }, art, box)));
  show('shop', el, { scene: 'dock', tune: 'dock', title: T('Shop'), leave: () => { forget(); clearInterval(timer); } }); tick(); draw(); list();
}
export function plugHangar() { extra.hangar = () => hangar(); extra.shop = shop; }
