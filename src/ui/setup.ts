// The first visit: a name and a grade, then the lobby. All of it stays on this device, and all of it can be skipped.
import { show, stage } from '../app.ts';
import { APP_NAME } from '../app-name.ts';
import { btn, h } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep } from '../save.ts';
import { GRADES } from '../tuning.ts';
import { extraSettings, langBox, nameBox } from './settings.ts';
import { menu } from './menu.ts';
import { fx, volumes } from '../audio.ts';
const ONE = ['Captain', 'Turbo', 'Cosmic', 'Sir', 'Major', 'Wobbly', 'Professor', 'Mega', 'Sneaky', 'Doctor'], TWO = ['Noodle', 'Waffle', 'Pickle', 'Comet', 'Biscuit', 'Moth', 'Nacho', 'Gizmo', 'Toast', 'Otter'], any = (a: string[]) => a[Math.floor(Math.random() * a.length)];
const silly = () => { let s = ''; do s = `${any(ONE)} ${any(TWO)}`; while (s.length > 16 || s === S.name); return s; };
export function setup(step = 0) {
  const go = (n: number) => () => { fx(n > step ? 'level' : 'tap'); setup(n); }, done = () => { fx('cheer'); menu(); dispatchEvent(new Event('warp-ready')); }, again = () => setup(step);
  const pages = [
    () => { if (!S.name) S.name = silly(); return [h('h1', null, T('Who\'s flying?')), nameBox(T('Pilot name')), langBox(again), btn(T('Next'), go(1), 'main big')]; },
    () => [h('h1', null, T('What grade are you in?')), h('p', null, T('It sets how hard the questions start. You can change it any time.')), h('div', { class: 'grades' }, GRADES.map((g) => btn(T(g.name), () => { S.set.grade = g.id; S.set.learner = g.learner; S.set.diff = g.diff; keep(); done(); }, '', { 'aria-pressed': S.set.grade === g.id ? 'true' : 'false' }))), btn(T('I\'d rather not say'), done, 'small ghost'), h('p', { class: 'small dim' }, T('No account and no email. Nothing about you leaves this device.'))],
  ];
  const pips = h('div', { class: 'pips3', role: 'img', 'aria-label': T('Step {a} of {b}', { a: step + 1, b: pages.length }) }, pages.map((_, i) => h('i', { class: i <= step ? 'on' : '' })));
  const fit = () => { const low = innerWidth <= 760, c = document.querySelector('.signup')?.getBoundingClientRect(); stage.setView(low ? { x: 0, y: 0, w: innerWidth, h: Math.max(160, c?.top ?? 200) } : { x: 0, y: 0, w: c?.left ?? innerWidth * 0.55, h: innerHeight }); };
  stage.show({ ...S.eq }); show('setup', h('main', { class: 'hello' }, h('img', { class: 'brand', src: './logo.svg', alt: APP_NAME, width: '264', height: '30' }), h('section', { class: 'col signup' }, h('div', { class: 'row' }, step > 0 && btn(T('Back'), go(step - 1), 'small ghost'), h('span', { class: 'grow' }, pips), btn(T('Skip setup'), done, 'small ghost')), pages[step]())), { scene: 'show', tune: 'dock', leave: () => removeEventListener('resize', fit) }); addEventListener('resize', fit); fit();
  volumes();
}
/** Only for someone new who came in by the front door. A shared link goes straight to its race. */
export const isNew = () => S.ask === null && !S.races && !S.set.grade;
export function plugSetup() { extraSettings.setup = () => setup(); }
