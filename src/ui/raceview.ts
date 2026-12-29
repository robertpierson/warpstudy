import type { Question } from '../types.ts';
import { soundButton, tool } from './pieces.ts';
import { cluePic, crewPic, img, shipPic, show, stage, toolPic, zonePic } from '../app.ts';
import { btn, fill, h, hush, plural, readAloud, reading, rich, say, spoken, talk } from './dom.ts';
import { answerBox, scratch, type Box } from './ask.ts';
import { T } from '../i18n.ts';
import { S, keep } from '../save.ts';
import { LEVELS, ZONES, T as RULE, zoneIndex, zoneSaid } from '../tuning.ts';
import { missed, scale } from '../engine.ts';
import { levelName, type RaceCtl, type Result, type Runner } from '../racectl.ts';
import type { Trip } from '../learn.ts';
import { after, onFrame } from '../time.ts';
import { fx, music } from '../audio.ts';
import { C } from '../render/palette.ts';
import { trailById } from '../render/trails.ts';
import { finish } from './results.ts';
import { exampleView } from './example.ts';
import { menu } from './menu.ts';
import type { Racer } from '../scene/stage.ts';
import { isWord, loadWords } from '../words.ts';

const CHEERS = ['Go, go, go!', 'Look at you fly!', 'Save me a seat!', 'That was slick!', 'Wave back!', 'Keep it burning!'];
export const liveHook: { start?: (ctl: RaceCtl, trip: Trip, redraw: () => void, cheer: (name: string, text: string) => void) => void; stop?: () => void; cheers?: () => HTMLElement | null } = {};
export const aiHook: { explain?: (ctl: RaceCtl, guess: string) => HTMLElement | null; flagged?: (topic: string, q: Question) => void } = {};
/** The race screen: scene on top, map bar under it, question at the bottom. */
/** Typed instead of an answer. It counts as asking for a clue, never as a wrong guess. */
const GENERIC = ['Not that one.', 'Not that one. Here\'s a clue.'];
const DUNNO = /^(\?+|idk|dunno|no idea|i (don'?t|do not) know|not sure|no s[eé]|ni idea)[.!?]*$/i;
export function raceView(ctl: RaceCtl, trip: Trip) { talk.lang = trip.deck.lang;
  const k = () => scale(ctl.race), me = 'me', solo = !trip.friends, narrow = () => innerWidth <= 760; let paused = false, viewing: string | null = null, over = false, box: Box | null = null, stopFrame = () => {}, lastClue = 0; void loadWords(); ctl.isWord = isWord; ctl.extraSpelling = S.set.spelling;
  const racers = (): Racer[] => { const list: Racer[] = [{ id: me, name: S.name || T('You'), kind: 'you', eq: S.eq, dist: ctl.dist }, ...ctl.runners.map((r) => ({ id: r.id, name: r.name, kind: r.kind, eq: r.eq, dist: ctl.shownAt(r) }))]; return list; };
  // ---- scene ----
  const labels = new Map<string, HTMLElement>(), offs = new Map<string, HTMLElement>(), signEls: HTMLElement[] = [], scene = h('div', { class: 'scene', 'aria-hidden': 'true' }), nextZone = h('div', { class: 'nextz num' });
  const tools = h('div', { class: 'bartop' }), clockBar = h('i'), clockNum = h('span', { class: 'num' }), clockEl = h('div', { class: 'clock', 'aria-hidden': 'true' }, clockBar);
  const map = h('div', { class: 'map', role: 'group', 'aria-label': T('Map bar, from Earth to the edge of the universe') }), track = h('div', { class: 'track' }), done = h('b'), inn = h('div', { class: 'in' }), q = h('section', { class: 'q', 'aria-label': T('Question') }, inn), minis = new Map<string, HTMLButtonElement>(), cardSlot = h('div');
  const root = h('main', { class: 'race' }, h('h1', { class: 'sr' }, trip.title), h('div', { class: 'scene-wrap', style: 'position:relative;min-height:0' }, scene, tools), h('div', { style: 'position:relative' }, map, cardSlot), q);
  ZONES.forEach((z, i) => track.append(h('div', { class: 'zone', style: `left:${i * 10}%`, 'data-z': i }, img(zonePic(i), 'pix', 18, 18), h('span', null, T(i === 7 ? 'Galaxy edge' : i === 10 ? 'The edge' : z.name))))); track.prepend(h('div', { class: 'rail' }, done)); map.append(track);
  const kindText = (r: { kind: string }) => (r.kind === 'you' ? T('live') : r.kind === 'best' ? T('your recorded best') : T(r.kind));
  const seat = (r: Racer) => {
    const b = h('button', { type: 'button', class: `mini ${r.id === me ? 'me' : ''}`, onclick: () => lookAt(r.id) }, img(shipPic(r.eq, 44, 26, r.kind === 'best'), 'pix', 44, 26), h('span', null, r.name)); minis.set(r.id, b); track.append(b);
    const l = h('div', { class: `lane num ${r.id === me ? 'me' : ''}` }), o = h('div', { class: 'off num' }); labels.set(r.id, l); offs.set(r.id, o); scene.append(l, o);
  };
  racers().forEach(seat);
  /** Live pilots can come and go while you fly. */
  function crew() { const now = racers(); for (const r of now) if (!minis.has(r.id)) { seat(r); stage.join(r); } for (const id of [...minis.keys()]) if (!now.some((r) => r.id === id)) { if (viewing === id) back(); stage.part(id); minis.get(id)!.remove(); minis.delete(id); for (const m of [labels, offs]) { m.get(id)!.remove(); m.delete(id); } } sync(); }
  scene.append(nextZone);
  const place = (id: string) => 1 + racers().filter((r) => r.kind !== 'best' && r.dist > racers().find((x) => x.id === id)!.dist).length;
  let marks: HTMLElement[] = [];
  function drawMap() {
    const list = racers(), w = track.clientWidth || 300, seat: { x: number; row: number }[] = []; done.style.width = `${Math.min(100, ctl.dist / 10)}%`;
    for (const r of [...list].sort((a, b) => a.dist - b.dist)) { const x = (Math.min(1000, r.dist) / 1000) * w; let row = 0; while (seat.some((s) => s.row === row && Math.abs(s.x - x) < 62) && row < 2) row++; seat.push({ x, row }); const b = minis.get(r.id)!; b.style.left = `${x}px`; const tag = b.lastElementChild as HTMLElement, spare = tag.offsetWidth / 2 - 18; tag.style.translate = `${Math.max(0, spare - x) - Math.max(0, spare - (w - x))}px`; b.style.bottom = `${27 + row * 33}px`; b.style.zIndex = r.id === me ? '3' : '2'; b.setAttribute('aria-label', T('{who}, {kind}, at {d}, {z}. See this ship.', { who: r.name, kind: kindText(r), d: r.dist, z: T(zoneSaid(r.dist)) })); }
    map.style.height = `${(narrow() ? 94 : 98) + Math.max(0, ...seat.map((s) => s.row)) * 24}px`; const z = zoneIndex(ctl.dist); track.querySelectorAll<HTMLElement>('.zone').forEach((e, i) => { e.classList.toggle('now', i === z); e.classList.toggle('next', i === Math.min(10, z + 1)); });
    marks.forEach((m) => m.remove()); marks = []; stage.marks = []; const add = (d: number, color: string, cls: string, title: string, c: number) => { if (d <= 0) return; const m = h('i', { class: 'mark ' + cls, style: `left:${Math.min(100, d / 10)}%;background:${color}`, title }); track.append(m); marks.push(m); stage.marks.push({ v: d, c }); };
    if (!S.set.fewer) { let sum = 0; ctl.me.log.forEach((l, i) => { const at = sum; sum += l.score; if (l.callHit || l.power.length || l.tail || l.worm) add(Math.round(sum * k()), 'var(--cyan)', '', T('Skill move used here'), C.cyan); if (missed(l) && !l.worm && l.lap === undefined && ctl.fixes[i]) add(Math.round(at * k()), 'var(--rose)', 'glow', T('This idea comes back in the fix-it lap'), C.rose); }); for (const r of ctl.runners) if (r.run) add(Math.round(r.run.d[r.run.d.length - 1] * k()), r.kind === 'best' ? 'var(--mint)' : 'var(--gold)', 'best', r.kind === 'best' ? T('Your best') : T('{who}\'s finish', { who: r.name }), r.kind === 'best' ? C.mint : C.gold); }
  }
  function lookAt(id: string) {
    if (viewing === id || id === me) return back(id === me ? minis.get(me) : minis.get(id)); viewing = id; stage.focus = id; const r = racers().find((x) => x.id === id)!, run = ctl.runners.find((x) => x.id === id) as Runner; if (solo) ctl.hold('card', true); fx('tap');
    const c = h('div', { class: 'card', role: 'dialog', 'aria-label': r.name }, h('div', { class: 'row' }, img(shipPic(r.eq, 66, 38, r.kind === 'best'), 'pix', 66, 38), h('b', { style: 'font-size:1.15rem' }, r.name), h('span', { class: 'tag' }, kindText(r)), run.run?.own && h('span', { class: 'tag' }, T('own clock'))),
      h('div', null, h('b', { class: 'gold num' }, String(r.dist)), ' ', T(zoneSaid(r.dist)), r.kind !== 'best' && `, ${T('place {n}', { n: place(id) })}`), h('div', { class: 'small dim' }, T('Question {a} of {b}', { a: Math.min(ctl.total, ctl.me.q + 1), b: ctl.total }), r.kind !== 'best' ? `. ${T('Last jump')}: ${lastJump(run)}` : ''), btn(T('Back to me'), () => back(minis.get(id)), 'small'));
    c.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); back(minis.get(id)); } }); cardSlot.replaceChildren(c); c.querySelector('button')!.focus(); say(`${r.name}, ${kindText(r)}. ${r.dist}, ${T(zoneSaid(r.dist))}.`);
  }
  const lastJump = (r: Runner) => { const n = ctl.me.q, d = Math.round((ctl.runnerAt(r, n) - ctl.runnerAt(r, n - 1)) / 1); const lv = LEVELS.findIndex((l) => d >= l.points); return n ? `${T(LEVELS[lv < 0 ? 3 : lv].name)}, ${Math.round(d * k())}` : T('at the start line'); };
  function back(to?: HTMLElement) { if (!viewing) { if (to === minis.get(me)) say(T('You are at {d}, {z}.', { d: ctl.dist, z: T(zoneSaid(ctl.dist)) })); return; } viewing = null; stage.focus = me; ctl.hold('card', false); cardSlot.replaceChildren(); to?.focus(); }
  function call(text: string, cls = 'zonecall') { scene.querySelectorAll('.' + cls.split(' ')[0]).forEach((x) => x.remove()); const e = h('div', { class: cls }, text); scene.append(e); after(cls === 'zonecall' ? 2.1 : 1.3, () => e.remove()); return e; }
  /** Ideas the black hole holds: missed in this race and not pulled back out yet. */
  const held = () => { const back = new Set<number>(), gone = new Set<number>(); ctl.me.log.forEach((l, i) => { const c = ctl.questionAt(i).card; if (l.lap) back.add(c); else if (!l.worm && missed(l) && ctl.fixes[i]) gone.add(c); }); return [...gone].filter((c) => !back.has(c)).length; };
  function sync(first = false) { stage.near = ctl.me.q >= ctl.total; stage.eat(held()); for (const r of racers()) { const l = stage.lane(r.id); if (l && r.id !== me) l.dist = r.dist; } if (first) return; drawMap(); hide(); }
  /** Upright phones show you and the three nearest. */
  function hide() { const near = ctl.runners.map((r) => ({ id: r.id, gap: Math.abs(ctl.shownAt(r) - ctl.dist) })).sort((a, b) => a.gap - b.gap), max = root.classList.contains('kb') ? 0 : narrow() ? 3 : 6; near.forEach((n, i) => { const l = stage.lane(n.id); if (l) l.hidden = i >= max; }); }
  // ---- question panel ----
  let clueBox = h('div', { class: 'col', style: 'gap:.4rem' }), fb = h('p', { class: 'fb' }), worthEl = h('div', { class: 'worth' }), acts = h('div', { class: 'row' }), readyBtn: HTMLElement | null = null;
  const pts = (n: number) => String(Math.round(n * k()));
  function draw(focus = true) {
    hush(); box = null; readyBtn = null; if (over) return; q.scrollTop = 0;
    if (ctl.reveal) return setRoom(false), drawReveal(ctl.reveal);
    if (ctl.me.done) return end();
    if (ctl.offered) return drawWorm();
    ctl.startClock(); setRoom(ctl.example); if (ctl.example) return drawExample();
    const Q = ctl.q, m = ctl.me, lap = ctl.lapAt >= 0; lastClue = 0; clueBox = h('div', { class: 'col', style: 'gap:.4rem' }); fb = h('p', { class: 'fb' }); worthEl = h('div', { class: 'worth num' }); acts = h('div', { class: 'row' });
    box = answerBox(Q, ctl.perm, (s) => { if (!DUNNO.test(s.trim())) return settle(ctl.answer(s), s); box!.clear(); if (!ctl.can.clue) return settle(ctl.giveUp(), ''); settle({ ...ctl.clue(), say: 'Fair enough. Here\'s a clue.' }, ''); }, (i) => settle(ctl.choose(i), Q.choices![i]));
    const head = lap ? T('In the black hole: {a} of {b}', { a: m.q - ctl.total + 1, b: m.lap.length }) : m.worm ? T('Wormhole: one try') : T('Question {a} of {b}', { a: m.q + 1, b: ctl.total }), text = h('h2', { class: 'qtext', tabindex: '-1' }, ...rich(Q.ask));
    fill(inn, h('div', { class: 'qhead' }, h('span', null, head), clockNum), clockEl, lap && h('p', { class: 'mint', style: 'font-weight:750', 'data-own': '' }, ...rich(trip.deck.lesson.cards[Q.card]?.name ?? '')), text, S.set.learner === 'early' && btn([img(toolPic('read'), 'pix', 24, 24), T('Read it to me')], toggleRead, 'readbig'), worthEl, m.ex ? h('details', { class: 'pads' }, h('summary', null, T('Your clues')), clueBox) : clueBox, fb, box.el, acts, scratch());
    if (S.set.ready && ctl.clock.total && S.set.clock !== 'off') { readyBtn = btn(T('Ready, start my clock'), () => { ctl.readyClock(); readyBtn?.remove(); readyBtn = null; box?.focus(); }, 'small'); acts.before(readyBtn); }
    refresh(); tickText(); if (focus) text.focus({ preventScroll: true }); if (S.set.read) readIt(); else if (m.q) say(`${head}. ${worthEl.textContent}`);
  }
  function refresh() {
    const m = ctl.me, Q = ctl.q, can = ctl.can, next = Math.min(3, m.level + 1);
    worthEl.replaceChildren(ctl.lapAt >= 0 ? (ctl.points ? T('New facts, one try. Right wins back {n}. A miss costs nothing.', { n: ctl.points }) : T('New facts, one try. You lost no distance on this one, so it is just for you.')) : m.worm ? T('Right flies {a}. A miss flies {b}.', { a: pts(180), b: pts(30) }) : `${T(levelName(m))}: ${T('a right answer flies {n}', { n: pts(LEVELS[m.level].points + (m.called ? RULE.callBonus : 0)) })}${m.called ? ' ' + T('(called)') : ''}`);
    for (let i = lastClue; i < m.clues; i++) clueBox.append(h('div', { class: 'clue' }, img(cluePic(), 'pix', 32, 26), h('div', null, h('b', { class: 'cyan' }, T('Clue {n}', { n: i + 1 }) + ': '), ...rich(Q.clues[i]) as Node[]))); lastClue = m.clues;
    box?.cross(m.crossed); acts.replaceChildren(...[
      can.clue && btn(T('Clue, then {n}', { n: pts(LEVELS[next].points) }), () => settle(ctl.clue(), ''), 'small'),
      !can.clue && !ctl.reveal && !ctl.offered && btn(m.ex || ctl.single ? T('Show me how') : T('Show me an example'), () => settle(ctl.giveUp(), ''), 'small'),
      m.ex && btn(T('See the example again'), () => { ctl.openExample(); draw(); }, 'small ghost'),
      can.scout && btn(T('Use Scout: free clue'), () => settle(ctl.scout(), ''), 'small'),
      can.call && btn(T('Call it: +{n}', { n: pts(20) }), () => { ctl.call(); fx('notice'); refresh(); say(T('Called. Right on the first try adds {n}. A miss drops one extra level.', { n: pts(20) })); box?.focus(); }, 'small', { title: T('Say you are sure. Right first try adds {n}. A miss drops one extra level.', { n: pts(20) }) }),
      m.shield && h('span', { class: 'tag cyan' }, T('Shield ready')), m.called && h('span', { class: 'tag gold' }, T('Called: right on the first try adds {n}', { n: pts(20) }))].filter((x): x is HTMLElement => !!x));
  }
  /** An example needs more room to read, so the view gets smaller while it is open. */
  const setRoom = (on: boolean) => { if (root.classList.contains('ex') !== on) { root.classList.toggle('ex', on); setTimeout(fit, 20); } };
  let exText: (() => string) | null = null;
  /** The question waits while a solved one like it is on screen. */
  function drawExample(lead = '', first = false) {
    hush(); box = null; q.scrollTop = 0; setRoom(true); const v = exampleView(trip.topic, trip.deck, ctl.q, lead, () => { exText = null; ctl.closeExample(); fx('tap'); draw(); fb.replaceChildren(T('Your question again. Use what you just saw.')); say(`${T('Your question again. Use what you just saw.')} ${spoken(ctl.q.ask)}`); save(); }, !first);
    exText = v.text; fill(inn, v.el); tickText(); v.el.querySelector<HTMLElement>('.qtext')!.focus({ preventScroll: true }); if (S.set.read) readAloud(v.text()); else say(v.text());
  }
  /** "What went wrong?" It costs nothing, and the real reason comes after any pick. */
  function drawWhy(r: Result, guess: string, ask: { real: string; picks: string[] }) {
    hush(); box = null; q.scrollTop = 0; const shield = ctl.me.power.at(-1) === 'shield' ? ' ' + T('Your Shield kept your level.') : '', head = h('h2', { class: 'qtext', tabindex: '-1' }, T('What went wrong?')), said = `${T('Your guess: ')}${spoken(ctl.q.kind === 'expression' ? `[[${guess}]]` : guess)}`, out = h('div', { class: 'col' }), own = (s: string) => h('span', { 'data-own': '' }, s);
    const bs = ask.picks.map((p) => btn(own(p), () => {
      if (exText !== text) return; const hit = p === ask.real; bs.forEach((b, i) => { b.setAttribute('aria-disabled', 'true'); b.classList.toggle('yes', ask.picks[i] === ask.real); b.classList.toggle('gone', ask.picks[i] !== ask.real); });
      const lead = hit ? T('Yes, you found it.') : T('This is what happened:'), go = btn(T('Back to my question'), () => { exText = null; ctl.hold('why', false); fx('tap'); draw(); fb.replaceChildren(...rich(T(r.say), T(r.say) !== r.say) as Node[]); say(`${T('Clue {n}', { n: ctl.me.clues })}: ${spoken(ctl.q.clues[ctl.me.clues - 1] ?? '')} ${T('A right answer now flies {n}.', { n: pts(LEVELS[ctl.me.level].points) })}`); }, 'main big', { 'data-back': '' });
      out.replaceChildren(h('div', { class: 'note' }, h('p', null, h('b', { class: hit ? 'mint' : 'cyan' }, lead + ' '), hit ? '' : own(ask.real + '.')), h('p', null, own(spoken(r.say)))), go); fx(hit ? 'level' : 'clue'); said2 = `${lead} ${hit ? '' : ask.real + '.'} ${spoken(r.say)}`; say(said2); go.focus({ preventScroll: true }); go.scrollIntoView({ block: 'nearest' });
    }));
    let said2 = `${said}. ${T('What went wrong?')} ${ask.picks.join('. ')}. ${T('Just for you. It costs nothing.')}${shield}`; const text = () => said2; exText = text;
    fill(inn, h('div', { class: 'col why' }, h('div', { class: 'qhead' }, h('span', null, T('Clock stopped. Take your time.'))), h('p', { class: 'dim small', 'data-own': '' }, ...rich(ctl.q.ask)), h('p', null, T('Your guess: '), h('b', { 'data-own': '' }, rich(ctl.q.kind === 'expression' ? `[[${guess}]]` : guess))), head, h('p', { class: 'dim small' }, T('Just for you. It costs nothing.') + shield), h('div', { class: 'choices', role: 'group', 'aria-label': T('What went wrong?') }, bs), out));
    tickText(); head.focus({ preventScroll: true }); if (S.set.read) readAloud(said2); else say(said2);
  }
  const where = () => T('You\'re at {d}, {z}.', { d: ctl.dist, z: T(zoneSaid(ctl.dist)) }), others = () => ctl.runners.filter((r) => r.kind !== 'best').slice(0, 3).map((r) => T('{who}, {kind}, is at {d}.', { who: r.name, kind: T(r.kind), d: ctl.shownAt(r) })).join(' ');
  function settle(r: Result, guess: string) {
    if (ctl.reveal || r.v === 'again') { if (r.v === 'again') { if (r.say) { fb.textContent = T(r.say); say(T(r.say)); fx('notice'); } return; } }
    if (r.example) { fx('fold'); save(); return drawExample(r.v === 'wrong' && !GENERIC.includes(r.say) ? T(r.say) : '', true); }
    const ask = S.set.reasons ? ctl.askWhy(r, guess) : null; if (ask) { stage.wobble(me); fx('soft'); save(); return drawWhy(r, guess, ask); }
    if (!r.reveal) {
      if (r.v === 'wrong' || r.v === 'time') { stage.wobble(me); fx('soft'); } else if (r.v === 'help') fx('clue'); const shielded = ctl.me.power.at(-1) === 'shield' && r.v !== 'help'; if (shielded) sparkMe([C.cyan, C.ice, C.white], 34);
      fb.replaceChildren(...rich(T(r.say), T(r.say) !== r.say) as Node[], shielded ? ' ' + T('Your Shield kept your level.') : ''); const ai = r.v === 'wrong' ? aiHook.explain?.(ctl, guess) : null; if (ai) fb.append(' ', ai); refresh();
      say([spoken(T(r.say)), shielded ? T('Your Shield kept your level.') : '', T('Clue {n}', { n: ctl.me.clues }) + ': ' + spoken(ctl.q.clues[ctl.me.clues - 1] ?? ''), T('A right answer now flies {n}.', { n: pts(LEVELS[ctl.me.level].points) })].filter(Boolean).join(' ')); save(); if (r.v === 'wrong' && ctl.q.kind !== 'choice') box?.clear(); box?.focus(); return;
    }
    // finished this question
    const l = r.log!, won = r.v === 'right', was = racers().map((x) => ({ id: x.id, d: stage.lane(x.id)?.dist ?? 0 })), meWas = stage.lane(me)?.dist ?? 0; save();
    scene.querySelector('.first')?.remove(); if (won) { const lapped = l.lap !== undefined; fx('right'); stage.surge(me, ctl.dist, lapped ? 1 : l.worm ? 1.2 : l.base / 100, l.callHit && !lapped); if (lapped) { sparkMe([C.gold, C.mint, C.white], 90); fx('level'); } if (l.worm && !lapped) { sparkMe([C.violet, C.cyan, C.pink, C.white], 120); stage.tunnel(); } } else { stage.wobble(me); fx('soft'); const x = stage.lane(me); if (x) x.dist = ctl.dist; }
    sync(); for (const x of was) if (x.id !== me && x.d >= meWas && x.d > 0 && ctl.dist > ctl.shownAt(ctl.runners.find((y) => y.id === x.id)!)) { fx('gust'); stage.gust(x.id); }
    if (r.gained && !S.set.fewer) { const g = call(`+${r.gained}`, 'gain num'); g.style.left = innerWidth < 700 ? '42%' : '30%'; g.style.top = innerWidth < 700 ? '13%' : '20%'; }
    draw(); if (l.lap !== undefined) return say([won ? T('Pulled it out!') : T('Here\'s how it works.'), r.gained ? T('You flew {n}.', { n: r.gained }) : '', spoken(ctl.q.why), where()].filter(Boolean).join(' ')); const clueText = l.clues ? T(l.clues === 1 ? 'with one clue' : 'with {n} clues', { n: l.clues }) : ''; say([won ? T('Right') + (clueText ? ', ' + clueText : '') + '.' : T('Here\'s how it works.'), l.callHit ? T('You called it.') : '', l.tail ? T('Tailwind pushed you farther.') : '', T('You flew {n}.', { n: r.gained }), spoken(r.say === ctl.q.why ? r.say : ctl.q.why), where(), others(), offering() ? T('Two clean answers in a row. Pick one:') : ''].filter(Boolean).join(' '));
  }
  const sparkMe = (cols: number[], n: number) => { const l = stage.lane(me); if (l) stage.spark(l.view.pose.x, l.view.pose.y, n, cols, 90, 0, 0.8, 2); };
  /** A power is no use once the last ordinary question is behind you. */
  const offering = () => ctl.me.offer && ctl.me.q < ctl.total;
  function drawReveal(r: Result) {
    const Q = ctl.q, l = r.log!, won = r.v === 'right', lapped = l.lap !== undefined, next = btn(ctl.me.done ? T('Finish the race') : ctl.me.q === ctl.total ? T('Fly into the black hole') : T('Next question'), () => { ctl.next(); drawMap(); draw(); }, 'main big', { 'data-next': '' });
    const title = won ? (l.lap ? T('Pulled it out!') : l.ex ? T('You got it') : l.worm ? T('Through the Wormhole!') : l.callHit ? T('Called it!') : l.clean ? T('Clean answer') : T('Right')) : T('Here\'s how it works');
    const offer = offering() ? h('div', { class: 'note col', style: 'gap:.4rem' }, h('b', null, T('Two clean answers in a row. Pick one:')), h('div', { class: 'row' }, (['shield', 'scout'] as const).filter((p) => !ctl.me[p]).map((p) => btn(p === 'shield' ? T('Shield: your next miss keeps your level') : T('Scout: a clue that keeps your level'), () => { ctl.pick(p); fx('level'); sparkMe(p === 'shield' ? [C.cyan, C.ice] : [C.gold, C.butter], 40); save(); offer!.replaceChildren(h('b', { class: 'mint' }, p === 'shield' ? T('Shield ready') : T('Scout ready'))); say(p === 'shield' ? T('Shield ready') : T('Scout ready')); next.focus(); }, 'small')))) : null;
    const flagBtn = !ctl.me.flagUsed && !l.flagged ? btn(T('This question is wrong'), () => { const g = ctl.flag(); const id = `${trip.topic}/${Q.id}`; if (!S.retired.includes(id)) S.retired.push(id); save(); aiHook.flagged?.(trip.topic, Q); const x = stage.lane(me); if (x) x.dist = ctl.dist; drawMap(); more.replaceChildren(h('p', { class: 'mint' }, T('Thanks. It won\'t come up again.') + (g > 0 ? ' ' + T('You move up {n}.', { n: g }) : ''))); say(more.textContent ?? ''); next.focus(); }, 'small ghost') : null;
    const more = h('div', { class: 'col', style: 'gap:.4rem' }, flagBtn);
    fill(inn, h('div', { class: 'qhead' }, h('span', { class: won ? 'mint' : 'gold', style: 'font-size:1.25rem' }, title), (r.gained || !lapped) && h('span', { class: 'gold num', style: 'font-size:1.25rem' }, `+${r.gained}`)), h('p', { class: 'dim small' }, ...rich(Q.ask)),
      h('p', { class: 'qtext', tabindex: '-1' }, ...(won && Q.kind !== 'expression' ? [] : [T('Answer') + ': ', ...rich(Q.kind === 'expression' ? `[[${Q.answer}]]` : Q.answer), '. ']), ...rich(Q.why)), l.tail && !lapped && h('p', { class: 'cyan' }, T('Tailwind: you were far behind, so this one flew 50% farther.')), lapped && h('p', { class: won ? 'mint' : 'cyan' }, won ? T('It let go. You missed this idea before, and now you got it with new facts.') : T('Nothing lost. You can practice this idea right after the race.')), !lapped && !l.worm && missed(l) && ctl.fixes[ctl.me.log.indexOf(l)] && ctl.me.q < ctl.total && h('p', { class: 'cyan' }, T('The black hole ate this idea. You can take it back at the end.')), ctl.me.q === ctl.total && !ctl.me.done && h('p', { class: 'mint' }, ctl.me.lap.length > 1 ? T('The black hole ate {n} ideas. Fly in and take them back.', { n: ctl.me.lap.length }) : T('The black hole ate one idea. Fly in and take it back.')), l.ex && !lapped && h('p', { class: 'cyan' }, won ? T('You saw how it works, then solved your own.') : T('This one is hard, and you stayed with it. Here is every step for yours.')), !won && r.v === 'wrong' && r.say && !GENERIC.includes(r.say) && r.say !== Q.why && h('p', null, h('b', null, T('Your guess: ')), ...rich(T(r.say), T(r.say) !== r.say)), h('div', { class: 'row after' }, next, offer), liveHook.cheers?.(),
      h('details', { open: !won }, h('summary', null, T('Every step')), h('ol', { style: 'margin:.2rem 0 .6rem;padding-left:1.4rem' }, Q.steps.map((s) => h('li', null, ...rich(s)))), h('p', { class: 'small dim' }, T('From the notes: '), h('q', null, ...rich(Q.source))), more));
    (offer ? offer.querySelector('button') : next)?.focus({ preventScroll: true });
    if (S.set.auto && won && !offer && !ctl.me.done) setTimeout(() => { if (next.isConnected && !paused) next.click(); }, 3500);
  }
  function drawWorm() {
    const go = (yes: boolean) => { ctl.worm(yes); if (yes) { fx('roll'); stage.tunnel(); } save(); draw(); };
    fill(inn, h('div', { class: 'qhead' }, T('Question {a} of {b}', { a: ctl.me.q + 1, b: ctl.total })), h('h2', { class: 'qtext', tabindex: '-1' }, T('A Wormhole opens. Take it?')), h('p', null, T('One much harder question, one try, no clues. Right flies {a}. A miss flies {b}.', { a: pts(180), b: pts(30) })), h('div', { class: 'row' }, btn(T('Take the Wormhole'), () => go(true), 'big'), btn(T('Normal question, up to {n}', { n: pts(100) }), () => go(false), 'big ghost')));
    inn.querySelector<HTMLElement>('.qtext')!.focus({ preventScroll: true }); fx('zone');
  }
  // ---- clock, pause, reading ----
  function tickText() { const c = ctl.clock, hidden = c.off || ctl.reveal || ctl.offered; clockEl.style.visibility = hidden ? 'hidden' : ''; clockBar.style.width = `${(c.left / c.total) * 100}%`; const s = Math.ceil(c.left), t = c.off ? T('Clock off') : c.stops.length ? T('Clock stopped') : s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : T('{n} seconds', { n: s }); if (clockNum.textContent !== t) clockNum.textContent = t; }
  function toggleRead() { if (reading.on) { hush(); ctl.hold('reading', false); } else readIt(); }
  function readIt() { const Q = ctl.q; if (exText) return void readAloud(exText()); if (ctl.reveal || ctl.offered) return void (ctl.reveal ? readAloud(`${Q.why} ${Q.steps.join('. ')}`) : readAloud(T('A Wormhole opens. Take it?'), undefined, S.set.lang)); ctl.hold('reading', true); const text = `${Q.ask} ${(ctl.perm.length ? ctl.perm.map((i) => Q.choices![i]) : []).join('. ')}`; if (!readAloud(text, () => ctl.hold('reading', false))) ctl.hold('reading', false); }
  function pause(on: boolean) { if (over || on === paused) return; paused = on; ctl.hold('pause', on); if (on) { hush(); scene.querySelectorAll('.zonecall').forEach((x) => x.remove()); } const v = root.querySelector('.pauseveil'); v?.remove(); q.style.position = 'relative'; for (const e of [inn]) e.inert = on; if (on) { const b = btn(T('Keep flying'), () => pause(false), 'main big'); q.append(h('div', { class: 'pauseveil' }, h('div', { class: 'col center' }, h('h2', null, T('Paused')), h('p', { class: 'dim' }, T('The question is hidden and the clock has stopped. Your race is saved.')), h('div', { class: 'row', style: 'justify-content:center' }, b, btn(T('Save and leave'), leaveRace, 'ghost'))))); b.focus(); } else { (box || exText ? inn.querySelector<HTMLElement>('.qtext') : inn.querySelector<HTMLElement>('[data-next]'))?.focus(); } }
  tools.append(btn(tool(toolPic('read'), T('Read it')), toggleRead, 'small ghost', { 'aria-label': T('Read it to me') }), soundButton(), btn(tool(toolPic('pause'), T('Pause')), () => pause(true), 'small ghost', { 'aria-label': T('Pause') }));
  const leaveRace = () => { save(); menu(); };
  function save() { if (!over) { S.resume = { ...ctl.resume(), before: trip.before, said: trip.said, guess: trip.guess, deck: S.decks[trip.topic] || !trip.topic.startsWith('deck-') ? undefined : trip.deck, others: trip.runs, room: trip.room, from: trip.from, host: trip.host }; keep(); } }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { if (viewing) back(minis.get(viewing)); else pause(!paused); } }, onHide = () => { ctl.hold('hidden', document.hidden); if (document.hidden) hush(); };
  // ---- the end ----
  function end() {
    if (over) return; over = true; liveHook.stop?.(); back(); root.classList.add('over'); scene.querySelectorAll('.zonecall').forEach((x) => x.remove()); const top = ctl.dist >= 1000; q.replaceChildren(); let left = false; const go = () => { if (left) return; left = true; removeEventListener('keydown', skip, true); finish(ctl, trip); }, skip = (e: KeyboardEvent) => { if (e.key !== 'Tab') { e.preventDefault(); go(); } };
    for (const r of racers()) { const l = stage.lane(r.id); if (l) l.dist = r.dist; } setTimeout(fit, 30); drawMap(); const text = top ? T('You\'ve reached the edge of the universe.') : T('You flew {d}, {z}.', { d: ctl.dist, z: T(zoneSaid(ctl.dist)) });
    const msg = h('div', { class: 'endcall' }, h('p', null, text), btn(T('See the results'), go, 'main')); say(text); addEventListener('keydown', skip, true); music(top ? 'off' : 'race', zoneIndex(ctl.dist));
    after(stage.calm ? 0.1 : 0.9, () => { if (top) { stage.openEdge(); stage.onEnd = () => { root.append(msg); after(3.2, go); }; } else { fx('beam', ctl.dist / 1000); stage.fireBeams(); msg.append(h('p', { class: 'hint' }, T('Finish lights: the longer the light, the farther you flew.'))); root.append(msg); after(3, go); } });
  }
  // ---- wiring ----
  function fit() { const r = scene.getBoundingClientRect(); stage.setView({ x: r.left, y: r.top, w: r.width, h: r.height }); hide(); drawMap(); }
  const vv = window.visualViewport, onVV = () => { const kb = !!vv && narrow() && innerHeight > 0 && (vv.height < screen0 * 0.72) && document.activeElement?.tagName === 'INPUT'; if (kb !== root.classList.contains('kb')) { root.classList.toggle('kb', kb); setTimeout(fit, 20); } }; let screen0 = Math.max(innerHeight, vv?.height ?? 0);
  const ro = new ResizeObserver(() => fit());
  stage.onZone = (z) => { music('race', z); if (over) return; call(T(ZONES[z].name)); if (z > 0 && solo && !stage.calm) { const i = z + S.races, c = h('div', { class: 'cheer' }, img(crewPic(i, 3), 'pix', 42, 42), h('span', null, T(CHEERS[z % CHEERS.length]))); scene.querySelector('.cheer')?.remove(); scene.append(c); fx('cheer'); after(2, () => c.remove()); } };
  stage.onSpots = (spots, signs) => {
    const w = scene.clientWidth, r = scene.getBoundingClientRect();
    for (const s of spots) { const l = labels.get(s.id)!, o = offs.get(s.id)!, mine = s.id === me, rc = mine ? null : ctl.runners.find((x) => x.id === s.id); l.style.display = s.hidden || s.side ? 'none' : ''; o.style.display = !s.hidden && s.side ? '' : 'none'; if (s.hidden) continue; const d = Math.round(s.dist), name = mine ? S.name || T('You') : rc!.name, tag = mine || rc!.kind === 'best' ? '' : `, ${T(rc!.kind)}${rc!.run?.own ? ', ' + T('own clock') : ''}`, t = `${name}${tag} ${d}`;
      if (!s.side) { if (l.textContent !== t) l.textContent = t; l.style.transform = `translate(${Math.round(Math.max(0, Math.min(w - 160, mine ? 0 : s.x - r.left - 60)))}px,${Math.round(s.y - r.top + 3)}px)`; } else { const a = mine ? (s.side > 0 ? `${name} ▶` : `◀ ${name}`) : s.side > 0 ? `${name} ${T('ahead')} ${s.gap} ▶` : `◀ ${name} ${T('behind')} ${-s.gap}`; if (o.textContent !== a) o.textContent = a; o.className = `off num ${s.side < 0 ? 'l' : ''}`; o.style.transform = `translateY(${Math.round(Math.min(s.y - r.top + s.h * 0.4, r.height - (s.side < 0 ? 76 : 52) - (narrow() ? 62 : 0)))}px)`; } }
    const list = S.set.fewer ? signs.filter((s) => s.v % 100 === 0) : signs; while (signEls.length < list.length) { const e = h('div', { class: 'sign num' }); signEls.push(e); scene.append(e); }
    signEls.forEach((e, i) => { const s = list[i]; e.style.display = s ? '' : 'none'; if (!s) return; const z = s.v % 100 === 0; e.className = `sign num ${z ? 'z' : ''}`; const t = z ? T(ZONES[s.v / 100].name) + ' ' + s.v : String(s.v); if (e.textContent !== t) e.textContent = t; e.style.transform = `translateX(${Math.round(s.x * stage.px.k - r.left + 4)}px)`; });
    const nz = zoneIndex(ctl.dist) + 1, t = nz <= 10 && !over ? T('{z} in {n}', { z: T(ZONES[nz].name), n: nz * 100 - ctl.dist }) : ''; if (nextZone.textContent !== t) nextZone.textContent = t;
  };
  show('race', root, { tune: 'race', focus: false, leave: () => { over = true; stopFrame(); ro.disconnect(); hush(); removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onHide); vv?.removeEventListener('resize', onVV); stage.onSpots = undefined; stage.onZone = undefined; stage.marks = []; liveHook.stop?.(); } });
  stage.startRace(racers(), me, ctl.dist); fit(); ro.observe(scene); addEventListener('keydown', onKey); document.addEventListener('visibilitychange', onHide); vv?.addEventListener('resize', onVV); root.addEventListener('focusin', onVV); root.addEventListener('focusout', () => setTimeout(onVV, 80));
  stopFrame = onFrame((_, dt) => { if (over) return; const e = ctl.tick(dt * 1000); if (e === 'timeout') settle(ctl.timeout(), ''); else if (e === 'warn') { const s = T(ctl.single ? '{n} seconds left.' : '{n} seconds left. Then you get a clue.', { n: Math.ceil(ctl.clock.left) }); fb.textContent = s; say(s); fx('notice'); } tickText(); });
  liveHook.start?.(ctl, trip, () => { if (!over) crew(); }, (name, text) => { if (over) return; const c = h('div', { class: 'cheer' }, h('b', null, name), h('span', null, text)); scene.append(c); fx('cheer'); after(2.4, () => c.remove()); }); if (solo && !ctl.runners.length && ctl.me.q === 0) after(0.4, () => { if (!over && !ctl.me.log.length) { const e = h('div', { class: 'cheer first' }, T('Fly once to set your best')); scene.append(e); after(3.2, () => e.remove()); } });
  void trailById; void plural; draw();
}
