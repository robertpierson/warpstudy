// "Still know it?": a short flight on a later day, with no clock and no distance, and the sky it lights up.
import { cached, img, screen, show, stage } from '../app.ts';
import { btn, fill, h, rich, say, spoken, talk } from './dom.ts';
import { answerBox } from './ask.ts';
import { readBtn, twoAlike } from './lesson.ts';
import { menu, play } from './menu.ts';
import { checkAnswer, checkChoice, mistakeWhy } from '../answers.ts';
import { gainXp } from '../learn.ts';
import { fx } from '../audio.ts';
import { T } from '../i18n.ts';
import { RECALL_PAY } from '../tuning.ts';
import { deal, randomSeed } from '../rng.ts';
import { S, keep, today, type Book } from '../save.ts';
import { alikeFor, copyOf, flight, groups, ideasIn, light, note, ready, whole, type Group, type Item, type Shelf } from '../sky.ts';
import { TOPICS } from '../topics/index.ts';
import { Layer } from '../render/layer.ts';
import { layerUrl } from '../render/pixel.ts';
import { drawGroup } from '../scene/sky.ts';
import type { Deck } from '../types.ts';

const DAY = 86400000, shelf = (): Shelf => [...TOPICS.map((t) => [t.id, t.deck] as [string, Deck]), ...Object.entries(S.decks)];
export const mySky = (b: Book = S) => groups(b, shelf());
/** Facts from races on this device, so a later question brings new ones. */
const seen = (topic: string) => S.past.filter((r) => r.topic === topic).flatMap((r) => r.order);
/** "2 of 5 stars", once one is lit. */
export function starsOf(topic: string, deck: Deck) { const at = ideasIn(topic, deck).map((i) => light(S.stars[i.key])), n = at.filter((x) => x > 1).length; return n ? T('{a} of {b} stars', { a: n, b: at.length }) : ''; }
/** Only real answers on a later day. Nothing until there is one. */
export const remembered = () => (S.recall.tries ? h('p', { class: 'panel', 'data-recall': '' }, T('Remembered a day or more later: {a} of {b} first tries', { a: S.recall.right, b: S.recall.tries })) : null);
const past: number[] = [];
type Flight = { book: Book; items: Item[]; now: () => number; preview?: boolean; back: () => void };
const real = (): Flight => ({ book: S, items: flight(S, shelf(), Date.now(), randomSeed(), { skip: S.retired, seen }), now: Date.now, back: menu });
/** The tile on the topics page, or a small button on the menu. It never says how many are waiting. */
/** Ideas you missed or have not seen for a while: what the black hole holds. */
export const eaten = (now = Date.now()) => shelf().flatMap(([id, d]) => ideasIn(id, d)).filter((i) => S.stars[i.key] && (S.stars[i.key].missed || ready(S.stars[i.key], now))).length;
export const takeBack = () => { const f = real(); return f.items.length ? () => fly(f) : null; };
export function stillKnow(small = false) { const f = real(); return f.items.length > 0 && btn(small ? T('Still know it?') : [img(skyPic(mySky()[0]), 'pix', 64, 48), h('h2', null, T('Still know it?')), h('span', null, T('Ideas you flew before, on another day.')), h('span', { class: 'small dim' }, T('Up to 6 questions, about 3 minutes.'))], () => { fx('tap'); fly(f); }, small ? 'small' : 'topic first still'); }
/** The same flight as if a day had passed, on a copy that is thrown away. */
export function tomorrow(keys: string[], back: () => void) { const book = copyOf(S), now = () => Date.now() + DAY; fly({ book, items: flight(book, shelf(), now(), randomSeed(), { keys, skip: S.retired, seen }), now, preview: true, back }); }
/** #tomorrow: a made-up sky, so anyone can see a star light up in one click. */
export function sample() {
  const last = Date.now(), book: Book = { stars: {}, recall: { right: 0, tries: 0 } }, put = (key: string, at: 1 | 2 | 3, sure = false) => { book.stars[key] = { last, step: at === 1 ? 0 : 2, days: at - 1, back: at - 1, lit: at > 1, bright: at > 2, missed: sure, sure, used: [] }; };
  for (const i of [0, 1, 2, 3]) put(`fractions#${i}`, i === 1 ? 3 : 2); put('fractions#4', 1, true); put('percent#0', 3); put('percent#1', 2); put('percent#3', 1); put('cells#0', 2); put('cells#1', 1); put('photo#0', 2); put('photo#1', 3);
  const now = () => last + DAY; fly({ book, items: flight(book, shelf(), now(), 3), now, preview: true, back: () => { location.hash = ''; menu(); } });
}
const bar = (f: { preview?: boolean }) => f.preview && h('p', { class: 'preview', role: 'note' }, T('Preview. This pretends it is tomorrow, and nothing is saved.'));
const frame = (tall: boolean) => { const top = h('div', { class: `skyview${tall ? ' tall' : ''}` }), fit = () => { const r = top.getBoundingClientRect(); stage.setView({ x: 0, y: r.top + scrollY, w: innerWidth, h: r.height }, true); }; return { top, fit }; };
function fly(f: Flight) {
  const { book, items } = f, { top, fit } = frame(false), box = h('div', { class: 'panel' }), got: { item: Item; right: boolean; news: ReturnType<typeof note> }[] = [], before = mySky(book), group = (id: string): Group => mySky(book).find((g) => g.id === id)!; if (!items.length) return f.back();
  const count = h('span', { class: 'dim small' }), tag = h('span', { class: 'tag' });
  const el = h('main', { class: 'lesson recall' }, bar(f), h('h1', { class: 'sr' }, T('Still know it?')), top, h('div', { class: 'row below' }, btn(f.preview ? T('Leave the preview') : T('Menu'), f.back, 'ghost small'), tag, count), box);
  const ask = () => {
    const item = items[got.length], { idea, q } = item, s = book.stars[idea.key], perm = deal(q.choices?.length ?? 0, q.choices?.indexOf(q.answer) ?? -1, Math.random, past), fb = h('div', { class: 'fb' }), hint = h('div', { class: 'col' }); let tries = 0, wrong = -1; talk.lang = idea.deck.lang;
    fill(tag, idea.title); fill(count, T('Question {a} of {b}', { a: got.length + 1, b: items.length })); stage.showSky([group(idea.topic)], ideasIn(idea.topic, idea.deck).findIndex((i) => i.key === idea.key));
    /** The first answer decides the star. */
    const settle = (right: boolean) => { const news = note(book, idea.key, f.now(), right ? 'right' : 'miss', { choice: q.kind === 'choice', used: [q.id] }); got.push({ item, right, news }); if (!f.preview) keep(); return news; };
    const shut = (head: string, ...kids: Parameters<typeof fill>[1][]) => { const last = got.length === items.length, next = btn(last && !alikeFor(items) ? T('See your sky') : last ? T('Next') : T('Next question'), () => { fx('tap'); if (last) pair(); else ask(); }, 'main big', { 'data-next': '' }); fill(box, h('h2', { tabindex: '-1' }, head), ...kids, next); next.focus({ preventScroll: true }); };
    const back = () => h('p', { class: 'cyan' }, T('This one comes back tomorrow.')), rule = () => h('div', { class: 'rule' }, ...rich(idea.rule));
    const answer = (right: boolean, said: string) => {
      if (right && !tries) {
        const wasWhole = before.some((g) => g.id === idea.topic && whole(g)), news = settle(true), full = news === 'lit' && !wasWhole && whole(group(idea.topic)), line = news === 'bright' ? T('You remembered this on 3 different days. Its star shines bright.') : full ? T('Its star is lit, and that finishes the picture for {t}.', { t: idea.title }) : news === 'lit' ? T('A new day, and you still had it. Its star is lit.') : s.lit ? '' : T('Get it right on one more day and its star lights up. A choice can be a lucky guess.');
        fx('right'); if (news) stage.lightStar(group(idea.topic)); shut(T('Yes, you still know it.'), line && h('p', { class: 'gold', style: 'font-weight:750' }, line), h('p', { class: 'say' }, ...rich(q.why)), rule()); say(`${T('Yes, you still know it.')} ${line} ${spoken(q.why)} ${spoken(idea.rule)}`); return;
      }
      if (!tries++) { settle(false); fx('soft'); const why = said ? mistakeWhy(q, said) : ''; fill(hint, why && h('p', null, ...rich(why)), h('div', { class: 'note' }, h('b', { class: 'cyan' }, T('Clue') + ': '), ...rich(q.clues[1])), h('p', { class: 'dim small' }, T('One more try.'))); if (wrong >= 0) ans.cross([wrong]); fb.textContent = ''; skip.replaceChildren(T('Show me how')); ans.clear(); ans.focus(); say(`${T('Not yet.')} ${spoken(why ?? '')} ${T('Clue')}: ${spoken(q.clues[1])} ${T('One more try.')}`); return; }
      fx(right ? 'right' : 'soft'); const head = right ? T('You got it with the clue.') : T('Here is how it goes.'), sum = q.kind === 'expression' ? `[[${q.answer}]]` : q.answer;
      shut(head, !right && h('ol', { class: 'say how' }, q.steps.map((x) => h('li', null, ...rich(x)))), !right && h('p', { class: 'say' }, h('b', { class: 'mint' }, T('Answer') + ': '), ...rich(sum)), h('p', { class: 'say' }, ...rich(q.why)), rule(), back()); say(`${head} ${right ? '' : `${q.steps.map(spoken).join(' ')} ${T('Answer')}: ${spoken(sum)}.`} ${spoken(q.why)} ${T('This one comes back tomorrow.')}`);
    };
    const ans = answerBox(q, perm, (x) => { const j = checkAnswer(q, x, { nearLeft: 1 }); if (j.v === 'again') { fb.textContent = T(j.say ?? 'Try that again.'); say(fb.textContent); } else answer(j.v === 'right', x); }, (i) => { wrong = i; answer(checkChoice(q, i), q.choices![i]); }), skip = btn(T('Show me a clue'), () => answer(false, ''), 'small ghost');
    fill(box, h('p', { class: 'ask', tabindex: '-1' }, ...rich(q.ask)), hint, ans.el, fb, h('div', { class: 'row' }, skip, readBtn(`${q.ask} ${(q.choices ?? []).join('. ')}`))); box.querySelector<HTMLElement>('.ask')!.focus({ preventScroll: true });
  };
  /** A quick look-alike pair to finish on, when one of these topics has it. No score, no star. */
  const pair = () => { const a = alikeFor(items); if (!a) return end(); talk.lang = a.deck.lang; fill(tag, a.deck.title); fill(count, T('One last look')); stage.showSky([group(a.topic)]); fill(box, twoAlike(a.pair, end, T('See your sky'))); box.querySelector<HTMLElement>('.ask')!.focus({ preventScroll: true }); };
  const end = () => {
    const kept = got.filter((g) => g.right).length, lit = got.filter((g) => g.news === 'lit').length, title = lit > 1 ? T('You lit {n} stars.', { n: lit }) : lit ? T('You lit a star.') : kept ? T('You still know {n} of these.', { n: kept }) : T('Now they are fresh again.'); let pay = '';
    if (!f.preview && today() > S.recallDay) { S.recallDay = today(); S.coins += RECALL_PAY.coins; gainXp(RECALL_PAY.xp); keep(); pay = T('+{a} coins and +{b} XP for today', { a: RECALL_PAY.coins, b: RECALL_PAY.xp }); }
    const t = frame(true), again = btn(f.preview ? T('Leave the preview') : T('Menu'), f.back, 'main big'), done = h('main', { class: 'lesson recall' }, bar(f), t.top, h('div', { class: 'panel' }, h('h1', { style: 'font-size:1.8rem' }, title), h('ul', { class: 'skylist' }, got.map((g) => h('li', null, h('span', { class: 'cap grow' }, ...rich(g.item.idea.name)), h('span', { class: `tag ${g.right ? 'mint' : ''}` }, g.right ? T('Still know it') : T('Back tomorrow'))))), pay && h('p', { class: 'gold' }, pay), h('div', { class: 'row' }, again, btn(T('Your sky'), () => skyPage(book, f), ''))));
    show('recall', done, { scene: 'sky', tune: 'dock', focus: 'h1' }); stage.showSky(mySky(book)); watch(done, t.fit); fx(lit ? 'level' : 'tap'); say(`${title} ${got.map((g) => `${spoken(g.item.idea.name)}: ${g.right ? T('Still know it') : T('Back tomorrow')}.`).join(' ')} ${pay}`);
  };
  show('recall', el, { scene: 'sky', tune: 'dock', focus: false }); watch(el, fit); ask();
}
/** Keeps the picture behind its window in the page. */
function watch(el: HTMLElement, fit: () => void) { fit(); const on = () => { if (document.contains(el) && screen === 'recall') fit(); else removeEventListener('resize', on); }; addEventListener('resize', on); }
const skyPic = (g: Group) => cached(`sky${g.id}|${g.at.join('')}`, () => { const l = new Layer(64, 48); drawGroup(l, g, 8, 6, 1.5, 1); return layerUrl(l); });
/** The same sky in words. */
export function skyPage(book: Book = S, f?: Flight) {
  const word = [T('Not flown yet'), T('Flown'), T('Lit'), T('Bright')], cls = ['', '', 'gold', 'mint'], decks = new Map(shelf()), gs = mySky(book), ready = !f && stillKnow();
  show('sky', h('main', { class: 'page', style: 'max-width:980px' }, bar({ preview: f?.preview }), h('div', { class: 'top' }, btn(f?.preview ? T('Leave the preview') : T('Menu'), f?.back ?? menu, 'ghost'), h('h1', null, T('Your sky'))),
    h('div', { class: 'panel col', style: 'gap:.4rem' }, h('p', null, T('Every idea is a star. It lights when you still know the idea on another day, and shines bright after 3 different days.')), h('p', { class: 'dim' }, T('A lit star never goes out.'))), ready && h('div', { class: 'cards' }, ready),
    gs.length ? h('div', { class: 'cards' }, gs.map((g) => h('section', { class: 'panel col', style: 'gap:.5rem' }, h('div', { class: 'row', style: 'flex-wrap:nowrap' }, img(skyPic(g), 'pix', 96, 72), h('div', null, h('h2', null, g.title), whole(g) && h('p', { class: 'small gold' }, T('Picture finished')))), h('ul', { class: 'skylist' }, ideasIn(g.id, decks.get(g.id)!).map((i, k) => h('li', null, h('span', { class: 'cap grow' }, ...rich(i.name)), h('span', { class: `tag ${cls[g.at[k]]}` }, word[g.at[k]]))))))) : h('div', { class: 'panel row' }, h('p', { class: 'grow' }, T('Nothing here yet. Fly a race and its ideas show up as stars.')), btn(T('Pick a topic'), play))), { scene: 'dock', tune: 'dock', title: T('Your sky') });
}
