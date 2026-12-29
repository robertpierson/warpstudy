// One link that cannot get stuck: the whole race is inside it, squeezed, with a checksum. No server holds anything.
import { readDeck } from './check.ts';
import { playNow } from './playnow.ts';
import { ITEMS, KINDS, mendEq } from './items.ts';
import { DIFFICULTY, LEARNERS, type Difficulty, type Learner } from './tuning.ts';
import type { ClockSetting } from './clock.ts';
import { fixFor } from './racectl.ts';
import type { Run } from './save.ts';
import type { Deck, Question } from './types.ts';
export type Shared = { room: string; topic: string; title: string; deck?: Deck; diff: Difficulty; learner: Learner; clock: ClockSetting; quick: boolean; seed: number; order: string[]; worm?: string; runs: Run[]; looked?: number; from?: string; live?: string };
export const MAX_RUNS = 6, DISCORD = 1900, CUT = 'This link got cut off. Ask for it again.';
const DIFFS = Object.keys(DIFFICULTY) as Difficulty[], WHO = LEARNERS.map((l) => l.id) as Learner[], CLOCKS: ClockSetting[] = ['normal', '1.5', '2', 'off'], LV = ['easy', 'medium', 'hard', 'wormhole'], KD = ['number', 'text', 'expression', 'choice'];
export const b64 = (u: Uint8Array) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
/** Every single-letter change gives a different sum. */
export const sum = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36).padStart(7, '0'); };
async function through(u: Uint8Array, t: GenericTransformStream, max: number) {
  const r = new Blob([u as BlobPart]).stream().pipeThrough(t as unknown as ReadableWritablePair<Uint8Array, Uint8Array>).getReader(), out: Uint8Array[] = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > max) { await r.cancel().catch(() => {}); throw Error('too big'); } out.push(value); }
  const all = new Uint8Array(n); let at = 0; for (const x of out) { all.set(x, at); at += x.length; } return all;
}
const cleanName = (s: unknown) => (typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 16) : '') || 'Pilot';
export const newRoom = () => { const u = crypto.getRandomValues(new Uint8Array(4)); return b64(u); };
/** The secret for one live race: 128 random bits, carried only in that race's link. */
/** A party code you can read out loud: 12 letters and numbers, with no I, O, 0 or 1. Inside it is as long as any other room name. */
const PARTY = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', ROOM = 'warpstudy-';
export const newParty = () => ROOM + [...crypto.getRandomValues(new Uint8Array(12))].map((b) => PARTY[b & 31]).join('');
export const partyWords = (room: string) => room.slice(ROOM.length).replace(/(.{4})(?=.)/g, '$1-');
/** The room a party link or a typed code means, or nothing. */
export function partyCode(text: string): string | null { const m = /#p=([\w-]+)/.exec(text), t = m ? m[1] : text.trim(); if (m && /^[\w-]{22}$/.test(t)) return t; const c = t.toUpperCase().replace(/[\s-]/g, ''); return /^[2-9A-HJ-NP-Z]{12}$/.test(c) ? ROOM + c : null; }
export const newSecret = () => b64(crypto.getRandomValues(new Uint8Array(16)));
/** A run from outside: right shape, never falling, never past what an answer can fly. */
export function mendRun(r: unknown): Run | null {
  const o = r as Run; if (!o || typeof o !== 'object' || !Array.isArray(o.d) || !o.d.length || o.d.length > 12) return null; let was = 0; const d: number[] = []; for (const x of o.d) { if (typeof x !== 'number' || !Number.isFinite(x) || x < was || x - was > 200) return null; was = Math.round(x); d.push(was); } if (was > 1700) return null; const small = (x: unknown) => (typeof x === 'number' && x >= 0 && x <= 12 ? Math.floor(x) : 0);
  return { name: cleanName(o.name), eq: mendEq(o.eq), d, ...(o.own ? { own: true } : {}), first: small(o.first), fixed: small(o.fixed) };
}
const packQ = (q: Question, trim: boolean) => [q.id, q.card, LV.indexOf(q.level), KD.indexOf(q.kind), q.ask, q.answer, q.accept, q.choices ?? 0, q.clues, trim ? 0 : q.steps, q.why, q.seconds, q.mistakes.slice(0, trim ? 1 : 9).map((m) => [m.answer, m.why]), q.check ? [q.check.how, q.check.of, q.check.from ?? 0, q.check.to ?? 0] : 0, q.source, q.twinOf ?? 0];
type A = unknown[]; const arr = (x: unknown): A => (Array.isArray(x) ? x : []);
const openQ = (x: unknown) => { const a = arr(x), c = arr(a[13]); return { id: a[0], card: a[1], level: LV[a[2] as number], kind: KD[a[3] as number], ask: a[4], answer: a[5], accept: a[6], ...(a[7] ? { choices: a[7] } : {}), clues: a[8], steps: a[9] || [a[10]], why: a[10], seconds: a[11], mistakes: arr(a[12]).map((m) => ({ answer: arr(m)[0], why: arr(m)[1] })), ...(a[13] ? { check: { how: c[0], of: c[1], from: c[2], to: c[3] } } : {}), source: a[14], ...(a[15] ? { twinOf: a[15] } : {}) }; };
const edge = (q: Question) => [q.ask, q.answer, q.choices ?? 0, q.why, q.card, q.source, q.kind, q.accept], openEdge = (x: unknown, id: string) => { const a = arr(x); return { id, ask: a[0], answer: a[1], ...(a[2] ? { choices: a[2] } : {}), why: a[3], card: a[4], source: a[5], kind: a[6], accept: a[7], clues: ['', '', ''], steps: [], seconds: 0, mistakes: [], level: 'easy' }; };
function packDeck(d: Deck, used: string[] | null) {
  const qs = used ? d.questions.filter((q) => used.includes(q.id)) : d.questions, L = d.lesson;
  return [d.title, d.lang, d.level, d.big ? 1 : 0, d.plain ? 1 : 0, used ? '' : d.notesText ?? '', edge(d.before), edge(d.after), L.bigIdea, L.comparison, used ? [] : (L.worked ?? []), L.cards.map((c) => [c.example, c.ask, c.choices, c.right, c.why, c.rule, c.name]), qs.map((q) => packQ(q, !!used)), used ? 1 : 0, used ? 0 : d.examples ?? 0, used ? 0 : L.cards.map((c) => (c.newWorld ? [packQ(c.newWorld, false), c.same ?? ''] : 0))];
}
function openDeck(x: unknown): Deck | null {
  const a = arr(x), trimmed = a[13] === 1, notes = typeof a[5] === 'string' ? a[5] : '';
  const raw = { v: 1, title: a[0], lang: a[1], level: a[2], big: a[3] === 1, ...(trimmed ? {} : { notesText: notes }), before: openEdge(a[6], 'before'), after: openEdge(a[7], 'after'), lesson: { bigIdea: a[8], comparison: a[9], worked: a[10], cards: arr(a[11]).map((c, i) => { const b = arr(c), n = arr(arr(a[15])[i]); return { ...(n.length ? { newWorld: openQ(n[0]), same: n[1] } : {}), example: b[0], ask: b[1], choices: b[2], right: b[3], why: b[4], rule: b[5], name: b[6] }; }) }, questions: arr(a[12]).map(openQ), examples: arr(a[14]) };
  const d = readDeck(JSON.stringify(raw), undefined, true).deck; if (d) { if (a[4] === 1) d.plain = true; if (notes) d.notesText = notes; } return d;
}
const packRun = (r: Run) => [r.name, KINDS.map((k) => r.eq[k]), r.d, r.own ? 1 : 0, r.first ?? 0, r.fixed ?? 0], openRun = (x: unknown) => { const a = arr(x), e = arr(a[1]); return mendRun({ name: a[0], eq: Object.fromEntries(KINDS.map((k, i) => [k, e[i]])), d: a[2], own: a[3] === 1, first: a[4], fixed: a[5] }); };
const same = (a: Deck, b: Deck) => JSON.stringify(a.questions.map((q) => [q.id, q.ask, q.answer])) === JSON.stringify(b.questions.map((q) => [q.id, q.ask, q.answer]));
/** Text for the race. trim: only this race's questions and the ones its fix-it lap can bring back, one mistake each, no steps. */
export async function pack(s: Shared, ready: (id: string) => Deck | undefined, trim = false): Promise<string> {
  const deck = s.deck, known = ready(s.topic); let kind: unknown = s.topic, order: unknown[] = s.order, worm: unknown = s.worm ?? 0;
  if (known) { order = s.order.map((id) => known.questions.findIndex((q) => q.id === id)); worm = s.worm ? known.questions.findIndex((q) => q.id === s.worm) : 0; }
  else if (deck?.plain && deck.notesText && same(playNow(deck.notesText).deck ?? deck, deck) && playNow(deck.notesText).deck) kind = [deck.notesText];
  else if (deck) kind = packDeck(deck, trim ? [...s.order, ...s.order.flatMap((id) => { const q = deck.questions.find((x) => x.id === id), f = q && fixFor(deck, q, s.order); return f ? [f.id] : []; }), ...(s.worm ? [s.worm] : [])] : null); else throw Error('no deck');
  const body = JSON.stringify([1, s.room, kind, DIFFS.indexOf(s.diff), WHO.indexOf(s.learner), CLOCKS.indexOf(s.clock), s.quick ? 1 : 0, s.seed, order, worm, s.runs.slice(-MAX_RUNS).map(packRun), s.looked ?? 0, s.from ?? '', s.live ?? '']);
  const z = b64(await through(new TextEncoder().encode(body), new CompressionStream('deflate-raw'), 4e6)); return `R1${sum(z)}${z}`;
}
export type Opened = { ok: true; race: Shared } | { ok: false; say: string };
/** Reads a race out of a link, or any text with one in it. */
export async function unpack(text: string, ready: (id: string) => Deck | undefined): Promise<Opened> {
  const bad = (say = CUT): Opened => ({ ok: false, say }), m = text.match(/R1([0-9a-z]{7})([\w-]{16,})/); if (!m || text.length > 600000) return bad(text.length > 600000 ? 'That is too big to be a race.' : /R1|#r=/.test(text) ? CUT : 'I could not find a race in that. Paste the whole link.');
  if (sum(m[2]) !== m[1]) return bad();
  try {
    const a = arr(JSON.parse(new TextDecoder().decode(await through(unb64(m[2]), new DecompressionStream('deflate-raw'), 600000)))); if (a[0] !== 1) return bad('This race was made by a newer version. Refresh the page and try again.');
    let topic = '', deck: Deck | undefined; if (typeof a[2] === 'string') { topic = a[2]; deck = ready(topic); if (!deck) return bad('I don\'t have that topic yet. Refresh the page and try again.'); } else if (Array.isArray(a[2]) && a[2].length === 1 && typeof a[2][0] === 'string') deck = playNow(a[2][0]).deck ?? undefined; else deck = openDeck(a[2]) ?? undefined;
    if (!deck) return bad('The questions in this race did not pass the checks, so I can\'t open it.'); const byIndex = !!topic, id = (x: unknown) => (byIndex ? deck!.questions[x as number]?.id : deck!.questions.find((q) => q.id === x)?.id), order = arr(a[8]).slice(0, 10).map(id).filter((x): x is string => !!x);
    if (!order.length || order.length !== arr(a[8]).length) return bad('Some questions in this race did not pass the checks, so it would not be fair. Ask for a new link.'); const worm = a[9] === 0 ? undefined : id(a[9]);
    return { ok: true, race: { room: typeof a[1] === 'string' && /^[\w-]{4,8}$/.test(a[1]) ? a[1] : newRoom(), topic, title: deck.title, deck, diff: DIFFS[a[3] as number] ?? 'medium', learner: WHO[a[4] as number] ?? 'middle', clock: CLOCKS[a[5] as number] ?? 'normal', quick: a[6] === 1, seed: typeof a[7] === 'number' ? a[7] >>> 0 : 1, order, worm, runs: arr(a[10]).slice(0, MAX_RUNS).map(openRun).filter((r): r is Run => !!r && (r.d.length === order.length || r.d.length === order.length + 1)), looked: typeof a[11] === 'number' ? Math.max(0, Math.min(999, Math.floor(a[11]))) : 0, from: a[12] ? cleanName(a[12]) : undefined , ...(typeof a[13] === 'string' && /^[\w-]{22}$/.test(a[13]) ? { live: a[13] } : {}) } };
  } catch { return bad(); }
}
/** A finished run, small enough for a text message: always under 150 characters. */
export function runCode(room: string, r: Run): string {
  let name = cleanName(r.name), nb = new TextEncoder().encode(name); while (nb.length > 40) { name = [...name].slice(0, -1).join(''); nb = new TextEncoder().encode(name); }
  const rb = unb64(room).slice(0, 6), b = [rb.length, ...rb, ...KINDS.map((k) => Math.max(0, ITEMS[k].findIndex((i) => i.id === r.eq[k]))), (r.own ? 128 : 0) | r.d.length, ((r.first ?? 0) << 4) | Math.min(15, r.fixed ?? 0), ...r.d.flatMap((x) => [x >> 8, x & 255]), ...nb], z = b64(Uint8Array.from(b)); return `F1${sum(z)}${z}`;
}
export function readRun(text: string): { ok: true; room: string; run: Run } | { ok: false; say: string } {
  const bad = (say: string) => ({ ok: false as const, say }), m = text.match(/F1([0-9a-z]{7})([\w-]{16,190})/); if (!m) return bad('I could not find a run code in that. It starts with F1.'); if (sum(m[2]) !== m[1]) return bad('That code got cut off. Ask for it again.');
  try { const u = unb64(m[2]); let at = 0; const n = u[at++], room = b64(u.slice(at, at + n)); at += n; const eq = Object.fromEntries(KINDS.map((k) => [k, ITEMS[k][u[at++]]?.id])), f = u[at++], x = u[at++], d = Array.from({ length: f & 127 }, () => { const v = (u[at] << 8) | u[at + 1]; at += 2; return v; }), run = mendRun({ name: new TextDecoder().decode(u.slice(at)), eq, d, own: f > 127, first: x >> 4, fixed: x & 15 }); return run ? { ok: true, room, run } : bad('That code does not hold a real run.'); } catch { return bad('That code got cut off. Ask for it again.'); }
}
/** The desktop app has no address of its own, so its links open the website. The front page passes them on to the game. */
export const SITE = 'https://robertpierson.github.io/warpstudy/';
const front = (base: string) => (base.startsWith('http') ? base : SITE).split('#')[0].split('?')[0].replace(/play\.html$/, '');
export const linkFor = (code: string, base = location.href) => `${front(base)}#r=${code}`;
/** A party link holds only the party's secret. The race comes later, from whoever picks the notes. */
export const partyLink = (secret: string, base = location.href) => `${front(base)}#p=${secret.replace(ROOM, '')}`;
export const fileFor = (title: string, link: string) => `A WarpStudy race: ${title}\nOpen the game, press Friends, then paste it. Or open this link:\n\n${link}\n`;
