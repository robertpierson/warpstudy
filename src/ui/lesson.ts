// Learn it, then fly: a guess first, the big idea, a few cards, then the lobby. No clock anywhere.
import { img, show, stage, toolPic } from '../app.ts';
import { btn, fill, h, readAloud, rich, say, spoken, talk } from './dom.ts';
import { answerBox } from './ask.ts';
import { figure } from './figs.ts';
import { checkAnswer, checkChoice, mistakeWhy } from '../answers.ts';
import { lessonDone, quoted, type Trip } from '../learn.ts';
import { deal } from '../rng.ts';
import { studied } from '../sky.ts';
import { S } from '../save.ts';
import { fx } from '../audio.ts';
import { T } from '../i18n.ts';
import { lobby } from './lobby.ts';
import { menu } from './menu.ts';
import { teach } from './copilot.ts';
import type { Alike, Card, Question } from '../types.ts';

const flash = (r: DOMRect) => { const k = stage.px.k; stage.spark(((r.left + r.right) / 2) / k, r.top / k, 26, [22, 12, 11, 17], 70, 60, 0.9, 2); };
export const readBtn = (text: string) => (S.set.read || S.set.learner === 'early') && btn([img(toolPic('read'), 'pix', 24, 24), T('Read it to me')], () => readAloud(text), S.set.learner === 'early' ? 'readbig' : 'small ghost');
/** Which of these two needs the idea? One tap, no score, and then both side by side with what makes them different marked. */
export function twoAlike(a: Alike, done: () => void, last = T('Next')): HTMLElement {
  const el = h('div', { class: 'col alike' }), side = (k: 'A' | 'B') => (k === 'A' ? a.a : a.b), marked = (k: 'A' | 'B') => { const t = side(k), m = a.mark[k === 'A' ? 0 : 1], i = t.indexOf(m); return i < 0 || t.includes('[[') ? [h('span', { class: 'big' }, ...rich(t)), h('mark', null, m)] : [h('span', { class: 'big' }, ...rich(t.slice(0, i)), h('mark', null, m), ...rich(t.slice(i + m.length)))]; };
  const tap = (k: 'A' | 'B') => { const ok = k === a.right, head = ok ? T('Yes, {x}.', { x: k }) : T('It is {x}.', { x: a.right }); fx(ok ? 'right' : 'soft'); const go = btn(last, done, 'main big', { 'data-next': '' });
    fill(el, h('h2', { tabindex: '-1' }, head), h('p', null, ...rich(a.ask)), h('div', { class: 'pair' }, (['A', 'B'] as const).map((x) => h('div', { class: `note${x === a.right ? ' is' : ''}` }, h('b', { class: x === a.right ? 'mint' : 'dim' }, x === a.right ? `${x} ✓` : x), marked(x)))), h('p', { class: 'say' }, ...rich(a.why)), go); go.focus({ preventScroll: true }); say(`${head} ${spoken(a.why)}`); };
  fill(el, h('h2', { class: 'cyan', style: 'font-size:1.05rem', tabindex: '-1' }, T('These two look alike. One tap, no score.')), h('p', { class: 'ask', tabindex: '-1' }, ...rich(a.ask)), h('div', { class: 'pair', role: 'group', 'aria-label': T('Choices') }, (['A', 'B'] as const).map((k) => btn([h('b', { class: 'gold' }, k), h('span', null, ...rich(side(k)))], () => tap(k), 'pick'))), h('div', { class: 'row' }, btn(T('Skip'), done, 'small ghost'), readBtn(`${a.ask} A: ${a.a} B: ${a.b}`))); return el;
}
/** Where recent right answers sat, so they keep moving. A fresh order every time a page opens. */
const past: number[] = [];
/** One question with no score. Used before and after. */
export function quizOnce(q: Question, done: (right: boolean, guess: string) => void): HTMLElement {
  const perm = deal(q.choices?.length ?? 0, q.choices?.indexOf(q.answer) ?? -1, Math.random, past), fb = h('div', { class: 'fb' });
  const box = answerBox(q, perm, (s) => { const j = checkAnswer(q, s, { nearLeft: 1 }); if (j.v === 'again') { fb.textContent = T(j.say ?? 'Try that again.'); say(fb.textContent); return; } done(j.v === 'right', s); }, (i) => done(checkChoice(q, i), q.choices![i]));
  return h('div', { class: 'col' }, h('p', { class: 'ask', tabindex: '-1' }, ...rich(q.ask)), box.el, fb);
}
export function lesson(trip: Trip) { talk.lang = trip.deck.lang;
  const { deck } = trip, L = deck.lesson, pages: (() => HTMLElement)[] = []; let at = 0;
  const dots = h('div', { class: 'steps', 'aria-hidden': 'true' }), slot = h('div', { class: 'panel flip' }), count = h('span', { class: 'dim small' });
  const root = h('main', { class: 'lesson' }, h('div', { class: 'row', style: 'width:min(100%,668px);justify-content:space-between' }, btn(T('Menu'), menu, 'ghost small'), h('span', { class: 'tag' }, deck.title), btn(T('Skip to the race'), () => lobby(trip), 'ghost small')), slot, h('div', { style: 'width:min(100%,652px)' }, dots));
  const next = () => { at++; draw(); }, nextBtn = (t = T('Next')) => btn(t, next, 'main big', { 'data-next': '' });
  pages.push(() => { const el = h('div', { class: 'col' }, h('h1', { class: 'cyan', style: 'font-size:1.05rem' }, T('Take a guess first. No score.')), quizOnce(deck.before, (ok, guess) => { trip.before = ok; trip.said = { before: quoted(deck.before, guess) }; fx(ok ? 'right' : 'soft'); if (ok) flash(slot.getBoundingClientRect()); el.replaceChildren(h('h2', { tabindex: '-1' }, ok ? T('Yes!') : T('Good guess. Here\'s the twist.')), h('p', { class: 'say' }, ...rich(deck.before.why)), nextBtn(T('Show me why'))); say(`${ok ? T('Yes!') : ''} ${spoken(deck.before.why)}`); el.querySelector<HTMLElement>('[data-next]')!.focus(); }), readBtn(deck.before.ask)); return el; });
  pages.push(() => h('div', { class: 'col' }, h('h2', { class: 'cyan', style: 'font-size:1.05rem', tabindex: '-1' }, T('The big idea')), h('p', { class: 'ask' }, ...rich(L.bigIdea)), h('p', { class: 'say dim' }, ...rich(L.comparison)), nextBtn(), readBtn(L.bigIdea + ' ' + L.comparison)));
  L.cards.forEach((c, i) => pages.push(() => cardPage(c, i)));
  if (L.worked?.length) pages.push(() => { let k = 1; const list = h('ol', { class: 'say', style: 'margin:0;padding-left:1.4rem;display:grid;gap:.6rem' }), more = btn(T('Next step'), () => step(), 'main big'), step = () => { if (k > L.worked!.length) return next(); const li = h('li', { class: 'clue', style: 'display:list-item' }, ...rich(L.worked![k - 1])); list.append(li); if (k > 1) say(spoken(L.worked![k - 1])); k++; if (k > L.worked!.length) more.replaceChildren(T('Got it')); }; step(); return h('div', { class: 'col' }, h('h2', { class: 'cyan', style: 'font-size:1.05rem', tabindex: '-1' }, T('One worked all the way')), list, more); });
  pages.push(() => teach(deck, next));
  if (deck.alike) pages.push(() => twoAlike(deck.alike!, next));
  pages.push(() => { const got = lessonDone(trip.topic); fx('level'); setTimeout(() => flash(slot.getBoundingClientRect()), 60); return h('div', { class: 'col' }, h('h2', { style: 'font-size:1.8rem', tabindex: '-1' }, T('You\'re ready to fly.')), h('div', { class: 'col', style: 'gap:.5rem' }, L.cards.map((c) => h('div', { class: 'note' }, h('b', { class: 'gold' }, ...rich(c.name)), h('div', null, ...rich(c.rule))))), got > 0 && h('p', { class: 'mint' }, T('+{n} XP for a new lesson', { n: got })), btn(T('To the launch pad'), () => lobby(trip), 'main big')); });
  function cardPage(c: Card, i: number) {
    studied(S, trip.topic, Date.now());
    const el = h('div', { class: 'col' }), perm = deal(c.choices.length, c.choices.indexOf(c.right), Math.random, past), fb = h('p', { class: 'fb' }), gone: number[] = [], fig = figure(trip.topic, i);
    const box = answerBox({ kind: 'choice', choices: c.choices, answer: c.right, ask: c.ask }, perm, () => {}, (k) => {
      if (c.choices[k] !== c.right) { gone.push(k); box.cross(gone); fb.replaceChildren(...(rich(c.wrongWhy?.[k] ?? T('Not quite. Look at the example again.')) as Node[])); fx('soft'); say(spoken(fb.textContent ?? '')); return; }
      fx('right'); flash(slot.getBoundingClientRect());
      fill(el, h('h2', { style: 'font-size:1.15rem', class: 'mint', tabindex: '-1' }, T('Right.'), ' ', h('span', { style: 'color:#fff' }, ...rich(c.why))), fig?.el, h('div', { class: 'rule' }, ...rich(c.rule)), c.whyTrue && h('p', { class: 'say' }, ...rich(c.whyTrue)), h('p', { class: 'dim' }, T('It\'s called'), ' ', h('b', { class: 'gold' }, ...rich(c.name)), '.'), nextBtn()); fig?.done();
      say(`${T('Right.')} ${spoken(c.why)} ${spoken(c.rule)} ${spoken(c.whyTrue ?? '')} ${T('It\'s called')} ${spoken(c.name)}.`); el.querySelector<HTMLElement>('[data-next]')!.focus();
    });
    el.append(h('div', { class: 'say' }, ...rich(c.example) as Node[]), ...(fig ? [fig.el] : []), h('p', { class: 'ask', tabindex: '-1' }, ...rich(c.ask) as Node[]), box.el, fb); const r = readBtn(`${c.example} ${c.ask} ${c.choices.join('. ')}`); if (r) el.append(r); return el;
  }
  function draw() {
    if (at) fx('fold'); count.textContent = ''; slot.replaceChildren(pages[at]()); slot.classList.remove('flip'); void slot.offsetWidth; slot.classList.add('flip');
    dots.replaceChildren(...pages.map((_, i) => h('i', { class: i <= at ? 'on' : '' }))); if (at) (slot.querySelector('h2,.ask') as HTMLElement | null)?.focus({ preventScroll: true }); if (at === 1) say(spoken(`${L.bigIdea} ${L.comparison}`)); else if (L.cards[at - 2]) say(spoken(L.cards[at - 2].example)); scrollTo(0, 0);
  }
  draw(); show('lesson', root, { scene: 'dock', tune: 'dock', focus: '.ask', title: undefined });
}
