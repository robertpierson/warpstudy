// Picks the solved example for a question, and refuses one that is wrong or too close to it.
import { feq, readNumber } from './answers.ts';
import { gives, mathAgrees, squash } from './check.ts';
import type { Deck, Example, Question } from './types.ts';
const nums = (s: string) => (s.match(/\d[\d,]*(\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, '')).sort().join(' ');
const value = (s: string) => { const r = readNumber(s); return r.ok ? r.value : null; };
/** Why this example can't help with this question, or null when it is fine. */
export function exampleProblem(e: Example, q: Question): string | null {
  const v = value(e.answer), math = e.check && { answer: e.answer, kind: e.check.how === 'derivative' && e.check.from === undefined ? 'expression' : 'number', check: e.check } as Question;
  if (e.steps.length < 2 || e.steps.length > 6 || new Set(e.steps.map(squash)).size !== e.steps.length) return 'steps';
  if (math ? !mathAgrees(math) && !(v && mathAgrees({ ...math, answer: `${toNum(v)}` })) : !!v || /\^/.test(e.answer)) return 'math';
  if (squash(e.ask) === squash(q.ask) || (nums(e.ask) !== '' && nums(e.ask) === nums(q.ask))) return 'same facts';
  const a = value(q.answer); if (v && a && !/[a-z]{3}/i.test(e.answer + q.answer) && feq(v, a)) return 'same answer';
  if (!a && !gives(q.ask, q) && (squash(e.answer) === squash(q.answer) || gives([e.ask, ...e.steps, e.answer].join(' '), q))) return 'gives the answer';
  return null;
}
const toNum = (f: { n: bigint; d: bigint }) => (f.d === 1n ? `${f.n}` : `${f.n}/${f.d}`);
/** The example for this question. None is better than a wrong one: the screen then shows the note line and the lesson card. */
export function exampleFor(deck: Deck, q: Question): Example | undefined {
  const id = q.twinOf ?? q.id, all = deck.examples ?? [], twins = deck.questions.filter((x) => x.id !== q.id && (x.twinOf ?? x.id) === id);
  const mine = [...all.filter((e) => e.for?.includes(id)), ...all.filter((e) => !e.for && e.card === q.card)], ok = (...fine: (string | null)[]) => mine.find((e) => fine.includes(exampleProblem(e, q)) && twins.every((x) => [null, 'same answer'].includes(exampleProblem(e, x))));
  return ok(null) ?? ok(null, 'same answer');
}
export type Pic = { kind: 'bars' | 'chain' | 'ten' | 'parts'; rows: { t: string; n: number[] }[] };
/** Reads a small picture from its one line of text, like "bars:$120=120,$90=90". Anything odd means no picture. */
export function readPic(s: string | undefined): Pic | null {
  const m = /^(bars|chain|ten|parts):(.+)$/.exec(s ?? ''); if (!m) return null; const kind = m[1] as Pic['kind'];
  const rows = m[2].split(',').map((r) => { const [t, v] = kind === 'bars' ? [r.slice(0, r.lastIndexOf('=')), r.slice(r.lastIndexOf('=') + 1)] : [r, r], n = kind === 'chain' ? [] : v.split('/').map(Number); return { t: t.trim().slice(0, 18), n }; });
  const want = { bars: 1, chain: 0, ten: 3, parts: 2 }[kind]; return rows.length < 2 || rows.length > 4 || rows.some((r) => !r.t || r.n.length !== want || r.n.some((x) => !Number.isFinite(x) || x < 0)) ? null : { kind, rows };
}
/** The notes around one line: what comes before it, the line, and what comes after. */
export function noteAround(notes: string | undefined, source: string): [string, string, string] {
  const i = (notes ?? '').indexOf(source); if (i < 0 || !source) return ['', source, ''];
  const near = (t: string) => t.split('\n').map((x) => x.trim()).filter(Boolean), a = near(notes!.slice(0, i)).at(-1) ?? '', b = near(notes!.slice(i + source.length))[0] ?? '';
  return [a.length > 130 ? `...${a.slice(-120)}` : a, source, b.length > 130 ? `${b.slice(0, 120)}...` : b];
}
