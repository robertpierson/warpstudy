// Right or wrong? Shows an answer to a lesson question. The player decides if it is right, and fixes it if it isn't. No score.
import { btn, fill, h, rich, say, spoken } from './dom.ts';
import { T } from '../i18n.ts';
import { shuffle } from '../rng.ts';
import { fx } from '../audio.ts';
import type { Card, Deck } from '../types.ts';
export function spot(deck: Deck, done: () => void): HTMLElement {
  const el = h('div', { class: 'col spot' }), cards = shuffle([...deck.lesson.cards], Math.random).slice(0, 2), sure = Math.random() < 0.5; let at = 0;
  const head = (t: string) => h('h2', { class: 'cyan', tabindex: '-1' }, t), claimed = (t: string) => h('div', { class: 'claim' }, h('b', null, ...rich(t)));
  const ask = (c: Card, right: boolean) => { const claim = right ? c.right : shuffle(c.choices.filter((x) => x !== c.right), Math.random)[0] ?? c.right; right = claim === c.right;
    const end = (ok: boolean) => { fx(ok ? 'right' : 'soft'); const last = at === cards.length - 1, line = ok ? T('Good catch.') : right ? T('That one was right.') : T('That one was a trick.'), go = btn(last ? T('Next') : T('One more'), () => { if (last) return done(); at++; ask(cards[at], sure); }, 'main big', { 'data-next': '' }); fill(el, head(line), h('p', { class: 'ask' }, ...rich(c.ask)), claimed(c.right), h('div', { class: 'rule' }, ...rich(c.rule)), go); go.focus({ preventScroll: true }); say(`${line} ${spoken(c.right)} ${spoken(c.rule)}`); };
    const fix = () => { fx('tap'); fill(el, head(T('Fix it. What is it really?')), h('p', { class: 'ask' }, ...rich(c.ask)), h('div', { class: 'pair' }, shuffle(c.choices.filter((x) => x !== claim), Math.random).map((x) => btn(h('span', null, ...rich(x)), () => end(x === c.right), 'pick')))); el.querySelector('h2')!.focus({ preventScroll: true }); };
    fill(el, head(T('Right or wrong?')), h('p', { class: 'say' }, ...rich(c.example)), h('p', { class: 'ask' }, ...rich(c.ask)), claimed(claim), h('div', { class: 'row' }, btn(T('It\'s wrong'), () => (right ? end(false) : fix()), 'big', { 'data-spot': right ? 'no' : 'yes' }), btn(T('It\'s right'), () => end(right), 'big', { 'data-spot': right ? 'yes' : 'no' }), btn(T('Skip'), done, 'small ghost'))); say(`${spoken(c.ask)} ${spoken(claim)}. ${T('Right or wrong?')}`); if (at) el.querySelector('h2')!.focus({ preventScroll: true }); };
  ask(cards[0], false); return el;
}
