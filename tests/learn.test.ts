import { describe, expect, it } from 'vitest';
import { RaceCtl } from '../src/racectl.ts';
import { practice, understood } from '../src/learn.ts';
import { TOPICS } from '../src/topics/index.ts';
import type { Question } from '../src/types.ts';

const deck = TOPICS.find((t) => t.id === 'percent')!.deck, base = deck.questions.filter((q) => !q.twinOf && q.level !== 'wormhole' && q.kind !== 'choice');
const card = base.map((q) => q.card).find((c) => base.filter((q) => q.card === c).length >= 2)!, two = base.filter((q) => q.card === card).slice(0, 2);
const race = (order: Question[]) => new RaceCtl({ topic: 'percent', deck, diff: 'medium', learner: 'middle', quick: true, clock: 'off', seed: 1, order, friends: false });
const right = (c: RaceCtl) => { c.answer(c.q.answer); c.next(); }, wrong = (c: RaceCtl, n = 1) => { for (let i = 0; i < n; i++) c.answer(String(987654 + Math.random() * 1e6 | 0)); };
const lost = (c: RaceCtl) => { while (!c.reveal) { wrong(c); if (c.example) c.closeExample(); } c.next(); };
const state = (c: RaceCtl, end?: { card: number; right: boolean }) => understood(c, end).map((x) => x.state);

describe('what the results say you understand', () => {
  it('Knew it only when it was right with no miss', () => {
    const a = race(two); right(a); right(a); expect(understood(a)).toMatchObject([{ card, state: 'knew', n: 2, m: 2 }]);
    const b = race([two[0]]); b.clue(); right(b); expect(state(b)).toEqual(['shaky']);
    const c = race(two); right(c); c.clue(); right(c); expect(state(c)).toEqual(['knew']);
  });
  it('Fixed it only when new facts came out right alone after a miss', () => {
    const a = race(two); wrong(a); right(a); right(a); expect(state(a)).toEqual(['fixed']);
    const b = race([two[0]]); wrong(b); right(b); expect(state(b)).toEqual(['shaky']);
    const c = race(two); right(c); wrong(c); right(c); expect(state(c)).toEqual(['shaky']);
    const d = race([two[0]]); lost(d); expect(state(d)).toEqual(['shaky']); expect(state(d, { card, right: true })).toEqual(['fixed']);
  });
  it('a miss on the last question is never hidden', () => { const a = race(two); right(a); right(a); expect(state(a, { card, right: false })).toEqual(['shaky']); expect(state(a, { card: card + 1, right: false })).toEqual(['knew']); });
  it('practice is on that idea, never the same facts twice, and new ones first', () => { const a = race(two), p = practice(a, card); expect(p.length).toBeGreaterThan(0); expect(p.every((q) => q.card === card)).toBe(true); expect(p.some((q) => two.includes(q))).toBe(false); expect(new Set(p.map((q) => q.twinOf ?? q.id)).size).toBe(p.length); });
});
