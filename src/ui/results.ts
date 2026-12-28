import { bannerPic, coinPic, folkPic, img, screen, shipPic, show, stage } from '../app.ts';
import { flyCoins } from './pieces.ts';
import { btn, fill, h, math, rich, say, spoken, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S } from '../save.ts';
import { DIFFICULTY, zoneIndex, zoneSaid } from '../tuning.ts';
import { scale } from '../engine.ts';
import { highlight, missionNews, practice, quoted, settle, type Settled, type Trip, mission, pilotLevel, remember, understood, type Understood } from '../learn.ts';
import { mistakeWhy } from '../answers.ts';
import { newRoom } from '../link.ts';
import { topicById } from '../topics/index.ts';
import { lesson, quizOnce } from './lesson.ts';
import { figure } from './figs.ts';
import { flyThese, flyTwins, lobby } from './lobby.ts';
import { menu } from './menu.ts';
import { studyAfter } from './study.ts';
import type { RaceCtl } from '../racectl.ts';
import { fx, music } from '../audio.ts';
import { after, onFrame } from '../time.ts';
void math;
const STATE: Record<Understood['state'], { name: string; c: string; at: number }> = { fixed: { name: 'Fixed it', c: 'gold', at: 0 }, knew: { name: 'Knew it', c: 'mint', at: 1 }, shaky: { name: 'Still shaky', c: 'cyan', at: 2 } };
function headline(ideas: Understood[]) {
  const n = (s: Understood['state']) => ideas.filter((i) => i.state === s).length, f = n('fixed'), k = n('knew');
  return f > 1 ? T('You fixed {n} ideas!', { n: f }) : f ? T('You fixed an idea!') : k && k === ideas.length ? T('You knew every idea here.') : k > 1 ? T('You know {n} ideas here.', { n: k }) : k ? T('You know one idea here.') : T('Now you know what to work on.');
}
/** The guess before the lesson beside the answer after it, in one line. */
function compare(trip: Trip) {
  const a = trip.said?.before, b = trip.said?.after; if (trip.before === undefined || trip.after === undefined || !a || !b) return null; const v = { a, b };
  return trip.before ? (trip.after ? T('Before the lesson you said {a} and had it. After, you said {b} and still had it.', v) : T('Before the lesson you said {a} and had it. After, you said {b}, which was not it. One more look will help.', v)) : trip.after ? T('Before the lesson you guessed {a}, which was not it. After, you said {b} and got it.', v) : T('Before the lesson you guessed {a}. After, you said {b}. Not yet, and now you know which idea to look at.', v);
}
export const extraResults: { share?: (ctl: RaceCtl, trip: Trip, out: Settled) => HTMLElement | null; redraw?: () => void } = {};
/** After the beams: the "after" question, then the results. */
export function finish(ctl: RaceCtl, trip: Trip) {
  const out = settle(ctl, trip); if (trip.again) return results(ctl, trip, out);
  trip.room ??= newRoom(); const s = ctl.s, runs = [...trip.runs, ...ctl.runners.filter((r) => r.now && r.run!.d.length >= ctl.total && !trip.runs.some((x) => x.name === r.name)).map((r) => r.run!), out.run].slice(-7); remember({ id: trip.room, topic: trip.topic, title: trip.title, when: Date.now(), n: ctl.total, diff: s.diff, learner: s.learner, clock: s.hostClock ?? s.clock, quick: s.quick, seed: s.seed, order: s.order.map((q) => q.id), worm: s.worm?.id, runs, mine: runs.length - 1, ...(topicById(trip.topic) ? {} : { deck: trip.deck }), looked: trip.deck.looked, from: trip.from });
  if (trip.study && !trip.study.done) return studyAfter(trip, () => results(ctl, trip, out));
  // when the fix-it lap already brought this idea back, asking again would only repeat it
  const card = trip.deck.after.card, lap = ctl.me.lap.find((i) => s.order[i].card === card); if (lap !== undefined && ctl.me.log[lap].lap !== undefined) { trip.after = ctl.me.log[lap].lap; if (trip.after) mission('after'); const g = ctl.lapSaid[card]; if (g) trip.said = { ...trip.said, after: quoted(ctl.fixes[lap]!, g) }; return results(ctl, trip, out); }
  const box = h('div', { class: 'panel col' }), el = h('main', { class: 'lesson' }, box);
  box.append(h('h1', { class: 'cyan', style: 'font-size:1.05rem' }, T('One last thing. No score.')), quizOnce(trip.deck.after, (ok, guess) => {
    trip.after = ok; trip.said = { ...trip.said, after: quoted(trip.deck.after, guess) }; if (ok) mission('after'); fx(ok ? 'right' : 'soft'); const c = trip.deck.lesson.cards[trip.deck.after.card], fig = ok ? null : figure(trip.topic, trip.deck.after.card), next = btn(T('See the results'), () => results(ctl, trip, out), 'main big');
    box.replaceChildren(h('h2', { tabindex: '-1' }, ok ? T('You\'ve got it.') : T('Not yet. Here\'s that idea again.')), h('p', { class: 'say' }, ...rich(trip.deck.after.why)), ...(ok ? [] : [h('div', { class: 'note' }, ...rich(c.example)), ...(fig ? [fig.el] : []), h('div', { class: 'rule' }, ...rich(c.rule)), h('p', { class: 'dim' }, ...rich(c.whyTrue ?? c.why))]), next); fig?.done(); next.focus(); say(`${ok ? T('You\'ve got it.') : T('Not yet. Here\'s that idea again.')} ${spoken(trip.deck.after.why)}`);
  }));
  show('after', el, { scene: 'town', tune: 'town', focus: '.ask' });
}
export function results(ctl: RaceCtl, trip: Trip, out: Settled) {
  const k = scale(ctl.race), d = ctl.dist, n = ctl.total, p = ctl.me, sh = (x: number) => Math.round(x * k), topic = trip.title;
  const everyone = () => [{ name: S.name || T('You'), kind: 'you', eq: S.eq, d, hi: highlight(out.run, n), own: ctl.ownClock }, ...ctl.runners.filter((r) => r.kind !== 'best').map((r) => ({ name: r.name, kind: r.kind as string, eq: r.eq, d: sh(r.now ? r.now(n) : r.run!.d.at(-1)!), hi: r.now && r.run!.d.length < n ? (r.kind === 'away' ? T('Left early') : T('Still flying')) : highlight(r.run!, n), own: r.run?.own }))].sort((a, b) => b.d - a.d);
  const rows = h('tbody'), board = () => fill(rows, everyone().map((r) => h('tr', null, h('td', null, img(shipPic(r.eq, 66, 40), 'pix')), h('td', null, img(bannerPic(r.eq.banner), 'pix flag', 36, 20), h('b', null, r.name), r.kind !== 'you' && h('span', { class: 'tag' }, T(r.kind)), r.own && h('span', { class: 'tag' }, T('own clock')), h('div', { class: 'small dim' }, T(r.hi))), h('td', { class: 'num' }, h('b', { class: 'gold' }, String(r.d)), h('div', { class: 'small dim' }, T(zoneSaid(r.d))))))); board(); extraResults.redraw = board;
  const missed = p.log.map((l, i) => ({ l, i, q: ctl.questionAt(i) })).filter((x) => x.l.score < 100 && !x.l.flagged), ids = missed.map((x) => x.q.id).filter((x) => ctl.s.order.some((q) => q.id === x));
  const ideas = understood(ctl, trip.after === undefined ? undefined : { card: trip.deck.after.card, right: trip.after }).sort((a, b) => STATE[a.state].at - STATE[b.state].at), fixes = ideas.filter((x) => x.state === 'fixed').length, title = headline(ideas), card = (x: Understood) => trip.deck.lesson.cards[x.card];
  const crowd = fixes ? h('div', { class: 'crowd', 'aria-hidden': 'true' }, [...Array(innerWidth <= 760 ? 6 : 10).keys()].map((i) => img(folkPic(i % 12, 3), 'pix', 42, 42))) : null, yay = fixes ? h('p', { class: 'yay', 'aria-hidden': 'true' }, T('The town is cheering for you')) : null;
  const num = h('span', { class: 'huge num gold' }, String(stage.calm ? d : 0)), coins = h('span', { class: 'num' }, `+${stage.calm ? out.coins : 0}`), hero = h('div', { class: 'hero' }, yay, crowd, h('p', { class: 'cyan', style: 'font-weight:750' }, trip.again ? T('Practice flight done') : topic), h('h1', { class: fixes ? 'gold' : '' }, title));
  const table = h('section', { class: 'panel ideas', 'aria-label': T('What you understand now') }, h('h2', null, T('What you understand now')), h('ul', null, ideas.map((x) => { const qs = x.state === 'shaky' ? practice(ctl, x.card) : []; return h('li', { class: x.state }, h('b', { class: `state ${STATE[x.state].c}` }, T(STATE[x.state].name)), h('div', { class: 'grow' }, h('b', { 'data-own': '' }, ...rich(card(x).name)), h('div', { class: 'small dim' }, T(x.why, { n: x.n, m: x.m }))), qs.length > 0 && btn(T('Practice this'), () => flyThese(trip, qs), 'small', { 'aria-label': T('Practice this: {i}', { i: spoken(card(x).name) }) })); })), compare(trip) && h('p', { class: 'ba', 'data-own': '' }, ...rich(compare(trip)!)));
  const purse = h('span', { class: 'stat gold' }, img(coinPic(), 'pix', 22, 22), coins, ' ', T('coins'));
  const best = trip.again ? null : out.newBest ? (out.had === null ? T('First flight here. That\'s your best to beat.') : T('New best! {a} farther than before.', { a: sh(p.dist - out.had) })) : T('Your best here is {b}. You were {a} away.', { a: Math.max(0, sh((out.had ?? 0) - p.dist)), b: sh(out.had ?? 0) });
  const again = btn(T('Fly again'), () => { lobby({ ...trip, study: undefined, again: undefined, runs: trip.friends ? trip.runs : [], after: undefined, room: trip.friends ? trip.room : undefined }); }, 'main big');
  const el = h('main', { class: 'page results' }, hero, table, h('div', { class: 'row' }, again, extraResults.share && !trip.again && btn(T('Challenge a friend'), () => { const s = document.getElementById('share'); s?.scrollIntoView({ behavior: stage.calm ? 'auto' : 'smooth' }); s?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true }); }, ''), btn(T('Menu'), menu, 'ghost')),
    h('div', { class: 'two' },
      h('div', { class: 'panel col' }, h('h2', null, T('How far you flew')), h('div', null, num), h('p', { style: 'font-weight:800' }, T('You\'re {z}.', { z: T(zoneSaid(d)) })), best && h('p', null, best),
        h('div', { class: 'row' }, purse, h('span', { class: 'stat' }, `+${out.xp} XP`), ctl.s.diff !== 'easy' && h('span', { class: 'dim small' }, T('{d} pays x{n}', { d: T(DIFFICULTY[ctl.s.diff].name), n: DIFFICULTY[ctl.s.diff].coins }))), out.level.to > out.level.from && h('p', { class: 'gold', style: 'font-weight:800' }, T('Pilot level {n}!', { n: out.level.to })), missionNews.length > 0 && h('p', { class: 'mint' }, T('Mission done: {m}', { m: missionNews.splice(0).map((m) => T(m)).join(', ') })), out.brought > 0 && h('p', { class: 'mint' }, T('You brought back {n} from last time.', { n: out.brought })),
        out.suggest && h('div', { class: 'row' }, h('span', null, T(out.suggest.why)), btn(T('Try {d}?', { d: T(DIFFICULTY[out.suggest.diff].name) }), () => { S.set.diff = out.suggest!.diff; lobby({ ...trip, again: undefined, runs: [], friends: false, host: undefined, after: undefined }); }, 'small')), out.pace && h('div', { class: 'row' }, h('span', null, T(out.pace.why)), btn(T('Use the {c} clock', { c: out.pace.clock + 'x' }), () => { S.set.clock = out.pace!.clock; toast(T('Saved. You can change it in Settings.')); }, 'small'))),
      h('div', { class: 'panel' }, h('h2', null, everyone().length > 1 ? T('How far everyone got') : T('Your flight')), h('table', { class: 'table' }, rows))),
    missed.length > 0 && h('section', { class: 'panel col' }, h('div', { class: 'row' }, h('h2', { class: 'grow' }, T('What you missed')), ids.length > 0 && btn(T('Fly these again'), () => flyTwins(trip, ids), 'small'), btn(S.lessons.includes(trip.topic) ? T('See the lesson again') : T('See the lesson'), () => lesson({ ...trip, again: undefined, runs: [], friends: false, host: undefined, before: undefined, after: undefined }), 'small')), h('p', { class: 'dim small' }, T('These come back in later flights, after 1, 3, 7 and 14 days.')), missed.map(({ l, i, q }) => { const g = ctl.firstGuess[i]; return h('details', null, h('summary', null, h('span', null, ...rich(q.ask))), h('div', { class: 'col', style: 'gap:.4rem;padding:.2rem 0 .8rem' }, g !== undefined ? h('p', null, h('b', null, T('Your first guess: ')), ...rich(q.kind === 'expression' ? `[[${g}]]` : g), '. ', ...rich(mistakeWhy(q, g) ?? '')) : h('p', { class: 'dim' }, l.clues ? T('You got there with help.') : T('This one flew less than Hyperspeed.')), h('p', null, h('b', { class: 'mint' }, T('Answer') + ': '), ...rich(q.kind === 'expression' ? `[[${q.answer}]]` : q.answer)), h('ol', { style: 'margin:0;padding-left:1.4rem' }, q.steps.map((s) => h('li', null, ...rich(s)))), h('p', { class: 'small dim' }, T('From the notes: '), h('q', null, ...rich(q.source))))); })),
    extraResults.share && !trip.again ? h('section', { class: 'panel col', id: 'share' }, extraResults.share(ctl, trip, out)) : null);
  const racers = [{ id: 'me', name: '', kind: 'you' as const, eq: S.eq, dist: d }, ...ctl.runners.filter((r) => r.kind !== 'best').slice(0, 3).map((r) => ({ id: r.id, name: r.name, kind: r.kind, eq: r.eq, dist: sh(r.run?.d.at(-1) ?? 0) }))];
  let stop = () => {}; show('results', el, { focus: 'h1', leave: () => { stage.midF = 0.44; stop(); removeEventListener('resize', fit); } });
  const fit = () => { const r = hero.getBoundingClientRect(), n = innerWidth <= 760; stage.midF = n ? 0.44 : 0.66; stage.setView({ x: 0, y: 0, w: innerWidth, h: Math.max(180, r.height * (n ? 0.62 : 1)) }); }; stage.setMode('none'); stage.startRace(racers, 'me', d); fit();  addEventListener('resize', fit); music('race', zoneIndex(d)); const cheers = () => { if (screen !== 'results') return; hero.classList.add('fixed'); fx('level'); fx('cheer'); after(0.7, () => { if (screen === 'results') { stage.victory(); fx('cheer'); } }); after(1.5, () => { if (screen === 'results') fx('cheer'); }); };
  if (fixes) after(0.5, () => { if (screen === 'results') stage.repair(fixes, cheers); }); else after(1.15, () => { if (screen === 'results') stage.victory(); });
  if (!stage.calm) { let t = 0; stop = onFrame((_, dt) => { t += dt; const f = Math.min(1, t / 1.1), e = 1 - (1 - f) ** 3, c = Math.max(0, Math.min(1, (t - 0.9) / 0.8)); num.textContent = String(Math.round(d * e)); const was = coins.textContent; coins.textContent = `+${Math.round(out.coins * c)}`; if (was !== coins.textContent && Math.floor(t * 12) !== Math.floor((t - dt) * 12)) fx('coin'); if (t - dt < 0.75 && t >= 0.75 && out.coins && num.getBoundingClientRect().bottom < innerHeight) flyCoins(num, purse, Math.min(16, 4 + Math.round(out.coins / 12))); if (c >= 1) stop(); }); if (out.level.to > out.level.from) after(1.8, () => { fx('level'); toast(T('Pilot level {n}!', { n: out.level.to })); stage.spark(stage.px.W / 2, stage.px.H * 0.2, 160, [22, 23, 17, 12], 120, 40, 1.4, 2); }); }
  say(`${title} ${fixes ? T('Your ship is repaired, and the town is cheering.') : ''} ${ideas.map((x) => `${T(STATE[x.state].name)}: ${spoken(card(x).name)}.`).join(' ')} ${spoken(compare(trip) ?? '')} ${T('You flew {d}, {z}.', { d, z: T(zoneSaid(d)) })} ${best ?? ''}`); void pilotLevel;
}
