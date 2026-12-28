import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { checkQuestion } from '../src/check.ts';
import { checkAnswer, checkChoice, mistakeWhy } from '../src/answers.ts';
const words = (s: string) => (s.match(/\S+/g) ?? []).length;
describe.each(TOPICS.map((t) => [t.id, t] as const))('topic %s', (_id, t) => {
  const d = t.deck, main = d.questions.filter((q) => !q.twinOf), n = (l: string) => main.filter((q) => q.level === l).length;
  it('every question passes the same checks as any AI deck', () => { expect(d.questions.map((q) => [q.id, checkQuestion(q, d.lesson.cards.length, d.notesText)]).filter((r) => r[1])).toEqual([]); });
  it('has enough of each level and a twin for every question', () => {
    if (d.big) expect([n('easy'), n('medium'), n('hard'), n('wormhole')]).toEqual([4, 4, 4, 0]); else { expect(n('easy')).toBeGreaterThanOrEqual(6); expect(n('medium')).toBeGreaterThanOrEqual(7); expect(n('hard')).toBeGreaterThanOrEqual(7); expect(n('wormhole')).toBe(2); }
    expect(main.filter((q) => !d.questions.some((x) => x.twinOf === q.id && x.level === q.level)).map((q) => q.id)).toEqual([]);
    expect(new Set(d.questions.map((q) => q.id)).size).toBe(d.questions.length); expect(new Set(d.questions.map((q) => q.ask)).size).toBe(d.questions.length);
    for (const l of ['easy', 'medium', 'hard']) expect(main.filter((q) => q.level === l && q.kind === 'choice').length / n(l), l).toBeLessThanOrEqual(0.5);
    expect(main.filter((q) => q.level === 'wormhole' && q.kind === 'choice').length).toBe(0);
  });
  it('mistakes are wrong, explained and matched', () => { for (const q of d.questions) { expect(q.mistakes.length, q.id).toBeGreaterThan(0); for (const m of q.mistakes) { expect(m.why.length).toBeGreaterThan(8); expect(mistakeWhy(q, m.answer), q.id).toBeTruthy(); if (q.kind !== 'choice') expect(checkAnswer({ ...q, mistakes: [] }, m.answer).v, `${q.id} ${m.answer}`).not.toBe('right'); } if (q.kind === 'choice') expect(q.choices!.filter((_, i) => !checkChoice(q, i)).every((c) => mistakeWhy(q, c)), q.id).toBe(true); } });
  it('lesson screens stay at 45 words or fewer', () => {
    expect(words(d.lesson.bigIdea + ' ' + d.lesson.comparison)).toBeLessThanOrEqual(45); expect(d.lesson.cards.length).toBeGreaterThanOrEqual(3); expect(d.lesson.cards.length).toBeLessThanOrEqual(5);
    for (const c of d.lesson.cards) { expect(words([c.example, c.ask, ...c.choices].join(' ')), c.name).toBeLessThanOrEqual(45); expect(words([c.why, c.rule, c.whyTrue ?? '', 'It is called', c.name].join(' ')), c.name).toBeLessThanOrEqual(45); expect(c.choices).toContain(c.right); c.choices.forEach((x, i) => { if (x !== c.right) expect(c.wrongWhy?.[i], x).toBeTruthy(); }); }
  });
  it('before and after check the same idea with new facts', () => { for (const q of [d.before, d.after]) expect(q.choices!.filter((_, i) => checkChoice(q, i)).length).toBe(1); expect(d.before.card).toBe(d.after.card); expect(d.before.ask).not.toBe(d.after.ask); });
});
