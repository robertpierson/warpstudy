import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { checkQuestion, grows, readDeck } from '../src/check.ts';
import { checkAnswer, checkChoice, mistakeWhy } from '../src/answers.ts';
import { pickQuestions, fixFor, RaceCtl } from '../src/racectl.ts';
import { practice, understood } from '../src/learn.ts';
import { sixes } from '../src/study.ts';
import { pack, unpack } from '../src/link.ts';
import type { Deck } from '../src/types.ts';
const all = TOPICS.flatMap((t) => t.deck.lesson.cards.map((c, i) => ({ t, c, i, q: c.newWorld! })));
// Worked out here from the stories, apart from the sums in the topic file.
const SOLVED: Record<string, number> = { 'percent-new0': 500 - 50 - 90, 'percent-new1': (40 + 6) / 40, 'percent-new2': (200 + 100) / 2, 'percent-new3': (6 / 20) * 100, 'percent-new4': 140 + 60, 'ww1-new0': 10, 'deriv-new1': ((2.001 ** 3 - 1.999 ** 3) / 0.002), 'deriv-new2': (110 * 3.1 - 100 * 3) - 10 * 0.1, 'deriv-new3': 3 * 4, 'fractions-new0': 0.25, 'fractions-new2': 60 / 4, 'fractions-new3': 0.5 + 0.125, 'fractions-new4': (30 / 5) * 2, 'photo-new4': Math.min(14 / 2, 5), 'supply-new1': [[10, 50, 20], [15, 35, 35], [20, 15, 50]].find((r) => r[1] === r[2])![0], 'llm-new3': Array.from({ length: 15 }).slice(12).length, 'ten-new0': 10 - 3, 'ten-new1': 8 + 7, 'ten-new2': 10 + 6, 'ten-new3': 14 - 6, 'ten-new4': 11 - 4 };
describe('new world questions', () => {
  it('there is one for every idea, 43 in all', () => { expect(all.length).toBe(43); for (const { q, c, i } of all) { expect(q?.card, c.name).toBe(i); expect(c.same!.length).toBeGreaterThan(30); } expect(new Set(all.map((x) => x.q.ask)).size).toBe(43); });
  it.each(all.map((x) => [x.q.id, x] as const))('%s checks out', (_, { t, q }) => {
    expect(checkQuestion(q, t.deck.lesson.cards.length, t.deck.notesText)).toBeNull(); expect(grows(q.clues)).toBe(true); expect(q.mistakes.length).toBeGreaterThan(0);
    for (const m of q.mistakes) { expect(mistakeWhy(q, m.answer)).toBeTruthy(); if (q.kind !== 'choice') expect(checkAnswer({ ...q, mistakes: [] }, m.answer).v).not.toBe('right'); }
    if (q.kind === 'choice') { expect(q.choices!.length).toBe(3); expect(q.choices!.filter((c, i) => !checkChoice(q, i) && !mistakeWhy(q, c))).toEqual([]); } else { expect(q.kind).toBe('number'); const [a, b] = q.answer.split('/').map(Number); expect(a / (b || 1)).toBeCloseTo(SOLVED[q.id], 4); }
  });
  it('none is ever in a race, a fix-it lap, a practice, a lesson question or the #test page', () => {
    for (const { deck, id } of TOPICS) { const asks = new Set(deck.lesson.cards.map((c) => c.newWorld!.ask)), no = (l: ({ ask: string } | undefined)[]) => expect(l.filter((q) => q && asks.has(q.ask))).toEqual([]);
      no([deck.before, deck.after, ...deck.questions]); no(deck.lesson.cards); for (let seed = 1; seed < 9; seed++) { const p = pickQuestions(deck, { diff: 'medium', learner: 'middle', quick: false, seed }); no([...p.order, p.worm, ...p.order.map((q) => fixFor(deck, q, p.order.map((x) => x.id)))]); const s = sixes(deck, seed); no([...s.study.before, ...s.study.after, ...s.rest.questions]); const ctl = new RaceCtl({ topic: id, deck, diff: 'medium', learner: 'middle', quick: false, clock: 'off', seed, order: p.order, friends: false }); deck.lesson.cards.forEach((_, i) => no(practice(ctl, i))); } }
  });
  it('a miss in a new place takes nothing away, and a right one counts as a new question', () => {
    const { deck } = TOPICS[0], order = [deck.questions.find((q) => q.card === 0 && q.kind === 'number')!], ctl = new RaceCtl({ topic: 'percent', deck, diff: 'medium', learner: 'middle', quick: true, clock: 'off', seed: 1, order, friends: false }); ctl.answer(order[0].answer);
    expect(understood(ctl, { card: 0, right: false, fresh: true })[0].state).toBe('knew'); expect(understood(ctl, { card: 0, right: false })[0].state).toBe('shaky');
  });
  it('own decks: a good one is kept, a wrong one is left out, and a link carries it', async () => {
    const { deck: d } = TOPICS[0], raw = JSON.parse(JSON.stringify(d)) as Deck; raw.lesson.cards[1].newWorld!.answer = '9'; delete raw.lesson.cards[2].newWorld; const got = readDeck(JSON.stringify(raw), d.notesText).deck!;
    expect(got.lesson.cards.map((c) => !!c.newWorld)).toEqual([true, false, false, true, true]); expect(got.lesson.cards[0].same).toBe(d.lesson.cards[0].same);
    const o = await unpack(await pack({ room: 'abcdef', topic: 'mine', title: 'x', deck: got, diff: 'medium', learner: 'middle', clock: 'off', quick: true, seed: 1, order: got.questions.slice(0, 4).map((q) => q.id), runs: [] }, () => undefined), () => undefined); expect(o.ok && o.race.deck!.lesson.cards.map((c) => c.newWorld?.ask)).toEqual(got.lesson.cards.map((c) => c.newWorld?.ask));
  });
});
