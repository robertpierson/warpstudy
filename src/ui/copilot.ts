// Blip, the co-pilot. Very sure, often wrong. The player checks what Blip says about the lesson and sets it straight. No score.
import { crewPic, img } from '../app.ts';
import { btn, fill, h, rich, say, spoken } from './dom.ts';
import { T } from '../i18n.ts';
import { shuffle } from '../rng.ts';
import { fx } from '../audio.ts';
import type { Card, Deck } from '../types.ts';
const BRAGS = ['I have never been wrong. This week.', 'I read it on the back of a snack.', 'Trust me, I own a calculator.', 'My helmet told me.', 'I am 100 percent sure. Maybe 40.', 'I did not study, but I have a feeling.'];
const OOPS = ['Huh. That explains the crash.', 'I was testing you.', 'Writing that on my glove.', 'Please don\'t tell the captain.', 'So the vending machine lied to me.'];
const YES = ['See? Genius.', 'I even surprised myself.', 'Put that on my trophy.'];
export const blipPic = (px = 112) => img(crewPic(4, 8), 'pix bob', px, px);
export function teach(deck: Deck, done: () => void): HTMLElement {
  const el = h('div', { class: 'col blip' }), cards = shuffle([...deck.lesson.cards], Math.random).slice(0, 2), sure = Math.random() < 0.5, brags = shuffle([...BRAGS], Math.random), oops = shuffle([...OOPS], Math.random); let at = 0;
  const said = (...kids: Parameters<typeof fill>[1][]) => h('div', { class: 'says' }, blipPic(), h('div', { class: 'blurt' }, ...kids)), head = (t: string) => h('h2', { class: 'cyan', tabindex: '-1' }, t);
  const ask = (c: Card, right: boolean) => { const claim = right ? c.right : shuffle(c.choices.filter((x) => x !== c.right), Math.random)[0] ?? c.right;
    const end = (ok: boolean, line: string) => { fx(ok ? 'right' : 'soft'); const last = at === cards.length - 1, go = btn(last ? T('Next') : T('What else, Blip?'), () => { if (last) return done(); at++; ask(cards[at], sure); }, 'main big', { 'data-next': '' }); fill(el, head(ok ? T('Good catch.') : T('Blip nearly fooled you.')), said(h('b', null, ...rich(c.right)), h('p', null, T(line))), h('div', { class: 'rule' }, ...rich(c.rule)), go); go.focus({ preventScroll: true }); say(`${spoken(c.right)} ${T(line)} ${spoken(c.rule)}`); };
    const fix = () => { fx('tap'); fill(el, head(T('Set Blip straight. What is it really?')), h('p', { class: 'ask' }, ...rich(c.ask)), h('div', { class: 'pair' }, shuffle(c.choices.filter((x) => x !== claim), Math.random).map((x) => btn(h('span', null, ...rich(x)), () => end(x === c.right, oops[at]), 'pick')))); el.querySelector('h2')!.focus({ preventScroll: true }); };
    fill(el, head(T('Your co-pilot has something to say')), h('p', { class: 'say' }, ...rich(c.example)), h('p', { class: 'ask' }, ...rich(c.ask)), said(h('b', null, ...rich(claim)), h('p', null, T(brags[at]))), h('div', { class: 'row' }, btn(T('Blip is wrong'), () => (right ? end(false, YES[at]) : fix()), 'big', { 'data-blip': right ? 'no' : 'yes' }), btn(T('Blip is right'), () => end(right, right ? YES[at] : oops[at]), 'big', { 'data-blip': right ? 'yes' : 'no' }), btn(T('Skip'), done, 'small ghost'))); say(`${spoken(c.ask)} Blip: ${spoken(claim)}. ${T(brags[at])}`); if (at) el.querySelector('h2')!.focus({ preventScroll: true }); };
  ask(cards[0], false); return el;
}
/** After a race: Blip knows what the player knows, and still mixes up what the player does. */
export const blipSays = (known: number, all: number, shaky?: string) => h('div', { class: 'says blip' }, blipPic(56), h('div', { class: 'blurt' }, h('b', null, T('Blip learned {n} of {m} ideas from you.', { n: known, m: all })), h('p', null, shaky ? T('Blip still mixes up "{x}". Fly it again and teach it.', { x: shaky }) : T('"I basically taught myself," says Blip.'))));
