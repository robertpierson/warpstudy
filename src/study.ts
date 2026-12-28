// The #test page's question sets.
import { rng, shuffle } from './rng.ts';
import type { Deck, Question } from './types.ts';
export const SIX = 6;
export type Study = { before: Question[]; after: Question[]; got: boolean[]; done?: boolean[] };
/** Pairs of twins: one half before, the other half after, so both sixes cover the same ideas with different facts. The race gets neither half. */
export function sixes(deck: Deck, seed: number): { study: Study; rest: Deck } {
  const ok = deck.questions.filter((q) => !q.twinOf && q.level !== 'wormhole' && q.level !== 'hard' && deck.questions.some((t) => t.twinOf === q.id && t.card === q.card && t.level === q.level)), mixed = shuffle(ok, rng(`${seed}`)), pick: Question[] = [];
  while (pick.length < Math.min(SIX, ok.length)) { const seen = (c: number) => pick.filter((p) => p.card === c).length, next = mixed.filter((q) => !pick.includes(q)).sort((a, b) => seen(a.card) - seen(b.card))[0]; pick.push(next); } // spread over the lesson cards
  const twins = pick.map((q) => deck.questions.find((t) => t.twinOf === q.id)!), swap = pick.map((_, i) => (i + seed) % 2 === 1), used = new Set([...pick, ...twins].map((q) => q.id));
  return { study: { before: pick.map((q, i) => (swap[i] ? twins[i] : q)), after: pick.map((q, i) => (swap[i] ? q : twins[i])), got: [] }, rest: { ...deck, questions: deck.questions.filter((q) => !used.has(q.id)) } };
}
