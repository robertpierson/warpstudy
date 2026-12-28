// The night sky: every idea is a star that lights when you still know it on a later day. Rules only, no page code.
import { REVIEW_DAYS } from './tuning.ts';
import { hash, rng, shuffle } from './rng.ts';
import type { Book, Star } from './save.ts';
import type { Alike, Deck, Question } from './types.ts';

const DAY = 86400000, WAIT = 8 * 3600000, MOST = 6;
/** Which day it is on this device, as a count. */
const dayNo = (ms: number) => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
const apart = (s: Star, now: number, days: number) => dayNo(now) - dayNo(s.last) >= days && now - s.last >= WAIT;
/** Time to ask again: 1, 3, 7, then 14 days after the last time. */
export const ready = (s: Star | undefined, now: number) => !!s && apart(s, now, REVIEW_DAYS[s.step]);
export type How = 'right' | 'help' | 'miss';
/** One answer on one idea. A star lights only for a right first answer on a later day. Says what changed. */
export function note(b: Book, key: string, now: number, how: How, o: { choice?: boolean; used?: string[]; sure?: boolean; first?: boolean } = {}): 'lit' | 'bright' | null {
  const s = b.stars[key]; if (!s) { b.stars[key] = { last: now, step: 0, days: 0, back: 0, lit: false, bright: false, missed: how === 'miss', sure: !!o.sure, used: (o.used ?? []).slice(-20) }; return null; }
  s.used = [...s.used.filter((x) => !o.used?.includes(x)), ...(o.used ?? [])].slice(-20);
  if (now < s.last) { s.last = now; return null; } // the device date moved back: nothing counts, and the wait starts over from here
  const later = apart(s, now, 1), was = s.lit, shone = s.bright; s.last = now; if (later) { s.back++; b.recall.tries++; if (o.first ?? how === 'right') b.recall.right++; }
  if (how === 'miss') { s.step = 0; s.days = 0; s.missed = true; s.sure = !!o.sure; return null; }
  if (how === 'help') { if (!s.lit) s.days = 0; return null; }
  if (!later) return null;
  s.step = Math.min(REVIEW_DAYS.length - 1, s.step + 1); s.days++; s.missed = s.sure = false; if (!o.choice || s.days > 1) s.lit = true; if (s.lit && s.days >= 3) s.bright = true;
  return s.bright && !shone ? 'bright' : s.lit && !was ? 'lit' : null;
}
/** Looking at the lesson again is practice too, so a star has to wait for another day after it. */
export function studied(b: Book, topic: string, now: number) { for (const [k, s] of Object.entries(b.stars)) if (k.startsWith(topic + '#') && now > s.last) s.last = now; }
/** In plain notes one card stands for several lines, so there each line is its own idea. */
export const starKey = (topic: string, deck: Deck, q: Question) => `${topic}#${deck.plain ? hash(q.source).toString(36) : q.card}`;
type Entry = { q: Question; also?: Question; l: { right: boolean; first: boolean; wrong: number; timeouts: number; clues: number; ex?: boolean; flagged: boolean; called: boolean; callHit: boolean } };
/** After a race, every idea in it gets its next date. */
export function flown(b: Book, topic: string, deck: Deck, log: Entry[], now: number) {
  const by = new Map<string, Entry[]>(); for (const e of log) if (!e.l.flagged) { const k = starKey(topic, deck, e.q); by.set(k, [...(by.get(k) ?? []), e]); }
  for (const [k, es] of by) { const miss = es.some(({ l }) => !l.right || l.wrong || l.timeouts || l.ex || l.clues > 1), first = es[0].l.first; note(b, k, now, miss ? 'miss' : first ? 'right' : 'help', { first, choice: es[0].q.kind === 'choice', used: es.flatMap((e) => [e.q.id, ...(e.also ? [e.also.id] : [])]), sure: es.some(({ l }) => l.called && !l.callHit) }); }
  return [...by.keys()];
}
export type Idea = { key: string; topic: string; title: string; deck: Deck; name: string; rule: string; card: number; qs: Question[]; fresh?: Question };
export type Shelf = [id: string, deck: Deck][];
export function ideasIn(topic: string, deck: Deck): Idea[] {
  const qs = deck.questions.filter((q) => q.level !== 'wormhole'), on = { topic, title: deck.title, deck };
  if (deck.plain) return qs.filter((q, i) => qs.findIndex((x) => x.source === q.source) === i).map((q) => ({ ...on, key: starKey(topic, deck, q), name: q.source, rule: q.source, card: q.card, qs: qs.filter((x) => x.source === q.source) }));
  return deck.lesson.cards.map((c, i) => ({ ...on, key: `${topic}#${i}`, name: c.name, rule: c.rule, card: i, qs: qs.filter((q) => q.card === i), fresh: c.newWorld }));
}
/** The first time back: something typed, with facts you haven't seen. Then the new world question, then whatever is left, oldest first. */
export function askNow(i: Idea, s: Star, skip: string[] = []): Question | undefined {
  const all = i.qs.filter((q) => !skip.includes(`${i.topic}/${q.id}`)), left = all.filter((q) => !s.used.includes(q.id)), typed = left.filter((q) => q.kind !== 'choice'), world = i.fresh && !s.used.includes(i.fresh.id) ? i.fresh : undefined;
  const level = (q: Question) => ({ easy: 1, medium: 0, hard: 2, wormhole: 3 })[q.level], by = (qs: Question[]) => [...qs].sort((a, b) => level(a) - level(b))[0], old = [...all, ...(i.fresh ? [i.fresh] : [])].sort((a, b) => s.used.indexOf(a.id) - s.used.indexOf(b.id));
  return (s.back ? world ?? by(typed) : by(typed) ?? world) ?? by(left) ?? old[0];
}
export type Item = { idea: Idea; q: Question };
/** Up to six ideas from every topic at once: missed ones first, then the ones that waited longest. keys: only these, ready or not. */
export function flight(b: Book, shelf: Shelf, now: number, seed: number, o: { keys?: string[]; skip?: string[]; seen?: (topic: string) => string[] } = {}): Item[] {
  const all = shelf.flatMap(([id, d]) => ideasIn(id, d)).filter((i) => b.stars[i.key] && (o.keys ? o.keys.includes(i.key) : ready(b.stars[i.key], now))), star = (i: Idea) => b.stars[i.key], wait = (i: Idea) => star(i).last + REVIEW_DAYS[star(i).step] * DAY;
  const list = all.sort((x, y) => Number(star(y).sure) - Number(star(x).sure) || Number(star(y).missed) - Number(star(x).missed) || wait(x) - wait(y)).flatMap((idea) => { const s = star(idea), q = askNow(idea, o.seen ? { ...s, used: [...o.seen(idea.topic), ...s.used] } : s, o.skip); return q ? [{ idea, q }] : []; });
  const got: Item[] = [], count = (t: string) => got.filter((x) => x.idea.topic === t).length; for (const most of [MOST / 2, MOST]) for (const x of list) if (got.length < MOST && !got.includes(x) && count(x.idea.topic) < most) got.push(x); // no topic takes every seat while another one waits
  const r = rng(seed), rest = shuffle(got, r), out: Item[] = [], sure = rest.findIndex((x) => star(x.idea).sure); if (sure > 0) rest.unshift(...rest.splice(sure, 1));
  while (rest.length) { const last = out.at(-1)?.idea.topic, n = (t: string) => rest.filter((x) => x.idea.topic === t).length, can = rest.filter((x) => x.idea.topic !== last), next = !out.length ? rest[0] : can.length ? can.reduce((a, x) => (n(x.idea.topic) > n(a.idea.topic) ? x : a)) : rest[0]; out.push(...rest.splice(rest.indexOf(next), 1)); }
  return out;
}
/** The one look-alike pair that fits this flight. */
export const alikeFor = (items: Item[]): { topic: string; deck: Deck; pair: Alike } | undefined => items.map((x) => x.idea).filter((i) => i.deck.alike).map((i) => ({ topic: i.topic, deck: i.deck, pair: i.deck.alike! })).at(-1);
export type Light = 0 | 1 | 2 | 3; // not flown, flown, lit, bright
export const light = (s?: Star): Light => (!s ? 0 : s.bright ? 3 : s.lit ? 2 : 1);
export type Group = { id: string; title: string; at: Light[] };
/** Topics with at least one star, in shelf order. */
export const groups = (b: Book, shelf: Shelf): Group[] => shelf.map(([id, d]) => ({ id, title: d.title, at: ideasIn(id, d).map((i) => light(b.stars[i.key])) })).filter((g) => g.at.some(Boolean));
export const whole = (g: Group) => g.at.length > 0 && g.at.every((x) => x > 1);
/** The day after, for the preview: a copy, so nothing real can change. */
export const copyOf = (b: Book): Book => structuredClone({ stars: b.stars, recall: b.recall });
