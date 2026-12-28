import { img, show, stage } from '../app.ts';
import { btn, fill, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { S, type Equip } from '../save.ts';
import { MONEY } from '../tuning.ts';
import { pilotLevel } from '../learn.ts';
import { now } from '../time.ts';
import { fx } from '../audio.ts';
import { KINDS } from '../items.ts';
import { launchById } from '../scene/moves.ts';
import { PIECES, RARITIES, buy, canWear, openCrate, owns, picked, pieceOf, price, unlockVisit, visit, wear, type Kind, type Piece } from '../shop.ts';
import { KIND_NAMES, badge, coins, flyCoins, forget, piecePic, rarityTag, tile } from './pieces.ts';
import { reveal } from './reveal.ts';
import { extra, menu } from './menu.ts';

type Filter = 'all' | 'mine' | 'new' | (typeof RARITIES)[number];
let tab: Kind = 'ship', filter: Filter = 'all';
const wallet = () => h('span', { class: 'stat gold wallet' }, coins(S.coins));
const FILTERS = (): [Filter, string][] => [['all', T('Everything')], ['mine', T('Mine')], ['new', T('Not mine yet')], ['common', T('Common')], ['rare', T('Rare')], ['epic', T('Epic')], ['cosmic', T('Cosmic')]];
const fits = (p: Piece) => filter === 'all' || (filter === 'mine' ? owns(p.key) : filter === 'new' ? !owns(p.key) : p.item.rarity === filter);
/** Kinds as buttons plus one filter. Used by both the hangar and the shop. */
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
    const short = price(on) - S.coins, worn = S.eq[on.kind] === on.item.id;
    fill(bar, h('div', { class: 'grow' }, h('b', { style: 'font-size:1.15rem' }, T(on.item.name)), ' ', rarityTag(on.item.rarity), on.item.say && h('div', { class: 'small dim' }, T(on.item.say))),
      canWear(on.key) ? btn(worn ? T('Wearing it') : T('Wear it'), () => { wear(on); fx('right'); say(T('Wearing {n}.', { n: T(on.item.name) })); refresh(); }, worn ? '' : 'main', { 'aria-disabled': worn ? 'true' : undefined })
        : short > 0 ? h('span', { class: 'need' }, T('You need {n} more coins.', { n: short })) : btn([T('Buy'), coins(price(on))], () => { if (buy(on) === 'ok') { wear(on); fx('level'); stage.spark(stage.view.x + stage.view.w * 0.5, stage.view.y + stage.view.h * 0.5, 90, [22, 23, 17, 12], 110, 40, 1.1, 2); say(T('It\'s yours: {n}.', { n: T(on.item.name) })); refresh(); } }, 'main'));
  };
  const list = () => { forget(); const all = PIECES.filter((p) => p.kind === tab && fits(p)); fill(grid, all.length ? all.map((p) => tile(p, () => { on = p; fx('tap'); mark(); paint(); showOff(); }, { sel: p.key === on.key })) : h('p', { class: 'dim' }, T('Nothing here yet. Fly a race to earn coins.'))); };
  const mark = () => grid.querySelectorAll<HTMLElement>('.tile').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === on.key)));
  const refresh = () => { const key = on.key, had = grid.contains(document.activeElement) || bar.contains(document.activeElement); list(); paint(); if (had) (bar.querySelector<HTMLElement>('button') ?? grid.querySelector<HTMLElement>(`[data-key="${key}"]`))?.focus(); };
  fill(act, btn(T('Test fire'), () => { stage.showFire = now(); }, 'small'), btn(T('Victory move'), () => stage.victory(trying().victory), 'small'), btn(T('Launch'), () => stage.play(launchById(trying().launch), 1.8), 'small'));
  const all = h('label', { class: 'row small judge' }, h('input', { type: 'checkbox', checked: visit.all, onchange: (e: Event) => { unlockVisit((e.target as HTMLInputElement).checked); on = pieceOf(`${tab}:${S.eq[tab]}`)!; refresh(); } }), h('span', null, h('b', null, T('Unlock everything for this visit')), h('span', { class: 'dim' }, ' ', T('For judges.'))));
  const pickers = chooser(() => { on = pieceOf(`${tab}:${S.eq[tab]}`)!; list(); paint(); showOff(); grid.parentElement!.scrollTop = 0; });
  const el = h('main', { class: 'hangar' }, h('section', { class: 'bayside' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost small'), h('h1', null, T('Hangar')), purse, btn(T('Shop'), shop, 'small')), bay, plate, act),
    h('section', { class: 'rack' }, h('div', { class: 'rackhead' }, pickers.row), h('div', { class: 'rackbody' }, h('div', { class: 'rackopts' }, pickers.sel, all), grid), bar));
  const fit = () => { const r = bay.getBoundingClientRect(); stage.setView({ x: r.x, y: r.y, w: r.width, h: r.height }); };
  stage.show(trying()); show('hangar', el, { scene: 'show', tune: 'town', title: T('Hangar'), leave: () => { forget(); removeEventListener('resize', fit); } }); addEventListener('resize', fit); fit(); list(); paint();
}
export function shop() {
  const grid = h('div', { class: 'tiles' }), purse = h('span'), row = h('div', { class: 'tiles four' }), box = h('div', { class: 'crate' }), go = (p: Piece) => () => { fx('tap'); hangar(p); };
  const list = () => { forget(); fill(row, picked().map((p) => tile(p, go(p)))); fill(grid, PIECES.filter((p) => p.kind === tab && fits(p)).map((p) => tile(p, go(p)))); if (!grid.children.length) fill(grid, h('p', { class: 'dim' }, T('Nothing here with that filter.'))); };
  const left = () => PIECES.filter((p) => !owns(p.key)).length;
  const draw = () => {
    fill(purse, wallet()); const can = S.coins >= MONEY.crate;
    fill(box, h('div', { class: 'crateart', 'aria-hidden': 'true' }, h('i')), h('div', { class: 'col grow', style: 'gap:.5rem' }, h('h2', null, T('Mystery crate')), h('p', null, T('One surprise from everything in the shop. A repeat gives {n} coins back.', { n: MONEY.repeat })),
      h('div', { class: 'odds', role: 'img', 'aria-label': RARITIES.map((r) => `${T(r[0].toUpperCase() + r.slice(1))} ${Math.round(MONEY.odds[r] * 100)}%`).join(', ') }, RARITIES.map((r) => h('span', { class: r, style: `flex:${Math.max(0.09, MONEY.odds[r])}` }, h('b', { class: 'num' }, `${Math.round(MONEY.odds[r] * 100)}%`), h('small', null, T(r[0].toUpperCase() + r.slice(1)))))),
      h('div', { class: 'row' }, btn([T('Open a crate'), coins(MONEY.crate)], () => { if (S.coins < MONEY.crate) return; const p = openCrate(); if (!p) return; fill(purse, wallet()); reveal('crate', p, () => { if (p.coins) flyCoins(document.querySelector('.crateart'), document.querySelector('.wallet'), 6); draw(); list(); box.querySelector<HTMLElement>('.btn')?.focus(); }, T('Mystery crate')); }, can ? 'main' : '', { disabled: !can }), !can && h('span', { class: 'need' }, T('You need {n} more coins.', { n: MONEY.crate - S.coins }))), h('p', { class: 'small dim' }, T('The odds never change. Coins come only from learning and flying, and nothing here costs real money.'))));
  };
  const pickers = chooser(list);
  const el = h('main', { class: 'page shop' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost small'), h('h1', null, T('Shop')), purse, btn(T('Hangar'), () => hangar(), 'small')), h('section', { class: 'panel col' }, h('h2', null, T('Picked for you')), row), h('section', { class: 'panel' }, box), h('section', { class: 'panel col' }, h('div', { class: 'row' }, h('h2', { class: 'grow' }, T('Everything')), h('span', { class: 'dim small' }, T('{n} left to find', { n: left() }))), h('div', { class: 'rackhead' }, pickers.row, pickers.sel), grid));
  show('shop', el, { scene: 'town', tune: 'town', title: T('Shop'), leave: forget }); draw(); list();
}
export function plugHangar() { extra.hangar = () => hangar(); }
