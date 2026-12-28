import { beforeEach, describe, expect, it } from 'vitest';
import { copyOf, flight, flown, groups, ideasIn, light, note, ready, starKey, studied, whole, type How, type Shelf } from '../src/sky.ts';
import { clean, fresh, S, wipe, type Book } from '../src/save.ts';
import { RaceCtl } from '../src/racectl.ts';
import { settle } from '../src/learn.ts';
import { playNow } from '../src/playnow.ts';
import { TOPICS } from '../src/topics/index.ts';

const at = (d: number, h = 12, m = 0) => new Date(2026, 11, d, h, m).getTime(), book = (): Book => ({ stars: {}, recall: { right: 0, tries: 0 } }), shelf: Shelf = TOPICS.map((t) => [t.id, t.deck]);
const run = (b: Book, ...days: [number, How, boolean?][]) => days.map(([d, how, choice]) => note(b, 'a#0', at(d), how, { choice }));
describe('stars', () => {
  it('right on the same day does not light it, the next day does', () => { const b = book(); note(b, 'a#0', at(1, 9), 'right'); expect(light(b.stars['a#0'])).toBe(1); note(b, 'a#0', at(1, 22), 'right'); expect(light(b.stars['a#0'])).toBe(1); expect(b.recall.tries).toBe(0); expect(note(b, 'a#0', at(2, 9), 'right')).toBe('lit'); expect(b.recall).toEqual({ right: 1, tries: 1 }); });
  it('11:50 PM and then 12:10 AM is not another day', () => { const b = book(); note(b, 'a#0', at(1, 23, 50), 'right'); expect(ready(b.stars['a#0'], at(2, 0, 10))).toBe(false); expect(note(b, 'a#0', at(2, 0, 10), 'right')).toBeNull(); expect(light(b.stars['a#0'])).toBe(1); });
  it('a date moved back does nothing, and the next real day still works', () => { const b = book(); run(b, [20, 'right']); expect(run(b, [5, 'right'], [5, 'miss'])).toEqual([null, null]); expect(light(b.stars['a#0'])).toBe(1); expect(b.recall.tries).toBe(0); expect(run(b, [6, 'right'])).toEqual(['lit']); });
  it('three different days make it bright', () => { const b = book(); expect(run(b, [1, 'right'], [2, 'right'], [3, 'right'], [4, 'right'])).toEqual([null, 'lit', null, 'bright']); });
  it('a miss never dims it, and starts the count toward bright again', () => { const b = book(); run(b, [1, 'right'], [2, 'right'], [3, 'right'], [4, 'miss']); expect(light(b.stars['a#0'])).toBe(2); expect(run(b, [5, 'right'], [6, 'right'], [7, 'right'])).toEqual([null, null, 'bright']); run(b, [8, 'miss']); expect(light(b.stars['a#0'])).toBe(3); });
  it('choices need two later days in a row', () => { const b = book(); expect(run(b, [1, 'right', true], [2, 'right', true], [3, 'miss', true], [4, 'right', true], [5, 'right', true])).toEqual([null, null, null, null, 'lit']); });
  it('a clue lights nothing', () => { const b = book(); run(b, [1, 'right'], [2, 'help']); expect(light(b.stars['a#0'])).toBe(1); });
  it('comes back after 1, 3, 7 and 14 days, and a miss means tomorrow', () => {
    const b = book(), s = () => b.stars['a#0']; run(b, [1, 'right']); expect([ready(s(), at(1, 23)), ready(s(), at(2))]).toEqual([false, true]); run(b, [2, 'right']); expect([ready(s(), at(4)), ready(s(), at(5))]).toEqual([false, true]);
    run(b, [5, 'right']); expect([ready(s(), at(11)), ready(s(), at(12))]).toEqual([false, true]); run(b, [12, 'right']); expect([ready(s(), at(25)), ready(s(), at(26))]).toEqual([false, true]); run(b, [26, 'miss']); expect(ready(s(), at(27))).toBe(true);
  });
  it('opening the lesson again is practice, so the star waits', () => { const b = book(); run(b, [1, 'right']); studied(b, 'a', at(2, 9)); expect(run(b, [2, 'right'])).toEqual([null]); });
  it('a copy for the preview changes nothing real', () => { const b = book(); run(b, [1, 'right']); const was = JSON.stringify(b), c = copyOf(b); note(c, 'a#0', at(2), 'right', { used: ['x'] }); expect(light(c.stars['a#0'])).toBe(2); expect(JSON.stringify(b)).toBe(was); });
});
describe('the later-day flight', () => {
  const fill = (b: Book, topic: string, n: number, how: How = 'right') => { for (let i = 0; i < n; i++) note(b, `${topic}#${i}`, at(1), how); };
  it('mixes topics, never asks more than 6, and works with 1', () => {
    for (let seed = 0; seed < 40; seed++) { const b = book(); fill(b, 'percent', 5, 'miss'); fill(b, 'cells', 5); fill(b, 'ten', 2); const f = flight(b, shelf, at(2), seed), t = f.map((x) => x.idea.topic); expect(f).toHaveLength(6); expect(new Set(t).size).toBeGreaterThan(1); expect(t.some((x, i) => x === t[i - 1])).toBe(false); expect(new Set(f.map((x) => x.idea.key)).size).toBe(6); }
    const b = book(); fill(b, 'percent', 1); expect(flight(b, shelf, at(2), 1)).toHaveLength(1); expect(flight(b, shelf, at(1, 23), 1)).toHaveLength(0);
  });
  it('takes missed ideas first, and the one you were sure about opens the flight', () => { const b = book(); fill(b, 'percent', 5); fill(b, 'cells', 5); fill(b, 'llm', 3, 'miss'); note(b, 'ten#1', at(1), 'miss', { sure: true }); for (let s = 0; s < 20; s++) { const f = flight(b, shelf, at(3), s).map((x) => x.idea.key); expect(f).toEqual(expect.arrayContaining(['llm#0', 'llm#1', 'llm#2', 'ten#1'])); expect(f[0]).toBe('ten#1'); } });
  it('asks something typed and unseen first, then the new world question, then the rest', () => {
    for (const [id, deck] of shelf) for (const i of ideasIn(id, deck)) {
      const b = book(), seen = i.qs.slice(0, 2).map((q) => q.id); note(b, i.key, at(1), 'right', { used: seen }); const ask = (d: number) => flight(b, shelf, at(d), 1, { keys: [i.key] })[0].q, one = ask(2); expect(seen).not.toContain(one.id); if (i.qs.some((q) => q.kind !== 'choice' && !seen.includes(q.id))) expect(one.kind).not.toBe('choice');
      note(b, i.key, at(2), 'right', { used: [one.id] }); const two = ask(5); if (one.id !== i.fresh!.id) expect(two.id).toBe(i.fresh!.id); note(b, i.key, at(5), 'right', { used: [two.id] }); expect([one.id, two.id]).not.toContain(ask(12).id);
    }
  });
  it('questions marked wrong stay away', () => { const b = book(); fill(b, 'percent', 1); const q = flight(b, shelf, at(2), 1)[0].q; expect(flight(b, shelf, at(2), 1, { skip: [`percent/${q.id}`] })[0].q.id).not.toBe(q.id); });
  it('pasted notes join in, one star for each line', () => { const deck = playNow(['Osmosis: water moving through a membrane from high to low.', 'Diffusion: particles spreading out from high to low.', 'A membrane: the thin skin around a cell.', 'Turgor: the push of water on a cell wall.', 'A vacuole: the space where a plant cell stores water.'].join('\n')).deck!, ideas = ideasIn('n1', deck), b = book(); expect(ideas.length).toBeGreaterThan(2); expect(new Set(ideas.map((i) => i.key)).size).toBe(ideas.length); for (const i of ideas) expect(starKey('n1', deck, i.qs[0])).toBe(i.key); note(b, ideas[0].key, at(1), 'right'); fill(b, 'percent', 2); expect(new Set(flight(b, [...shelf, ['n1', deck]], at(2), 1).map((x) => x.idea.topic))).toEqual(new Set(['n1', 'percent'])); });
});
describe('races and saves', () => {
  beforeEach(() => wipe());
  const deck = TOPICS[0].deck, two = deck.questions.filter((q) => q.card === 0 && !q.twinOf && q.kind !== 'choice').slice(0, 2), other = deck.questions.find((q) => q.card === 1 && !q.twinOf && q.kind !== 'choice')!;
  const race = (now: number, wrong: boolean) => { const c = new RaceCtl({ topic: TOPICS[0].id, deck, diff: 'medium', learner: 'middle', quick: true, clock: 'off', seed: 1, order: [two[0], other], friends: false }); while (!c.me.done) { if (wrong && c.q === two[0] && !c.tried.length) c.answer('987654'); c.answer(c.q.answer); c.next(); } settle(c, { topic: TOPICS[0].id, title: '', deck, quick: true, runs: [], friends: false }, now); };
  it('a race dates every idea in it, right or missed', () => { race(at(1), true); const g = groups(S, shelf); expect(g).toHaveLength(1); expect(g[0].at.filter(Boolean)).toHaveLength(2); expect(S.stars[`${TOPICS[0].id}#0`].missed).toBe(true); expect(flight(S, shelf, at(2), 1)).toHaveLength(2); race(at(2), false); expect(whole({ id: '', title: '', at: groups(S, shelf)[0].at.filter(Boolean) })).toBe(true); });
  it('flown() leaves a question marked wrong out', () => { const b = book(); flown(b, 'percent', deck, [{ q: two[0], l: { right: true, first: true, wrong: 0, timeouts: 0, clues: 0, flagged: true, called: false, callHit: false } }], at(1)); expect(b.stars).toEqual({}); });
  it('a save from before the sky opens, with what was flown as outlines', () => { const old: Record<string, unknown> = { ...fresh(), ideas: { 'percent#0': { seen: 3, first: 2, clues: 1, slow: 0, last: at(1) } } }; delete old.stars; delete old.recall; delete old.recallDay; const s = clean(old); expect(light(s.stars['percent#0'])).toBe(1); expect(s.recall).toEqual({ right: 0, tries: 0 }); expect(flight(s, shelf, at(2), 1)).toHaveLength(1); });
  it('a broken sky is mended', () => { const s = clean({ ...fresh(), stars: { a: 5, b: { last: 'x' }, 'percent#0': { last: at(1), step: 99, days: -4, lit: 'yes', bright: true, used: [1, 'q1'] } }, recall: { right: 9, tries: 2 } }); expect(Object.keys(s.stars)).toEqual(['percent#0']); expect(s.stars['percent#0']).toMatchObject({ step: 3, days: 0, lit: true, bright: true, used: ['q1'] }); expect(s.recall).toEqual({ right: 2, tries: 2 }); });
});
