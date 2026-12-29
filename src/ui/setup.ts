// The first visit: a name, a grade and a first ship. Three taps, all of it on this device, and all of it can be skipped.
import { img, shipPic, show, stage } from '../app.ts';
import { APP_NAME } from '../app-name.ts';
import { btn, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { S, flush, keep } from '../save.ts';
import { GRADES } from '../tuning.ts';
import { extraSettings, langBox, nameBox } from './settings.ts';
import { PIECES, backIn, byRarity, wear } from '../shop.ts';
import { mendEq } from '../items.ts';
import { menu } from './menu.ts';
import { fx, volumes } from '../audio.ts';
const ONE = ['Captain', 'Turbo', 'Cosmic', 'Sir', 'Major', 'Wobbly', 'Professor', 'Mega', 'Sneaky', 'Doctor'], TWO = ['Noodle', 'Waffle', 'Pickle', 'Comet', 'Biscuit', 'Moth', 'Nacho', 'Gizmo', 'Toast', 'Otter'], any = (a: string[]) => a[Math.floor(Math.random() * a.length)];
const silly = () => { let s = ''; do s = `${any(ONE)} ${any(TWO)}`; while (s.length > 16 || s === S.name); return s; };
/** The first ship and five more. The one picked is a gift. */
const starters = () => byRarity(PIECES.filter((p) => p.kind === 'ship' && backIn(p) >= 0)).slice(0, 6);
export function setup(step = 0) {
  const go = (n: number) => () => { fx(n > step ? 'level' : 'tap'); setup(n); }, done = (save: boolean | null) => () => { if (save !== null) S.ask = save; flush(); fx('cheer'); dispatchEvent(new Event('warp-ready')); menu(); }, again = () => setup(step);
  const pages = [
    () => { if (!S.name) S.name = silly(); const box = nameBox(T('Pilot name')); return [h('h1', null, T('Who\'s flying?')), box, h('div', { class: 'row' }, btn(T('Give me a silly one'), () => { S.name = silly(); keep(); fx('tap'); box.querySelector('input')!.value = S.name; say(S.name); })), langBox(again), btn(T('Next'), go(1), 'main big')]; },
    () => [h('h1', null, T('What grade are you in?')), h('p', null, T('It sets how hard the questions start. You can change it any time.')), h('div', { class: 'grades' }, GRADES.map((g) => btn(T(g.name), () => { S.set.grade = g.id; S.set.learner = g.learner; S.set.diff = g.diff; keep(); go(2)(); }, '', { 'aria-pressed': S.set.grade === g.id ? 'true' : 'false' }))), btn(T('I\'d rather not say'), go(2), 'small ghost')],
    () => { const all = starters(), tiles: HTMLElement[] = all.map((p) => btn([img(shipPic(mendEq({ ...S.eq, ship: p.item.id }), 88, 58), 'pix', 132, 87), h('span', null, T(p.item.name))], () => {
      S.owned = S.owned.filter((o) => o === 'ship:swift' || !all.some((x) => x.key === o)); if (!S.owned.includes(p.key)) S.owned.push(p.key); wear(p); fx('gust'); stage.show({ ...S.eq }); tiles.forEach((b, i) => b.setAttribute('aria-pressed', String(all[i] === p)));
    }, '', { 'aria-pressed': S.eq.ship === p.item.id ? 'true' : 'false' })); return [h('h1', null, T('Pick your first ship')), h('p', null, T('This one is on the house. You earn the rest by learning.')), h('div', { class: 'paints' }, tiles),
      S.ask === true ? btn(T('Let\'s fly'), done(null), 'main big') : h('div', { class: 'col' }, btn(T('Save on this device and fly'), done(true), 'main big'), btn(T('Fly without saving'), done(false), 'small ghost')), h('p', { class: 'small dim' }, T('No account and no email. Nothing about you leaves this device.'))]; },
  ];
  const pips = h('div', { class: 'pips3', role: 'img', 'aria-label': T('Step {a} of {b}', { a: step + 1, b: pages.length }) }, pages.map((_, i) => h('i', { class: i <= step ? 'on' : '' })));
  const fit = () => { const low = innerWidth <= 760, c = document.querySelector('.signup')?.getBoundingClientRect(); stage.setView(low ? { x: 0, y: 0, w: innerWidth, h: Math.max(160, c?.top ?? 200) } : { x: 0, y: 0, w: c?.left ?? innerWidth * 0.55, h: innerHeight }); };
  stage.show({ ...S.eq }); show('setup', h('main', { class: 'hello' }, h('img', { class: 'brand', src: './logo.svg', alt: APP_NAME, width: '264', height: '30' }), h('section', { class: 'col signup' }, h('div', { class: 'row' }, step > 0 && btn(T('Back'), go(step - 1), 'small ghost'), h('span', { class: 'grow' }, pips), step < 2 && btn(T('Skip setup'), () => { menu(); dispatchEvent(new Event('warp-ready')); }, 'small ghost')), pages[step]())), { scene: 'show', tune: 'dock', leave: () => removeEventListener('resize', fit) }); addEventListener('resize', fit); fit();
  volumes();
}
/** Only for someone new who came in by the front door. A shared link goes straight to its race. */
export const isNew = () => S.ask === null && !S.races && !S.set.grade;
export function plugSetup() { extraSettings.setup = () => setup(); }
