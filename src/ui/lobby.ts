import { img, shipPic, show, stage } from '../app.ts';
import { btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep } from '../save.ts';
import { DIFFICULTY, LEARNERS, type Difficulty, type Learner } from '../tuning.ts';
import { RaceCtl, pickQuestions, twinOf, type Runner, type Setup } from '../racectl.ts';
import { bestKey, raceMinutes, wants, type Trip } from '../learn.ts';
import { randomSeed } from '../rng.ts';
import { topicById } from '../topics/index.ts';
import { raceView } from './raceview.ts';
import { lesson } from './lesson.ts';
import { menu, tripFor } from './menu.ts';
import type { ClockSetting } from '../clock.ts';
import type { Question } from '../types.ts';
import { zoneSaid } from '../tuning.ts';
import { mendEq } from '../items.ts';
import { RECORDED } from '../topics/recorded.ts';

export const CLOCKS: [ClockSetting, string][] = [['normal', 'Normal'], ['1.5', '1.5x longer'], ['2', '2x longer'], ['off', 'Off']];
/** A row of choices where one is on. Arrow keys and Tab both work because each is a real button. */
export function pickRow<A extends string>(label: string, list: [A, string][], get: () => A, set: (a: A) => void, note?: () => string): HTMLElement {
  const small = h('p', { class: 'small dim' }), draw = () => { bs.forEach((b, i) => b.setAttribute('aria-pressed', String(list[i][0] === get()))); small.textContent = note?.() ?? ''; };
  const bs = list.map(([v, t]) => btn(t, () => { set(v); keep(); draw(); }, 'small')); draw();
  return h('div', { class: 'col', style: 'gap:.25rem' }, h('h2', { class: 'h3' }, label), h('div', { class: 'row', role: 'group', 'aria-label': label }, bs), note && small);
}
export const extraLobby: { friends?: (trip: Trip) => HTMLElement | null } = {};
const optedOut = (id: string) => S.retired.filter((r) => r.startsWith(id + '/')).map((r) => r.slice(id.length + 1));
export function lobby(trip: Trip) {
  const { deck } = trip, hosted = trip.host, chosen = { diff: hosted?.diff ?? S.set.diff }, seed = hosted?.seed ?? randomSeed();
  const pick = () => pickQuestions(deck, { diff: chosen.diff, learner: S.set.learner, quick: trip.quick, seed, first: !hosted && S.races === 0, skip: optedOut(trip.topic), want: wants(trip.topic, deck, seed) });
  const info = h('p', { class: 'dim' }), best = h('p', { class: 'gold' });
  const called = h('div', { class: 'row callrow', role: 'group', 'aria-label': T('How many will you get with no clue?') }), dial = (n: number) => { if (trip.guess !== undefined && trip.guess > n) trip.guess = undefined; fill(called, [...Array(n + 1).keys()].map((k) => { const b = btn(String(k), () => { trip.guess = trip.guess === k ? undefined : k; called.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', String(i === trip.guess))); }, 'small', { 'aria-pressed': String(trip.guess === k) }); return b; })); };
  const refresh = () => { const p = pick(), n = hosted?.order?.length ?? p.order.length; dial(n); const b = S.best[bestKey(trip, n)]; info.textContent = T('{n} questions, about {m} minutes.', { n, m: raceMinutes(hosted ? hosted.order.map((id) => deck.questions.find((q) => q.id === id)!).filter(Boolean) : p.order, hosted?.learner ?? S.set.learner, !!deck.big) }) + (p.note && !hosted ? ' ' + p.note : ''); best.textContent = b ? T('Your best here: {d}, {z}.', { d: shownBest(b.dist, n), z: T(zoneSaid(shownBest(b.dist, n))) }) : T('No best yet. Fly once to set it.'); };
  const start = () => { const p = pick(); let order = p.order, worm = p.worm; if (hosted?.order) { const by = (id: string) => deck.questions.find((q) => q.id === id); order = hosted.order.map(by).filter((q): q is Question => !!q); worm = hosted.worm ? by(hosted.worm) : undefined; } fly(trip, { topic: trip.topic, deck, diff: chosen.diff, learner: hosted?.learner ?? S.set.learner, quick: trip.quick, clock: S.set.clock, hostClock: hosted?.clock, ready: S.set.ready, seed, order, worm, friends: trip.friends, note: p.note }); };
  const el = h('main', { class: 'page', style: 'max-width:760px' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost'), h('h1', null, trip.title)),
    h('div', { class: 'panel col' }, h('div', { class: 'row' }, img(shipPic(S.eq, 96, 56, false, true), 'pix', 144, 84), h('div', { class: 'grow' }, best, info)), h('div', { class: 'row' }, btn(T('Launch'), start, 'main big grow'), btn(S.lessons.includes(trip.topic) ? T('See the lesson again') : T('See the lesson'), () => lesson(trip), 'ghost'))),
    trip.runs.length > 0 && h('div', { class: 'panel col', style: 'gap:.4rem' }, h('h2', null, T('Flying against')), trip.runs.map((r) => h('div', { class: 'row' }, img(shipPic(r.eq, 66, 38), 'pix', 66, 38), h('b', null, r.name), h('span', { class: 'tag' }, T('recorded')), r.own && h('span', { class: 'tag' }, T('own clock'))))),
    extraLobby.friends?.(trip),
    h('div', { class: 'panel col', style: 'gap:.4rem' }, h('h2', null, T('How many will you get with no clue?')), called, h('p', { class: 'small dim' }, T('Only if you want to. It pays nothing. You just see how close you were.'))),
    h('div', { class: 'panel col', style: 'gap:1.1rem' },
      !hosted && pickRow(T('How long'), [['q', T('Quick flight')], ['f', T('Full race')]], () => (trip.quick ? 'q' : 'f'), (v) => { trip.quick = S.set.quick = v === 'q'; refresh(); }),
      hosted ? h('p', null, trip.from || trip.runs.length ? T('Same questions as your friend: {d}.', { d: T(DIFFICULTY[hosted.diff].name) }) : T('Everyone gets the same questions: {d}.', { d: T(DIFFICULTY[hosted.diff].name) })) : pickRow<Difficulty>(T('Difficulty'), (Object.keys(DIFFICULTY) as Difficulty[]).map((d) => [d, T(DIFFICULTY[d].name)]), () => chosen.diff, (d) => { chosen.diff = S.set.diff = d; refresh(); }, () => ({ easy: T('Mostly remembering. Coins x1.'), medium: T('Use it somewhere new. Coins x1.5.'), hard: T('Mix two ideas. Coins x2.') })[chosen.diff]),
      pickRow<ClockSetting>(T('Clock'), CLOCKS.map(([v, t]) => [v, T(t)]), () => S.set.clock, (v) => { S.set.clock = v; }, () => T('Speed never scores. When time runs out you just get a clue.')),
      h('label', { class: 'row', style: 'min-height:48px;flex-wrap:nowrap' }, h('input', { type: 'checkbox', checked: S.set.ready, onchange: (e: Event) => { S.set.ready = (e.target as HTMLInputElement).checked; keep(); } }), T('Start each clock when I press Ready')),
      !hosted && pickRow<Learner>(T('My level'), LEARNERS.map((l) => [l.id, T(l.name)]), () => S.set.learner, (v) => { S.set.learner = v; refresh(); }, () => T('Sets the clocks, the number of questions and how much gets read to you.'))));
  refresh(); show('lobby', el, { scene: 'dock', tune: 'dock', title: trip.title }); say(`${info.textContent} ${best.textContent}`);
}
export const shownBest = (plain: number, n: number) => Math.round(plain * Math.max(1, 10 / n));
export function runnersFor(trip: Trip, n: number): Runner[] {
  const out: Runner[] = trip.runs.filter((r) => r.d.length === n || r.d.length === n + 1).slice(0, 6).map((r, i) => ({ id: 'r' + i, name: r.name, kind: 'recorded', eq: r.eq, run: r }));
  if (!trip.friends && !trip.again) for (const r of (RECORDED[trip.topic] ?? []).filter((r) => r.d.length === n || r.d.length === n + 1)) out.push({ id: 'maker', name: r.name, kind: 'recorded', eq: mendEq(r.eq), run: r });
  const b = S.best[bestKey(trip, n)]; if (b && !trip.friends && !trip.again) out.push({ id: 'best', name: T('Your best'), kind: 'best', eq: b.run.eq, run: b.run }); return out;
}
/** Page folds into ship, then the race. */
export function fly(trip: Trip, set: Setup, resume?: unknown[]) {
  const ctl = new RaceCtl(set); ctl.runners = runnersFor(trip, ctl.total); if (resume) { ctl.restore(resume); raceView(ctl, trip); return; }
  const lines = (set.deck.notesText || [set.deck.title, ...set.deck.lesson.cards.map((c) => c.rule.replace(/\[\[|\]\]/g, ''))].join('\n')).split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 9), quick = S.launches > 0; S.launches++; keep(); let gone = false;
  const done = () => { if (gone) return; gone = true; removeEventListener('keydown', key, true); raceView(ctl, trip); }, key = (e: KeyboardEvent) => { if (['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return; e.preventDefault(); e.stopPropagation(); stage.skipLaunch(); };
  const el = h('main', { class: 'launch', onclick: () => stage.skipLaunch() }, h('h1', { class: 'sr' }, T('Launching')), btn(T('Skip'), () => stage.skipLaunch(), 'ghost small'));
  show('launch', el, { scene: 'launch', tune: 'off', focus: false, leave: () => { gone = true; removeEventListener('keydown', key, true); } }); say(T('Your notes fold into a paper plane, and the plane opens into your ship.')); addEventListener('keydown', key, true); stage.startLaunch(lines, quick, done);
}
/** Same ideas, new numbers. */
export const flyTwins = (trip: Trip, ids: string[]) => flyThese(trip, ids.map((id) => trip.deck.questions.find((q) => q.id === id)).filter((q): q is Question => !!q).map((q) => twinOf(trip.deck, q)));
/** A short practice flight on just these questions. */
export function flyThese(trip: Trip, qs: Question[]) {
  if (!qs.length) return lobby(trip);
  const t = { ...trip, again: qs.map((q) => q.id), runs: [], friends: false, host: undefined, before: undefined, after: undefined, guess: undefined }; fly(t, { topic: trip.topic, deck: trip.deck, diff: S.set.diff, learner: S.set.learner, quick: true, clock: S.set.clock, ready: S.set.ready, seed: randomSeed(), order: qs, friends: false });
}
export function resumeRace() {
  const r = S.resume; if (!r) return menu(); const deck = topicById(r.topic)?.deck ?? r.deck ?? S.decks[r.topic], by = (id: string) => deck?.questions.find((q) => q.id === id), order = r.order.map(by);
  if (!deck || !order.length || order.some((q) => !q)) { S.resume = null; keep(); toast(T('That race changed since you left, so here is a fresh one.')); return deck ? lobby(tripFor(r.topic, deck.title, deck)) : menu(); }
  const trip: Trip = { ...tripFor(r.topic, deck.title, deck), quick: r.quick, before: r.before, said: typeof r.said?.before === 'string' ? { before: r.said.before.slice(0, 200) } : undefined, runs: r.others ?? [], friends: !!r.friends, guess: typeof r.guess === 'number' ? r.guess : undefined, room: r.room, from: r.from, host: r.host };
  fly(trip, { topic: r.topic, deck, diff: r.diff, learner: r.learner, quick: r.quick, clock: S.set.clock, hostClock: r.host?.clock, ready: S.set.ready, seed: r.seed, order: order as Question[], worm: r.worm ? by(r.worm) : undefined, friends: !!r.friends }, r.events);
}
