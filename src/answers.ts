// Decides right, wrong or "try again". Try again is always free. Code decides, never the AI.
import type { Question } from './types.ts';
import { checkExpression, parse, equalNodes, evalNode, type Verdict } from './expr.ts';

export type Frac = { n: bigint; d: bigint };
const gcd = (a: bigint, b: bigint): bigint => (b ? gcd(b, a % b) : a < 0n ? -a : a);
export const frac = (n: bigint, d = 1n): Frac => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
export const fadd = (a: Frac, b: Frac) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const fsub = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const fmul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
export const fdiv = (a: Frac, b: Frac) => frac(a.n * b.d, a.d * b.n);
export const feq = (a: Frac, b: Frac) => a.n === b.n && a.d === b.d;
export const toFloat = (f: Frac) => Number(f.n) / Number(f.d);

const clean = (s: string) => s.normalize('NFKC').replace(/[−–—]/g, '-').replace(/⁄/g, '/').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();

const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
export function wordNumber(s: string): bigint | null {
  const w = s.toLowerCase().replace(/-/g, ' ').replace(/\band\b/g, ' ').trim().split(/\s+/);
  let total = 0, part = 0, last = 1e9;
  if (!w[0]) return null;
  for (const x of w) {
    const one = ONES.indexOf(x), ten = TENS.indexOf(x);
    if (one >= 0) { if (last < 20 || (last < 100 && one > 9)) return null; part += one; last = one < 10 ? 9 : 19; }
    else if (ten >= 0) { if (last < 100) return null; part += (ten + 2) * 10; last = 99; }
    else if (x === 'hundred' && part > 0 && part < 10) { part *= 100; last = 100; }
    else if ((x === 'thousand' || x === 'million') && part > 0) { total += part * (x === 'thousand' ? 1e3 : 1e6); part = 0; last = 1e9; }
    else return null;
  }
  return BigInt(total + part);
}
function decimal(s: string): Frac | null {
  const m = /^(-?)(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (!m[2] && !m[3])) return null;
  const f = m[3] ?? '';
  return frac(BigInt((m[2] || '0') + f) * (m[1] ? -1n : 1n), 10n ** BigInt(f.length));
}
export type NumRead = { ok: true; value: Frac; places: number; unit: string } | { ok: false; say: string };
const UNIT: Record<string, string> = {
  '$': 'dollar', usd: 'dollar', buck: 'dollar', '£': 'pound', '€': 'euro', '%': 'percent', cent: 'cent', '¢': 'cent',
  cm: 'centimeter', centimetre: 'centimeter', mm: 'millimeter', millimetre: 'millimeter', m: 'meter', metre: 'meter', km: 'kilometer', kilometre: 'kilometer',
  g: 'gram', kg: 'kilogram', mg: 'milligram', s: 'second', sec: 'second', min: 'minute', h: 'hour', hr: 'hour', l: 'liter', litre: 'liter', ml: 'milliliter',
  ft: 'foot', feet: 'foot', in: 'inch', inche: 'inch', lb: 'pound', mi: 'mile', '°': 'degree', deg: 'degree',
};
export const unitName = (u: string) => { const x = u.toLowerCase().replace(/[.\s]+$/g, '').trim(); const one = x.length > 2 ? x.replace(/s$/, '') : x; return UNIT[x] ?? UNIT[one] ?? one; };

export function readNumber(input: string): NumRead {
  let s = clean(input).replace(/^[a-z]\s*=\s*/i, '').replace(/^(about|=)\s*/i, '').replace(/[.!]+$/, (m, i, all) => (/\d\.$/.test(all) ? '' : ''));
  if (s.length > 80) return { ok: false, say: 'That is too long for a number.' };
  let unit = '';
  const cur = /^(-?)\s*([$£€])\s*/.exec(s);
  if (cur) { unit = cur[2]; s = cur[1] + s.slice(cur[0].length); }
  const byWord = wordNumber(s);
  if (byWord !== null) return { ok: true, value: frac(byWord), places: 0, unit };
  // words with a unit after them: "sixty-four dollars"
  if (/^[a-z][a-z\s-]+$/i.test(s)) {
    const w = s.split(' ');
    for (let k = w.length - 1; k > 0; k--) { const n = wordNumber(w.slice(0, k).join(' ')); if (n !== null) return { ok: true, value: frac(n), places: 0, unit: unitName(w.slice(k).join(' ')) }; }
    return { ok: false, say: 'Type a number.' };
  }
  const sci = /^(-?\d+(?:\.\d+)?)\s*[x*×]\s*10\s*\^\s*(-?\d{1,3})$/i.exec(s);
  if (sci) { const e = BigInt(sci[2]), m = decimal(sci[1])!; return { ok: true, value: e < 0n ? fmul(m, frac(1n, 10n ** -e)) : fmul(m, frac(10n ** e)), places: 0, unit }; }
  const tail = /^(.*?[\d.])\s*([a-z%°¢$£€][a-z%°\s./²³]*)$/i.exec(s);
  if (tail && !/^x\s*\d/i.test(tail[2])) { if (!unit) unit = tail[2].trim(); s = tail[1]; }
  s = s.trim();
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else if (/\d,\d/.test(s)) return { ok: false, say: 'Use a point for decimals, like 1.5. Commas only go in thousands, like 1,000.' };
  const d = decimal(s);
  if (d) return { ok: true, value: d, places: (s.split('.')[1] ?? '').length, unit };
  const mixed = /^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s);
  if (mixed) {
    if (/^0+$/.test(mixed[4])) return { ok: false, say: 'The bottom of a fraction cannot be 0.' };
    const v = fadd(frac(BigInt(mixed[2])), frac(BigInt(mixed[3]), BigInt(mixed[4])));
    return { ok: true, value: mixed[1] ? frac(-v.n, v.d) : v, places: 0, unit };
  }
  const f = /^(-?[\d.]+)\s*\/\s*(-?[\d.]+)$/.exec(s);
  if (f) {
    const a = decimal(f[1]), b = decimal(f[2]);
    if (a && b && b.n !== 0n) return { ok: true, value: fdiv(a, b), places: 0, unit };
    if (b && b.n === 0n) return { ok: false, say: 'The bottom of a fraction cannot be 0.' };
  }
  if (/^-?[\d.]+(\s+[\d.]+)+$/.test(s)) return { ok: false, say: 'I see two numbers. Take out the space, or type just one.' };
  if (/[-+*×x/^()÷]/i.test(s) && /\d/.test(s)) return { ok: false, say: 'That is a sum. Finish it and type the result.' };
  return { ok: false, say: 'Type a number.' };
}
const endless = (f: Frac) => { let d = f.d; while (d % 2n === 0n) d /= 2n; while (d % 5n === 0n) d /= 5n; return d !== 1n; };
export function roundsTo(exact: Frac, given: Frac, places: number): boolean {
  if (places < 2 || !endless(exact)) return false;
  const k = 10n ** BigInt(places), neg = exact.n < 0n, n = neg ? -exact.n : exact.n;
  const r = (n * k * 2n + exact.d) / (exact.d * 2n);
  return feq(frac(neg ? -r : r, k), given);
}
function unitsFor(q: Pick<Question, 'ask' | 'answer' | 'accept'>): Set<string> | null {
  const own = [q.answer, ...q.accept].map(readNumber).flatMap((r) => (r.ok && r.unit ? [unitName(r.unit)] : []));
  if (own.length) return new Set(own);
  const asked = new Set((q.ask.match(/[$£€%°]|[a-z]+/gi) ?? []).map(unitName));
  if (asked.has('percent') && !/what (percent|percentage|%)|percent(age)?\?|how many percent/i.test(q.ask)) asked.delete('percent');
  return asked;
}
function checkNumber(q: Question, input: string): Verdict {
  const r = readNumber(input);
  if (!r.ok) return { v: 'again', say: r.say };
  if (r.unit) { const u = unitName(r.unit), ok = unitsFor(q); if (ok && !ok.has(u) && ![...ok].some((o) => o === u)) return { v: 'again', say: 'Check the unit, or leave it off.' }; }
  for (const a of [q.answer, ...q.accept]) { const e = readNumber(a); if (e.ok && (feq(e.value, r.value) || roundsTo(e.value, r.value, r.places))) return { v: 'right' }; }
  return { v: 'wrong' };
}

// ---- words ----
const strip = (s: string) => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/'/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(a|an|the) (?=\S)/, '');
const noS = (s: string) => (s.length > 3 ? s.replace(/s$/, '') : s);
export const wordKey = (s: string) => noS(strip(s).replace(/ /g, ''));
export function lev(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 3) return 9;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; }
  return row[b.length];
}
const swapped = (a: string, b: string) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length - 1; i++) if (a[i] !== b[i]) return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); return false; };
/** Close enough to be a typing slip. Never enough to be right. */
export function nearMiss(typed: string, answer: string): boolean {
  const n = answer.length;
  if (typed === answer) return false;
  return lev(typed, answer) <= (n >= 9 ? 2 : n >= 5 ? 1 : 0) || (n >= 6 && swapped(typed, answer));
}
const ELEMENT = /^(?:He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Sc|Ti|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ga|Ge|As|Se|Br|Kr|Rb|Sr|Zr|Nb|Mo|Ag|Cd|In|Sn|Sb|Te|Xe|Cs|Ba|Pt|Au|Hg|Pb|Bi|Ra|H|B|C|N|O|F|P|S|K|V|Y|I|W|U|\d|[()+-])+$/;
export function isFormula(a: string): boolean {
  if (/[{}<>;_=[\]\\]|\w\(/.test(a)) return true;
  if (/\s/.test(a) || !ELEMENT.test(a)) return false;
  return /\d/.test(a) || a.length <= 2 || (a.match(/[A-Z]/g) ?? []).length >= 2;
}
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const formulaKey = (s: string) => s.trim().replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c))).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '');

export type Ctx = { nearLeft?: number; isWord?: (w: string) => boolean; deckAnswers?: string[]; tried?: string[] };
export type Judged = Verdict & { near?: boolean };
function checkText(q: Question, input: string, ctx: Ctx): Judged {
  const goals = [q.answer, ...q.accept];
  if (isFormula(q.answer)) {
    const k = formulaKey(input);
    if (goals.some((g) => formulaKey(g) === k)) return { v: 'right' };
    if (goals.some((g) => formulaKey(g).toLowerCase() === k.toLowerCase())) return { v: 'again', say: 'Check your capitals.' };
    return { v: 'wrong' };
  }
  const k = wordKey(input);
  if (!k) return { v: 'again', say: 'Type an answer first.' };
  if (goals.some((g) => wordKey(g) === k)) return { v: 'right' };
  if (q.mistakes.some((m) => wordKey(m.answer) === k) || ctx.deckAnswers?.some((d) => wordKey(d) === k)) return { v: 'wrong' };
  const mine = strip(input).split(' ');
  for (const g of goals) {
    const want = strip(g).split(' ');
    const near = mine.length === want.length
      ? mine.every((w, i) => noS(w) === noS(want[i]) || (nearMiss(noS(w), noS(want[i])) && !ctx.isWord?.(w)))
      : nearMiss(k, wordKey(g)) && !mine.some((w) => !want.includes(w) && ctx.isWord?.(w));
    if (near) return (ctx.nearLeft ?? 1) > 0 ? { v: 'again', say: 'Close. Check your spelling.', near: true } : { v: 'wrong', say: 'Very close, but the spelling is off.' };
  }
  return { v: 'wrong' };
}

/** Typed answers. Choices are checked by checkChoice. */
export function checkAnswer(q: Question, input: string, ctx: Ctx = {}): Judged {
  const s = clean(input);
  if (!s) return { v: 'again', say: 'Type an answer first.' };
  if (ctx.tried?.some((t) => clean(t).toLowerCase() === s.toLowerCase())) return { v: 'again', say: 'You already tried that one. Change it, or take a clue.' };
  if (q.kind === 'number') return checkNumber(q, s);
  if (q.kind === 'expression') return checkExpression(input.trim(), [q.answer, ...q.accept], { ask: q.ask, isDerivative: q.check?.how === 'derivative' || q.check?.how === 'antiderivative' });
  return checkText(q, s, ctx);
}
export const checkChoice = (q: Question, i: number) => [q.answer, ...q.accept].some((a) => clean(a) === clean(q.choices?.[i] ?? ''));

/** The reason written for a mistake, when the answer is one we expected. */
export const mistakeWhy = (q: Question, input: string): string | undefined => q.mistakes.find((m) => sameGuess(q, m.answer, input))?.why;
export function sameGuess(q: Question, guess: string, input: string): boolean {
  if (clean(guess).toLowerCase() === clean(input).toLowerCase()) return true;
  if (q.kind === 'number') { const a = readNumber(guess), b = readNumber(input); return a.ok && b.ok && feq(a.value, b.value); }
  if (q.kind === 'expression') try { return equalNodes(parse(guess), parse(input)); } catch { return false; }
  return q.kind === 'text' && !isFormula(q.answer) && wordKey(guess) === wordKey(input);
}
export { evalNode };
/** Works out a plain sum, like "50*0.8". */
export const evaluate = (sum: string) => evalNode(parse(sum), {});
