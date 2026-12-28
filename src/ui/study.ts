// #test: six questions before a lesson, six different ones on the same ideas after the race, and both scores side by side.
import { fx } from '../audio.ts';
import { show } from '../app.ts';
import { btn, h, rich } from './dom.ts';
import { T } from '../i18n.ts';
import { TOPICS, topicById } from '../topics/index.ts';
import { lesson, quizOnce } from './lesson.ts';
import { copyText } from './friends.ts';
import { menu, tripFor } from './menu.ts';
import { remembered } from './sky.ts';
import type { Trip } from '../learn.ts';
import type { Question } from '../types.ts';
import { sixes } from '../study.ts';

/** Six in a row, one try each, no hints and no word on which were right until the end. */
function quiz(title: string, qs: Question[], end: (got: boolean[]) => void) {
  const got: boolean[] = [], box = h('div', { class: 'panel col' }), next = () => { if (got.length === qs.length) return end(got); const q = qs[got.length]; box.replaceChildren(h('p', { class: 'cyan', style: 'font-weight:750' }, T('Question {a} of {b}', { a: got.length + 1, b: qs.length })), quizOnce(q, (right) => { got.push(right); fx('tap'); next(); }), btn(T('I don\'t know'), () => { got.push(false); fx('tap'); next(); }, 'small ghost')); box.querySelector<HTMLElement>('.ask')?.focus(); };
  show('study', h('main', { class: 'lesson' }, h('h1', null, title), h('p', { class: 'dim' }, T('One try each, no clues. You see the scores at the end.')), box), { scene: 'dock', tune: 'dock', title }); next();
}
export function study() {
  const start = (id: string) => { const deck = topicById(id)!.deck, { study: s, rest } = sixes(deck, Math.floor(Math.random() * 1e6)); quiz(T('Before the lesson'), s.before, (got) => { s.got = got; lesson({ ...tripFor(id, deck.title, rest), study: s }); }); };
  show('study', h('main', { class: 'page', style: 'max-width:760px' }, h('div', { class: 'row' }, btn(T('Menu'), menu, 'ghost'), h('h1', null, T('Does it work?'))), h('div', { class: 'panel col' }, h('p', { class: 'say' }, T('Six questions, then the lesson and a race, then six different questions on the same ideas. You see both scores.')), h('p', { class: 'dim' }, T('Takes about 20 minutes. One person\'s scores are a hint, not proof. Nothing is sent anywhere.')), h('div', { class: 'row' }, TOPICS.map((t) => btn(t.deck.title, () => start(t.id), 'small')))), remembered()), { scene: 'dock', tune: 'dock', title: T('Does it work?') });
}
/** Runs right after the race. */
export function studyAfter(trip: Trip, then: () => void) {
  const s = trip.study!; quiz(T('After the race'), s.after, (got) => { s.done = got; const n = (g: boolean[]) => g.filter(Boolean).length, line = T('{t}: {a} of {n} before, {b} of {n} after.', { t: trip.title, a: n(s.got), b: n(got), n: got.length });
    const mark = (ok: boolean) => h('td', { class: ok ? 'mint' : 'dim' }, ok ? T('Right') : T('Missed')), head = (t: string) => h('th', { scope: 'col' }, t);
    const copy: HTMLButtonElement = btn(T('Copy the scores'), () => void copyText(copy, line));
    show('study', h('main', { class: 'page', style: 'max-width:760px' }, h('h1', null, T('Before and after')), h('div', { class: 'panel col' }, h('p', { style: 'font-size:1.35rem;font-weight:800' }, line), h('table', { class: 'table' }, h('thead', null, h('tr', null, head(T('Idea')), head(T('Before')), head(T('After')))), h('tbody', null, s.after.map((q, i) => h('tr', null, h('td', null, ...rich(trip.deck.lesson.cards[q.card].name)), mark(s.got[i]), mark(got[i]))))), h('p', { class: 'dim small' }, T('The two sets are different questions, so a point or two of change can be luck.')), h('div', { class: 'row' }, btn(T('See the race results'), then, 'main'), copy)),
      h('details', { class: 'panel' }, h('summary', null, T('See every question and answer')), h('ol', { class: 'col', style: 'padding-left:1.4rem' }, [...s.before, ...s.after].map((q) => h('li', null, h('b', null, ...rich(q.ask)), h('div', null, ...rich(q.kind === 'expression' ? `[[${q.answer}]]` : q.answer)), h('div', { class: 'dim small' }, ...rich(q.why))))))), { scene: 'dock', tune: 'dock', title: line }); });
}
