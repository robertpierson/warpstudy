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
