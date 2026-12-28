import { expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { checkChoice } from '../src/answers.ts';
import type { Question } from '../src/types.ts';
// A player who never saw the lesson and guesses from how the choices look. Typed questions give them nothing to go on.
const bag = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []), shared = (a: string, b: string) => { const B = bag(b); return [...bag(a)].filter((w) => B.has(w)).length; };
const GUESS: Record<string, (q: Question, c: string) => number> = {
  longest: (_, c) => c.length, shortest: (_, c) => -c.length, 'sounds like the question': (q, c) => shared(c, q.ask) * 100 + c.length, 'sounds like the clues': (q, c) => shared(c, q.clues.join(' ')) * 100 + c.length,
  'like the other choices': (q, c) => q.choices!.reduce((n, o) => n + shared(c, o), 0), 'first one': (q, c) => -q.choices!.indexOf(c), 'last one': (q, c) => q.choices!.indexOf(c),
};
it.each(TOPICS.map((t) => [t.id, t.deck] as const))('guessing from the wording alone scores under Cruise: %s', (_, d) => {
  for (const [name, rate] of Object.entries(GUESS)) for (const lv of ['medium', 'hard']) {
    const got = d.questions.filter((q) => q.level === lv).map((q) => { if (q.kind !== 'choice') return 30; const order = q.choices!.map((c, i) => ({ i, r: rate(q, c) })).sort((a, b) => b.r - a.r), at = order.findIndex((o) => checkChoice(q, o.i)); return at === 0 ? 100 : at === 1 && q.choices!.length > 2 ? 60 : 30; });
    expect(got.reduce((a, b) => a + b, 0) / got.length, `${name}, ${lv}`).toBeLessThan(60);
  }
});
