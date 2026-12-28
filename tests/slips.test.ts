import { expect, test } from 'vitest';
import { SLIPS } from '../src/topics/slips.ts';
import { TOPICS, topicById } from '../src/topics/index.ts';
import { checkAnswer, mistakeWhy, sameGuess } from '../src/answers.ts';
import { RaceCtl, slipFor, slipGuess } from '../src/racectl.ts';
const all = Object.entries(SLIPS).flatMap(([t, qs]) => Object.entries(qs).map(([id, list]) => ({ t, id, list, q: topicById(t)!.deck.questions.find((q) => q.id === id)! }))), guess = slipGuess;
test('every reason leads to a wrong answer, and no two reasons lead to the same one', () => {
  expect(TOPICS.every((t) => Object.keys(SLIPS[t.id] ?? {}).length >= 9)).toBe(true);
  for (const { t, id, list, q } of all) {
    expect(q, `${t} ${id}`).toBeTruthy(); expect(list.length, id).toBeGreaterThanOrEqual(3); expect(new Set(list.map((x) => x[1])).size, id).toBe(list.length);
    list.forEach(([g, reason], i) => {
      const at = `${t} ${id}: ${g}`, v = guess(q, g); expect(checkAnswer({ ...q, mistakes: [] }, v).v, at).not.toBe('right');
      list.forEach(([o], k) => { if (k !== i) expect(sameGuess(q, guess(q, o), v), `${at} and ${o}`).toBe(false); });
      expect(reason.length, at).toBeLessThanOrEqual(60); expect(reason, at).toMatch(/^I /); if (q.kind !== 'number') expect(reason.toLowerCase(), at).not.toContain(q.answer.toLowerCase());
      if (q.kind === 'choice') expect(q.choices, at).toContain(v);
    });
  }
});
test('each question on the list asks after a known mistake, with the real reason first', () => {
  for (const { t, id, list, q } of all) { const known = list.filter(([g]) => mistakeWhy(q, guess(q, g))); expect(known.length, `${t} ${id}`).toBeGreaterThanOrEqual(1); for (const [g, reason] of known) { const s = slipFor(t, q, guess(q, g))!; expect(s[0]).toBe(reason); expect(new Set(s).size).toBe(3); } }
  const p = topicById('percent')!.deck.questions[0]; expect(slipFor('percent', p, '12345')).toBeUndefined(); expect(slipFor('percent', p, '40.50')).toBeUndefined(); expect(slipFor('deck-mine', p, '40')).toBeUndefined();
});
const race = (ids: string[]) => { const deck = topicById('percent')!.deck; return new RaceCtl({ topic: 'percent', deck, diff: 'medium', learner: 'middle', quick: true, clock: 'normal', seed: 3, order: ids.map((id) => deck.questions.find((q) => q.id === id)!), friends: false }); };
test('it asks twice a race at most, once a question, stops the clock and changes no score', () => {
  const c = race(['p2', 'p4', 'p5', 'p9', 'p15']); let asked = 0; c.readyClock();
  for (const g of ['10', '57', '12', '140', '75']) { const r = c.answer(g), before = JSON.stringify(c.me), a = c.askWhy(r, g); if (a) { asked++; expect(a.picks).toContain(a.real); expect(c.clock.stops).toContain('why'); expect(JSON.stringify(c.me)).toBe(before); expect(c.askWhy(r, g)).toBeNull(); c.hold('why', false); } c.answer(c.q.answer); c.next(); }
  expect(asked).toBe(2);
});
test('it never asks once an example is open, in the fix-it lap, or after a reload', () => {
  const c = race(['p2', 'p4', 'p5', 'p9', 'p15']); for (const g of ['991', '992', '993']) c.askWhy(c.answer(g), g); const r = c.answer('10'); expect(r.example).toBe(true); expect(c.askWhy(r, '10')).toBeNull(); c.closeExample(); expect(c.askWhy(c.answer('15'), '15')).toBeNull();
  const d = race(['p2', 'p4', 'p5', 'p9', 'p15']); d.restore(c.events); d.next(); if (d.reveal) d.next(); expect(d.askWhy(d.answer('57'), '57')).toBeNull();
});
