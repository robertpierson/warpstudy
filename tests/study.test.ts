import { expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { pickQuestions } from '../src/racectl.ts';
import { SIX, sixes } from '../src/study.ts';
it('the before and after sixes cover the same ideas with different questions, and the race repeats none of them', () => {
  for (const t of TOPICS) for (let seed = 0; seed < 40; seed++) {
    const { study: s, rest } = sixes(t.deck, seed), ids = [...s.before, ...s.after].map((q) => q.id); expect(new Set(ids).size, t.id).toBe(SIX * 2); s.before.forEach((q, i) => { expect(q.card).toBe(s.after[i].card); expect(q.level).toBe(s.after[i].level); expect(q.ask).not.toBe(s.after[i].ask); });
    expect(new Set(s.before.map((q) => q.card)).size).toBeGreaterThanOrEqual(Math.min(3, t.deck.lesson.cards.length)); const race = pickQuestions(rest, { diff: 'medium', learner: 'middle', quick: false, seed }).order; expect(race.length).toBe(t.deck.big ? 6 : 10); expect(race.some((q) => ids.includes(q.id) || ids.includes(q.twinOf ?? ''))).toBe(false);
  }
});
