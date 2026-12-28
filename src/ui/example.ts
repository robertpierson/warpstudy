// Show me an example: the line from the notes, then a problem like yours, solved one step at a time. No clock, no score.
import { btn, h, rich, say, spoken } from './dom.ts';
import { exampleFor, noteAround, readPic } from '../example.ts';
import { figure, picture } from './figs.ts';
import { fx } from '../audio.ts';
import { T } from '../i18n.ts';
import type { Deck, Question } from '../types.ts';
/** The one line that explains it, marked, with its neighbors around it. */
export function noteLine(deck: Deck, q: Question, own: boolean): HTMLElement | null {
  if (!q.source) return null; const [a, line, b] = noteAround(deck.notesText, q.source);
  return h('div', { class: 'note notes' }, h('p', { class: 'small cyan' }, own ? T('This line in your notes explains it:') : T('This line in the notes explains it:')), a && h('p', { class: 'small dim', 'aria-hidden': 'true' }, ...rich(a)), h('p', null, h('mark', null, ...rich(line))), b && h('p', { class: 'small dim', 'aria-hidden': 'true' }, ...rich(b)));
}
/** text: what to read out loud right now. */
export function exampleView(topic: string, deck: Deck, q: Question, lead: string, done: () => void, again = false): { el: HTMLElement; text: () => string } {
  const own = topic.startsWith('deck-') || !topic, e = exampleFor(deck, q), card = deck.plain && deck.lesson.cards[q.card]?.rule !== q.source ? undefined : deck.lesson.cards[q.card], fin = () => btn(T('Now try mine again'), done, 'main big', { 'data-next': '' }), note = noteLine(deck, q, own);
  const head = h('h2', { class: 'qtext cyan', tabindex: '-1' }, e ? T('Let\'s solve one like it together.') : T('Let\'s look at the idea again.')), top = [h('div', { class: 'qhead' }, h('span', null, again ? T('The example') : T('Clock stopped. Take your time.'))), head, lead && h('p', null, ...rich(lead)), note];
  const intro = `${head.textContent} ${spoken(lead)} ${note ? (own ? T('This line in your notes explains it:') : T('This line in the notes explains it:')) + ' ' + spoken(q.source) : ''}`;
  if (!e) { const fig = figure(topic, q.card); fig?.done(); return { el: h('div', { class: 'col example' }, ...top, card && h('div', { class: 'col' }, h('p', null, ...rich(card.example)), fig?.el, h('p', null, ...rich(card.why)), h('div', { class: 'rule' }, ...rich(card.rule))), fin()), text: () => (card ? `${intro} ${spoken(card.example)} ${spoken(card.why)} ${spoken(card.rule)}` : intro) }; }
  const pic = readPic(e.pic), fig = pic && picture(pic), n = e.steps.length, list = h('ol', { class: 'steplist' }), foot = h('div', { class: 'row' }), math = e.check?.how === 'derivative' && e.check.from === undefined, answer = math ? `[[${e.answer}]]` : e.answer; let k = 0, now = `${intro} ${spoken(e.ask)}`; fig?.to(0, n);
  const more = btn(T('First step'), () => {
    list.append(h('li', { class: 'clue' }, h('div', null, h('span', { class: 'sr' }, T('Step {n}', { n: k + 1 }) + ': '), ...rich(e.steps[k]) as Node[]))); now = spoken(e.steps[k]); k++; fig?.to(k, n); fx(k === n ? 'right' : 'clue');
    if (k < n) more.replaceChildren(T('Next step')); else { list.after(h('p', { class: 'rule' }, T('Answer') + ': ', ...rich(answer))); now += ` ${T('Answer')}: ${spoken(answer)}. ${T('Same way for yours. What do you get?')}`; const b = fin(); foot.replaceChildren(b, h('p', { class: 'dim' }, T('Same way for yours. What do you get?'))); b.focus({ preventScroll: true }); }
    say(now); foot.scrollIntoView({ block: 'nearest' });
  }, 'main big', { 'data-step': '' }); foot.append(more, btn(T('Back to my question'), done, 'ghost small'));
  return { el: h('div', { class: 'col example' }, ...top, h('p', { class: 'ask' }, ...rich(e.ask)), fig?.el, list, foot), text: () => now };
}
