// A small parser for school math. It never runs text as code.
export type Node =
  | { t: 'num'; v: number; s: string } | { t: 'var'; n: string }
  | { t: 'op'; o: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node; imp?: boolean }
  | { t: 'neg'; a: Node } | { t: 'fn'; n: string; a: Node };
export class MathError extends Error {}
type Tok = { k: 'num' | 'var' | 'fn' | 'op' | '(' | ')' | '|'; v: string };

const ALIAS: Record<string, string> = { arcsin: 'asin', arccos: 'acos', arctan: 'atan', sqrt: 'sqrt', '√': 'sqrt' };
const FN = ['arcsin', 'arccos', 'arctan', 'sqrt', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'abs', 'log', 'exp', 'ln'];
const F: Record<string, (x: number) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x), cot: (x) => 1 / Math.tan(x),
  asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp,
};
const MAX_LEN = 200, MAX_DEPTH = 40;

export function tokens(src: string): Tok[] {
  if (src.length > MAX_LEN) throw new MathError('That is longer than 200 characters. Try a shorter form.');
  const s = src.normalize('NFC').replace(/[−–—]/g, '-').replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/π/g, ' pi ').replace(/\*\*/g, '^').replace(/[[{]/g, '(').replace(/[\]}]/g, ')');
  if (s.includes('=')) throw new MathError('Type only the answer, with no equals sign.');
  const out: Tok[] = [];
  let i = 0, depth = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (num) {
      const prev = out[out.length - 1];
      if (prev?.k === 'num') throw new MathError('There are two numbers side by side. Put a sign between them.');
      if (prev?.k === 'var' && prev.v.length === 1 && s[i - 1] !== ' ') throw new MathError(`Is ${prev.v}${num[0]} a power or a times? Write ${prev.v}^${num[0]} or ${num[0]}${prev.v}.`);
      out.push({ k: 'num', v: num[0] }); i += num[0].length; continue;
    }
    if (c === '√') {
      out.push({ k: 'fn', v: 'sqrt' }); i++;
      const m = /^\s*(\d+\.?\d*|[a-z])/i.exec(s.slice(i)); // √x and √2 are clear without brackets
      if (m) { const inner = m[1]; out.push({ k: '(', v: '(' }, /\d/.test(inner) ? { k: 'num', v: inner } : { k: 'var', v: inner }, { k: ')', v: ')' }); i += m[0].length; }
      continue;
    }
    if (/[a-z]/i.test(c)) {
      const run = /^[a-z]+/i.exec(s.slice(i))![0], low = run.toLowerCase();
      let j = 0;
      while (j < run.length) {
        const rest = low.slice(j), fn = FN.find((f) => rest.startsWith(f));
        if (fn) {
          const after = s.slice(i + j + fn.length);
          if (!/^\s*[(|]/.test(after)) {
            if (/^\s*(\^|²)/.test(after)) throw new MathError(`Write the power outside, like (${fn}(x))^2.`);
            throw new MathError(`Put brackets after ${fn}, like ${fn}(x).`);
          }
          out.push({ k: 'fn', v: ALIAS[fn] ?? fn }); j += fn.length; continue;
        }
        if (rest.startsWith('pi')) { out.push({ k: 'var', v: 'pi' }); j += 2; continue; }
        out.push({ k: 'var', v: run[j] }); j++;
      }
      i += run.length; continue;
    }
    if ('+-*/^'.includes(c)) { out.push({ k: 'op', v: c }); i++; continue; }
    if (c === '(') { if (++depth > MAX_DEPTH) throw new MathError('That has too many brackets inside brackets.'); out.push({ k: '(', v: c }); i++; continue; }
    if (c === ')') { if (--depth < 0) throw new MathError('There is an extra closing bracket.'); out.push({ k: ')', v: c }); i++; continue; }
    if (c === '|') { out.push({ k: '|', v: c }); i++; continue; }
    throw new MathError(`I can't read "${c}" here.`);
  }
  if (depth > 0) throw new MathError('A bracket is still open. Close it with ).');
  if (!out.length) throw new MathError('Type an answer first.');
  return out;
}

/** tight = true reads 1/2x as 1/(2x). */
export function parseTokens(tk: Tok[], tight = false): Node {
  let i = 0, bars = 0, deep = 0;
  const startsAtom = (t?: Tok) => !!t && (t.k === 'num' || t.k === 'var' || t.k === 'fn' || t.k === '(' || (t.k === '|' && !bars));
  const isOp = (v: string) => tk[i]?.k === 'op' && tk[i].v === v;
  const op = (o: '+' | '-' | '*' | '/' | '^', a: Node, b: Node, imp = false): Node => ({ t: 'op', o, a, b, ...(imp ? { imp } : {}) });
  function sum(): Node {
    if (++deep > 200) throw new MathError('That is too deep to read.');
    let a = product();
    while (isOp('+') || isOp('-')) { const o = tk[i++].v as '+' | '-'; a = op(o, a, product()); }
    deep--;
    return a;
  }
  function chain(): Node { let a = unary(); while (startsAtom(tk[i])) a = op('*', a, power(), true); return a; }
  function product(): Node {
    let a = tight ? chain() : unary();
    for (;;) {
      if (isOp('*') || isOp('/')) { const o = tk[i++].v as '*' | '/'; a = op(o, a, tight ? chain() : unary()); }
      else if (!tight && startsAtom(tk[i])) a = op('*', a, power(), true);
      else return a;
    }
  }
  function unary(): Node {
    let neg = false, n = 0;
    while (isOp('-') || isOp('+')) { if (tk[i++].v === '-') neg = !neg; if (++n > 20) throw new MathError('There are too many signs in a row.'); }
    const a = power();
    return neg ? { t: 'neg', a } : a;
  }
  function power(): Node {
    const a = atom();
    if (isOp('^')) { i++; return op('^', a, unary()); }
    return a;
  }
  function atom(): Node {
    const t = tk[i];
    if (!t) throw new MathError('Something is missing at the end.');
    i++;
    if (t.k === 'num') return { t: 'num', v: Number(t.v), s: t.v };
    if (t.k === 'var') return { t: 'var', n: t.v };
    if (t.k === 'fn') { const open = tk[i]; if (open?.k !== '(' && open?.k !== '|') throw new MathError(`Put brackets after ${t.v}.`); return { t: 'fn', n: t.v, a: atom() }; }
    if (t.k === '(') { const save = bars; bars = 0; const a = sum(); if (tk[i]?.k !== ')') throw new MathError('A bracket is still open. Close it with ).'); i++; bars = save; return a; }
    if (t.k === '|') { bars++; const a = sum(); if (tk[i]?.k !== '|') throw new MathError('Close the | sign.'); i++; bars--; return { t: 'fn', n: 'abs', a }; }
    throw new MathError(t.k === ')' ? 'There is nothing inside those brackets.' : `Something is missing next to ${t.v}.`);
  }
  const out = sum();
  if (i < tk.length) throw new MathError('I lost the thread there. Check the signs and brackets.');
  return out;
}
export const parse = (s: string, tight = false) => parseTokens(tokens(s), tight);

export function evalNode(n: Node, env: Record<string, number>): number {
  switch (n.t) {
    case 'num': return n.v;
    case 'var': return n.n in env ? env[n.n] : n.n === 'pi' ? Math.PI : n.n === 'e' ? Math.E : NaN;
    case 'neg': return -evalNode(n.a, env);
    case 'fn': return F[n.n](evalNode(n.a, env));
    case 'op': {
      const a = evalNode(n.a, env);
      if (n.o === '^') return pow(a, n.b, env);
      const b = evalNode(n.b, env);
      return n.o === '+' ? a + b : n.o === '-' ? a - b : n.o === '*' ? a * b : a / b;
    }
  }
}
/** Odd roots of negatives, like (-8)^(1/3), are real. */
function pow(a: number, e: Node, env: Record<string, number>): number {
  const b = evalNode(e, env);
  if (a < 0 && !Number.isInteger(b)) for (const d of [3, 5, 7, 9]) {
    const n = b * d;
    if (Math.abs(n - Math.round(n)) < 1e-12) return (Math.round(n) % 2 ? -1 : 1) * Math.pow(-a, b);
  }
  return Math.pow(a, b);
}
export function vars(n: Node, out = new Set<string>()): Set<string> {
  if (n.t === 'var') { if (n.n !== 'pi' && n.n !== 'e') out.add(n.n); }
  else if (n.t === 'op') { vars(n.a, out); vars(n.b, out); }
  else if (n.t !== 'num') vars(n.a, out);
  return out;
}

// 18 fixed odd points, so nobody can fit an answer to them by luck.
export const POINTS = [0.1371, 1.2917, 23.8713, -0.3719, -1.7331, -7.4137, 0.7193, 2.6171, 5.3937, -2.9173, 0.0517, 9.7319, -0.8629, 3.4591, 13.1977, -4.5713, 0.4457, 1.9379];
const envs = (names: string[]) => POINTS.map((p, i) => Object.fromEntries(names.map((n, k) => [n, k ? POINTS[(i * 5 + k * 7) % 18] * (1 + k * 0.137) : p])));
const same = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.max(1e-6, Math.abs(a), Math.abs(b));
type Cmp = { usable: number; match: number; near: number; missing: number; extra: number };
function compare(a: Node, b: Node, names: string[]): Cmp {
  const c: Cmp = { usable: 0, match: 0, near: 0, missing: 0, extra: 0 };
  for (const env of envs(names)) {
    const x = evalNode(a, env), y = evalNode(b, env), fx = Number.isFinite(x) && Math.abs(x) < 1e200, fy = Number.isFinite(y) && Math.abs(y) < 1e200;
    if (fx && fy) { c.usable++; if (same(x, y, 1e-9)) c.match++; else if (same(x, y, 0.012)) c.near++; }
    else if (fy) c.missing++; else if (fx) c.extra++;
  }
  return c;
}
export const equalNodes = (a: Node, b: Node, names = [...vars(a), ...vars(b)].filter((v, i, l) => l.indexOf(v) === i)) => {
  const c = compare(a, b, names); return c.usable >= 5 && c.match === c.usable && c.missing === 0;
};

export type Verdict = { v: 'right' | 'wrong' | 'again'; say?: string };
const again = (say: string): Verdict => ({ v: 'again', say });

/** e^3x + 3xe^3x: every power like ^3x wrapped at once. x^2e^3x keeps its 2, because the e has a power of its own. */
function wrapPowers(tk: Tok[]): Tok[] {
  const out: Tok[] = [];
  for (let i = 0; i < tk.length; i++) {
    out.push(tk[i]); if (tk[i].k !== 'op' || tk[i].v !== '^') continue;
    const n = tk[i + 1]?.v === '-' ? 2 : 1, times = tk[i + n + 1]?.v === '*' ? 1 : 0, end = i + n + 1 + times;
    if (tk[i + n]?.k === 'num' && tk[end]?.k === 'var' && tk[end + 1]?.v !== '^') { out.push({ k: '(', v: '(' }, ...tk.slice(i + 1, end + 1), { k: ')', v: ')' }); i = end; }
  }
  return out;
}
/** Every way one more pair of brackets around a power, a top or a bottom could change the reading. */
function* bracketed(tk: Tok[]): Generator<Tok[]> {
  const L: Tok = { k: '(', v: '(' }, R: Tok = { k: ')', v: ')' };
  const level: number[] = []; let d = 0;
  tk.forEach((t, i) => { if (t.k === ')') d--; level[i] = d; if (t.k === '(') d++; });
  let count = 0;
  for (let i = 0; i < tk.length; i++) {
    const t = tk[i];
    if (t.k !== 'op' || (t.v !== '/' && t.v !== '^')) continue;
    const ends: number[] = [], starts: number[] = [];
    for (let j = i + 1; j < tk.length && level[j] >= level[i]; j++) if (level[j] === level[i] && !(tk[j].k === 'op') && tk[j].k !== '(' && tk[j].k !== 'fn') ends.push(j);
    if (t.v === '/') for (let j = i - 1; j >= 0 && level[j] >= level[i]; j--) if (level[j] === level[i] && tk[j].k !== ')' && !(tk[j].k === 'op' && '*/^+'.includes(tk[j].v))) starts.push(j);
    for (const s of [-1, ...starts]) for (const e of [-1, ...ends]) {
      if (s < 0 && e < 0) continue;
      if (++count > 500) return;
      const out: Tok[] = [];
      tk.forEach((x, k) => { if (k === s) out.push(L); if (k === i + 1 && e >= 0) out.push(L); out.push(x); if (k === i - 1 && s >= 0) out.push(R); if (k === e) out.push(R); });
      yield out;
    }
  }
}
const text = (tk: Tok[]) => tk.map((t) => t.v).join(' ');

export function checkExpression(input: string, answers: string[], opts: { ask?: string; isDerivative?: boolean } = {}): Verdict {
  let tk: Tok[], loose: Node, tight: Node;
  try { tk = tokens(input); loose = parseTokens(tk); tight = parseTokens(tk, true); }
  catch (e) { return again(e instanceof MathError ? e.message : 'I could not read that. Check the signs.'); }
  const goals = answers.map((a) => parse(a));
  const plusC = goals.some((g) => vars(g).has('C'));
  const names = [...new Set(goals.flatMap((g) => [...vars(g)]))].filter((v) => v !== 'C');
  const asked = [...(opts.ask ?? '').matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]);
  for (const a of asked) try { for (const v of vars(parse(a.replace(/^.*=/, '')))) if (v !== 'C' && !names.includes(v)) names.push(v); } catch { /* a label, not math */ }
  if (!names.length) names.push('x');
  const mine = [...vars(loose)], extra = mine.filter((v) => !names.includes(v));
  const variants: Verdict[] = goals.map((g) => judge(loose, g, names, extra, plusC));
  const isRight = variants.some((v) => v.v === 'right');
  for (const a of asked) try { if (text(tokens(a.replace(/^.*=/, ''))) === text(tk) && !(isRight && opts.isDerivative)) return again("That's the question itself. What comes next?"); } catch { /* same */ }
  if (!equalNodes(loose, tight)) return again('Add brackets, so I can tell what is on the bottom. Like 1/(2x) or (1/2)x.');
  if (isRight) return { v: 'right' };
  for (const alt of [wrapPowers(tk), ...bracketed(tk)]) {
    let n: Node; try { n = parseTokens(alt); } catch { continue; }
    if (goals.some((g) => judge(n, g, names, extra, plusC).v === 'right')) return again('Add brackets around the whole power, top or bottom.');
  }
  return variants.find((v) => v.v === 'again') ?? { v: 'wrong' };
}

function judge(a: Node, goal: Node, names: string[], extra: string[], plusC: boolean): Verdict {
  if (!plusC) {
    if (extra.length) return again(extra.includes('C') || extra.includes('c') ? 'No + C is needed here.' : `Use the letter ${names[0]}, not ${extra[0]}.`);
    const c = compare(a, goal, names);
    if (c.usable < 5) return c.usable && c.match === c.usable && c.missing ? again('Right in some places, not everywhere.') : c.missing > 4 ? { v: 'wrong' } : again("I can't check that form. Try writing it another way.");
    if (c.match === c.usable) return c.missing ? again('Right in some places, not everywhere.') : { v: 'right' };
    if (c.match + c.near === c.usable) return again('Very close. Give the exact value.');
    return { v: 'wrong' };
  }
  if (extra.length > 1) return again(`Use the letter ${names[0]}, and one letter for the constant.`);
  const base: Record<string, number> = { C: 0 }, k = extra[0];
  const bare = (n: Node, env: Record<string, number>) => evalNode(n, env);
  const at = (cv: number) => {
    const diffs: number[] = [], sizes: number[] = []; let missing = 0;
    for (const env of envs(names)) {
      const x = bare(a, { ...env, ...(k ? { [k]: cv } : {}) }), y = bare(goal, { ...env, ...base });
      if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) < 1e12) { diffs.push(x - y); sizes.push(Math.max(1, Math.abs(x), Math.abs(y))); } else if (Number.isFinite(y)) missing++;
    }
    const ok = diffs.length >= 5 && diffs.every((d, i) => Math.abs(d - diffs[0]) <= 1e-9 * Math.max(sizes[i], sizes[0]) * 4);
    return { ok, c: diffs[0], missing };
  };
  const p = at(1.37);
  if (!p.ok) return { v: 'wrong' };
  if (!k) return again("Almost. Don't forget the + C.");
  const r = at(4.11);
  if (!r.ok || Math.abs(r.c - p.c) < 1e-6) return { v: 'wrong' };
  return p.missing ? again('Right in some places, not everywhere.') : { v: 'right' };
}

// ---- showing math ----
const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 } as const;
const prec = (n: Node) => (n.t === 'op' ? PREC[n.o] : n.t === 'neg' ? 1.5 : 9);
/** Plain MathML pieces: [tag, children or text]. Turned into real elements by the page, never by innerHTML. */
export type M = [string, (M | string)[]];
export function toMath(n: Node): M {
  const wrap = (c: Node, need: boolean): M => (need ? ['mrow', [['mo', ['(']], toMath(c), ['mo', [')']]]] : toMath(c));
  switch (n.t) {
    case 'num': return ['mn', [n.s]];
    case 'var': return ['mi', [n.n === 'pi' ? 'π' : n.n]];
    case 'neg': return ['mrow', [['mo', ['−']], wrap(n.a, prec(n.a) <= 1.5)]];
    case 'fn': return n.n === 'sqrt' ? ['msqrt', [toMath(n.a)]] : n.n === 'abs' ? ['mrow', [['mo', ['|']], toMath(n.a), ['mo', ['|']]]] : ['mrow', [['mi', [n.n]], ['mo', ['(']], toMath(n.a), ['mo', [')']]]];
    case 'op': {
      if (n.o === '/') return ['mfrac', [toMath(n.a), toMath(n.b)]];
      if (n.o === '^') return ['msup', [wrap(n.a, prec(n.a) < 9 || n.a.t === 'fn'), toMath(n.b)]];
      const p = PREC[n.o], mid: M[] = n.o === '*' ? (n.imp ? [] : [['mo', ['×']]]) : [['mo', [n.o === '-' ? '−' : '+']]];
      return ['mrow', [wrap(n.a, prec(n.a) < p), ...mid, wrap(n.b, n.o === '+' ? prec(n.b) < p : prec(n.b) <= p && !(n.o === '*' && prec(n.b) === 2))]];
    }
  }
}
const SAY: Record<string, string> = { sqrt: 'the square root of', abs: 'the absolute value of', ln: 'natural log of', log: 'log of', exp: 'e to the', sin: 'sine of', cos: 'cosine of', tan: 'tangent of', sec: 'secant of', csc: 'cosecant of', cot: 'cotangent of', asin: 'arc sine of', acos: 'arc cosine of', atan: 'arc tangent of' };
export function toWords(n: Node): string {
  const simple = (c: Node) => c.t === 'num' || c.t === 'var';
  const w = (c: Node) => (c.t === 'op' && (c.o === '+' || c.o === '-') ? `open bracket ${toWords(c)} close bracket` : toWords(c));
  switch (n.t) {
    case 'num': return n.s;
    case 'var': return n.n;
    case 'neg': return `minus ${w(n.a)}`;
    case 'fn': return `${SAY[n.n] ?? n.n} ${w(n.a)}`;
    case 'op':
      if (n.o === '+') return `${toWords(n.a)} plus ${toWords(n.b)}`;
      if (n.o === '-') return `${toWords(n.a)} minus ${w(n.b)}`;
      if (n.o === '*') return n.imp ? `${w(n.a)} ${w(n.b)}` : `${w(n.a)} times ${w(n.b)}`;
      if (n.o === '/') return simple(n.a) && simple(n.b) ? `${toWords(n.a)} over ${toWords(n.b)}` : `the fraction ${toWords(n.a)} over ${toWords(n.b)}, end fraction`;
      if (n.b.t === 'num' && n.b.v === 2) return `${w(n.a)} squared`;
      if (n.b.t === 'num' && n.b.v === 3) return `${w(n.a)} cubed`;
      return `${w(n.a)} to the power ${simple(n.b) ? toWords(n.b) : `${toWords(n.b)}, end power`}`;
  }
}
