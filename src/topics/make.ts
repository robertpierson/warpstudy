import type { Card, Check, Deck, Kind, QLevel, Question } from '../types.ts';
/** Short way to write a question as data. */
export type Q = { c?: string[]; a?: string[]; cl: [string, string, string]; st?: string[]; w: string; s?: number; m?: [string, string][]; ck?: Check; src: string };
export const q = (id: string, card: number, level: QLevel, kind: Kind, ask: string, answer: string, x: Q): Question => ({
  id, card, level, kind, ask, answer, accept: x.a ?? [], ...(x.c ? { choices: x.c } : {}), clues: x.cl, steps: x.st ?? [x.w], why: x.w, seconds: x.s ?? 0,
  mistakes: (x.m ?? []).map(([answer, why]) => ({ answer, why })), ...(x.ck ? { check: x.ck } : {}), source: x.src,
});
export const twin = (of: string, t: Question): Question => ({ ...t, id: of + 't', twinOf: of });
export const card = (example: string, ask: string, choices: string[], right: string, wrongWhy: string[], why: string, rule: string, name: string): Card => ({ example, ask, choices, right, why, rule, name, wrongWhy });
export const deck = (d: Omit<Deck, 'v' | 'lang'>): Deck => ({ v: 1, lang: 'en', ...d });
type M2 = [string, string][];
/** Pick-one question. others: wrong choices with the reason each is wrong. order: where the right one sits. */
export const ch = (id: string, c: number, lv: QLevel, ask: string, right: string, others: M2, cl: [string, string, string], w: string, src: string, order = 1, st?: string[]): Question => { const list = others.map((o) => o[0]); list.splice(order % (list.length + 1), 0, right); return q(id, c, lv, 'choice', ask, right, { c: list, cl, w, m: others, src, st }); };
export const tx = (id: string, c: number, lv: QLevel, ask: string, right: string, a: string[], m: M2, cl: [string, string, string], w: string, src: string, st?: string[]): Question => q(id, c, lv, 'text', ask, right, { a, m, cl, w, src, st });
/** Number question. sum: worked out by the game's own code to check the answer. */
export const nu = (id: string, c: number, lv: QLevel, ask: string, right: string, sum: string | Check, m: M2, cl: [string, string, string], w: string, src: string, st?: string[]): Question => q(id, c, lv, 'number', ask, right, { m, cl, w, src, st, ...(sum ? { ck: typeof sum === 'string' ? { how: 'sum' as const, of: sum } : sum } : {}) });
export const ex = (id: string, c: number, lv: QLevel, ask: string, right: string, ck: Check, m: M2, cl: [string, string, string], w: string, src: string, st: string[]): Question => q(id, c, lv, 'expression', ask, right, { m, cl, w, src, st, ck });
export const pairUp = (main: Question[], twins: Question[]) => [...main, ...twins.map((t, i) => twin(main[i].id, t))];
