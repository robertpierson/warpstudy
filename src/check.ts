// Reads and checks any deck that came from outside. Nothing here trusts what it is given.
import { evalNode, equalNodes, parse, POINTS, vars, type Node } from './expr.ts';
import { checkChoice, feq, frac, fadd, fdiv, fmul, fsub, isFormula, readNumber, toFloat, wordKey, checkAnswer, type Frac } from './answers.ts';
import type { Card, Check, Deck, Example, Kind, QLevel, Question } from './types.ts';

/** A forgiving JSON reader: finds the object inside other words, allows curly quotes, trailing commas and a missing end. */
export function readJson(text: string): { value: unknown; cut: boolean } | null {
  const s = text.slice(0, 400000); let at = s.indexOf('{'); if (at < 0) return null;
  let i = at, cut = false, depth = 0; const CUT = Symbol('cut');
  const ws = () => { while (i < s.length && /[\s\uFEFF]/.test(s[i])) i++; };
  const isQ = (c: string) => c === '"' || c === '“' || c === '”' || c === '„';
  function str(): string | typeof CUT {
    const open = s[i++]; let out = '';
    while (i < s.length) {
      const c = s[i++];
      if (c === '\\') { const e = s[i++]; if (e === 'u') { const h = s.slice(i, i + 4); if (/^[0-9a-f]{4}$/i.test(h)) { out += String.fromCharCode(parseInt(h, 16)); i += 4; } } else out += ({ n: '\n', t: '\t', r: '', b: '', f: '' } as Record<string, string>)[e] ?? e ?? ''; continue; }
      if (open === '"' ? c === '"' : isQ(c)) { // a curly quote inside text is only the end if something structural follows
        if (open === '"' || /^\s*[,:}\]]/.test(s.slice(i, i + 40)) || i >= s.length) return out;
      }
      out += c;
    }
    return CUT;
  }
  function val(): unknown {
    if (++depth > 40) throw new Error('deep'); ws(); const c = s[i]; let out: unknown;
    if (c === undefined) out = CUT;
    else if (isQ(c)) out = str();
    else if (c === '{') {
      i++; const o: Record<string, unknown> = {}; out = o;
      for (;;) { ws(); if (s[i] === undefined) { cut = true; (o as Record<string, unknown>).__cut = true; break; } if (s[i] === '}') { i++; break; } if (s[i] === ',') { i++; continue; } let k: string | typeof CUT; if (isQ(s[i])) k = str(); else { const m = /^[\w$]+/.exec(s.slice(i, i + 60)); if (!m) throw new Error('key'); k = m[0]; i += m[0].length; } if (k === CUT) { cut = true; o.__cut = true; break; } ws(); if (s[i] === ':') i++; else if (s[i] === undefined) { cut = true; o.__cut = true; break; } else throw new Error('colon'); const v = val(); if (v === CUT) { cut = true; o.__cut = true; break; } if (k !== '__proto__') o[k as string] = v; if ((v as { __cut?: boolean })?.__cut && !Array.isArray(v)) { o.__cut = true; } }
    } else if (c === '[') {
      i++; const a: unknown[] = []; out = a;
      for (;;) { ws(); if (s[i] === undefined) { cut = true; break; } if (s[i] === ']') { i++; break; } if (s[i] === ',') { i++; continue; } const v = val(); if (v === CUT) { cut = true; break; } if (v && typeof v === 'object' && (v as { __cut?: boolean }).__cut) { cut = true; break; } a.push(v); if (a.length > 2000) break; }
    } else { const m = /^(-?\d+(\.\d+)?([eE][-+]?\d+)?|true|false|null)/.exec(s.slice(i, i + 40)); if (!m) throw new Error('value'); i += m[0].length; out = m[0] === 'true' ? true : m[0] === 'false' ? false : m[0] === 'null' ? null : Number(m[0]); }
    depth--; return out;
  }
  for (let tries = 0; tries < 6 && at >= 0; tries++) { try { i = at; cut = false; depth = 0; const value = val(); if (value && typeof value === 'object' && Object.keys(value).length > (('__cut' in value) ? 1 : 0)) return { value, cut }; } catch { /* look for the next brace */ } at = s.indexOf('{', at + 1); }
  return null;
}

export const squash = (s: string) => s.normalize('NFKC').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—−]/g, '-').replace(/\s+/g, '').toLowerCase();
const str = (v: unknown, max = 600): string => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '').replace(/<[^>]{0,200}>/g, '').replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').trim().slice(0, max);
const list = (v: unknown, n: number, max = 600) => (Array.isArray(v) ? v : typeof v === 'string' && v ? [v] : []).slice(0, n).map((x) => str(x, max)).filter(Boolean);
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const KINDS: Kind[] = ['number', 'text', 'expression', 'choice'], LEVELS: QLevel[] = ['easy', 'medium', 'hard', 'wormhole'];
export function shapeQuestion(v: unknown, i: number): Question | null {
  const o = obj(v), ask = str(o.ask), answer = str(o.answer, 300), kind = (KINDS as string[]).includes(str(o.kind)) ? (str(o.kind) as Kind) : Array.isArray(o.choices) && o.choices.length ? 'choice' : null;
  if (!ask || !answer || !kind) return null;
  const c = obj(o.check), how = str(c.how), check = ['sum', 'equals', 'derivative', 'antiderivative', 'integral', 'solves'].includes(how) && str(c.of) ? ({ how, of: str(c.of, 200), ...(typeof c.from === 'number' ? { from: c.from } : {}), ...(typeof c.to === 'number' ? { to: c.to } : {}) } as Check) : undefined;
  const cl = list(o.clues, 3); while (cl.length < 3) cl.push(cl[cl.length - 1] ?? 'Look back at the example on that card.');
  const why = str(o.why) || 'That is what the notes say.', st = list(o.steps, 9);
  return { id: str(o.id, 40) || `q${i + 1}`, ...(str(o.twinOf, 40) ? { twinOf: str(o.twinOf, 40) } : {}), card: Math.floor(Number(o.card)) || 0, level: (LEVELS as string[]).includes(str(o.level)) ? (str(o.level) as QLevel) : 'medium', kind, ask, answer, accept: list(o.accept, 12, 300), ...(kind === 'choice' ? { choices: list(o.choices, 6, 240) } : {}), clues: cl as Question['clues'], steps: st.length ? st : [why], why, seconds: Number(o.seconds) || 0, mistakes: (Array.isArray(o.mistakes) ? o.mistakes : []).slice(0, 5).map((m) => ({ answer: str(obj(m).answer, 300), why: str(obj(m).why) })).filter((m) => m.answer && m.why), ...(check ? { check } : {}), source: str(o.source, 800) };
}
/** An example from outside: it needs a real note line, and code must be able to work out any number in its answer. */
export function shapeExample(v: unknown, cards: number, notes?: string): Example | null {
  const o = obj(v), c = obj(o.check), how = str(c.how), e: Example = { card: Math.floor(Number(o.card)), ask: str(o.ask), steps: list(o.steps, 6), answer: str(o.answer, 300), pic: str(o.pic, 120), source: str(o.source, 800), ...(['sum', 'equals', 'derivative', 'solves'].includes(how) && str(c.of) ? { check: { how, of: str(c.of, 200), ...(typeof c.from === 'number' ? { from: c.from } : {}) } as Check } : {}) };
  const line = squash(e.source!); return !e.ask || !e.answer || e.steps.length < 2 || !(e.card! >= 0 && e.card! < cards) || (notes !== undefined && (line.length < 4 || !squash(notes).includes(line))) ? null : e;
}
export function shapeCard(v: unknown): Card | null {
  const o = obj(v), choices = [...new Set(list(o.choices, 4, 200))], right = str(o.right, 200), rule = str(o.rule); let r = right;
  if (!choices.includes(r)) { const f = choices.find((c) => wordKey(c) === wordKey(r)); if (f) r = f; else if (r) choices.push(r); }
  if (!str(o.example) || !rule || !r || choices.length < 2) return null;
  return { example: str(o.example), ask: str(o.ask) || 'Which one fits?', choices, right: r, why: str(o.why) || rule, rule, name: str(o.name, 120) || 'The rule', ...(Array.isArray(o.wrongWhy) ? { wrongWhy: o.wrongWhy.slice(0, 4).map((x) => str(x, 300)) } : {}) };
}

// ---- math, worked out by our own code ----
const bits = (x: bigint) => (x < 0n ? -x : x).toString(16).length * 4;
/** Decks come from links too, so numbers that would grow without end are refused before they are worked out. */
const sane = (f: Frac | null): Frac | null => (f && bits(f.n) < 2048 && bits(f.d) < 2048 ? f : null);
export function exact(n: Node): Frac | null {
  if (n.t === 'num') { const r = readNumber(n.s); return r.ok ? r.value : null; }
  if (n.t === 'neg') { const a = exact(n.a); return a && frac(-a.n, a.d); }
  if (n.t !== 'op') return null;
  const a = exact(n.a), b = exact(n.b); if (!a || !b) return null;
  if (n.o === '^') { if (b.d !== 1n || b.n > 64n || b.n < -64n) return null; const e = b.n < 0n ? -b.n : b.n; if (Math.max(bits(a.n), bits(a.d)) * Number(e) > 2048) return null; const p = frac(a.n ** e, a.d ** e); return b.n < 0n ? (p.n ? frac(p.d, p.n) : null) : p; }
  if (n.o === '/') return b.n ? sane(fdiv(a, b)) : null;
  return sane(n.o === '+' ? fadd(a, b) : n.o === '-' ? fsub(a, b) : fmul(a, b));
}
const num = (s: string): number | null => { const r = readNumber(s); if (r.ok) return toFloat(r.value); try { const v = evalNode(parse(s.replace(/^[a-z]\s*=\s*/i, '')), {}); return Number.isFinite(v) ? v : null; } catch { return null; } };
const close = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const slope = (n: Node, v: string, x: number, env: Record<string, number>) => { const h = 1e-3 * Math.max(0.3, Math.min(3, Math.abs(x))), f = (d: number) => evalNode(n, { ...env, [v]: x + d }); return (8 * (f(h) - f(-h)) - (f(2 * h) - f(-2 * h))) / (12 * h); };
function sameSlope(f: Node, g: Node): boolean {
  const names = [...new Set([...vars(f), ...vars(g)])].filter((v) => v !== 'C'), v = names.includes('x') ? 'x' : names[0] ?? 'x'; let ok = 0;
  for (const x of POINTS.filter((p) => Math.abs(p) < 6)) { const env = Object.fromEntries(names.map((q, i) => [q, 1.3 + i * 0.7])); env.C = 2; const a = slope(f, v, x, env), b = evalNode(g, { ...env, [v]: x }); if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(b) > 1e6) continue; if (!close(a, b, 1e-5)) return false; ok++; }
  return ok >= 4;
}
/** true: agrees. false: disagrees or can't be checked. */
export function mathAgrees(q: Question): boolean {
  const c = q.check; if (!c) return false;
  try {
    const ans = q.answer;
    if (c.how === 'sum') { const a = exact(parse(c.of.replace(/,(?=\d{3})/g, '').replace(/[$%]/g, ''))), b = readNumber(ans); if (a && b.ok) return feq(a, b.value); const x = num(c.of), y = num(ans); return x !== null && y !== null && close(x, y, 1e-9); }
    if (c.how === 'equals') { if (q.kind === 'number' || q.kind === 'choice' && num(ans) !== null) { const x = num(c.of), y = num(ans); if (x !== null && y !== null) return close(x, y, 1e-9); } return equalNodes(parse(c.of), parse(ans)); }
    if (c.how === 'solves') { const [l, r, more] = c.of.split('='); if (!r || more !== undefined) return false; const a = parse(l), b = parse(r), v = [...new Set([...vars(a), ...vars(b)])]; if (v.length !== 1) return false; const x = num(ans); if (x === null) return false; const p = evalNode(a, { [v[0]]: x }), q2 = evalNode(b, { [v[0]]: x }), off = evalNode(a, { [v[0]]: x + 1.37 }) - evalNode(b, { [v[0]]: x + 1.37 }); return close(p, q2, 1e-9) && Math.abs(off) > 1e-9; }
    if (c.how === 'derivative') { if (q.kind === 'number' && c.from !== undefined) { const f = parse(c.of), v = [...vars(f)][0] ?? 'x', y = num(ans); return y !== null && close(slope(f, v, c.from, {}), y, 1e-5); } return sameSlope(parse(c.of), parse(ans)); }
    if (c.how === 'antiderivative') return vars(parse(ans)).has('C') && sameSlope(parse(ans), parse(c.of));
    if (c.how === 'integral') { if (c.from === undefined || c.to === undefined) return false; const f = parse(c.of), v = [...vars(f)][0] ?? 'x', N = 400, h = (c.to - c.from) / N; let s = 0; for (let i = 0; i <= N; i++) s += evalNode(f, { [v]: c.from + i * h }) * (i === 0 || i === N ? 1 : i % 2 ? 4 : 2); const y = num(ans); return y !== null && close((s * h) / 3, y, 1e-6); }
  } catch { /* unreadable math can't be trusted */ }
  return false;
}
/** Does this text give the answer away as a whole word or number? */
export function gives(text: string, q: Pick<Question, 'answer' | 'accept' | 'kind'>): boolean {
  if (q.kind === 'expression') return [q.answer, ...q.accept].some((a) => squash(text).includes(squash(a)) && squash(a).length > 2);
  for (const a of [q.answer, ...q.accept]) {
    const n = readNumber(a);
    if (n.ok && !/[a-z]{3}/i.test(a)) { for (const m of text.match(/\d[\d,]*(\.\d+)?(\s*\/\s*\d+)?/g) ?? []) for (const part of [m, ...m.split('/')]) { const r = readNumber(part.replace(/,$/, '')); if (r.ok && feq(r.value, n.value) && !(part !== m)) return true; } if (q.kind !== 'choice') continue; }
    if (isFormula(a)) { if (new RegExp(`(^|[^A-Za-z0-9])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^A-Za-z0-9])`).test(text)) return true; continue; }
    const want = a.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [], have = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []; if (!want.length) continue;
    for (let i = 0; i + want.length <= have.length; i++) if (want.every((w, k) => wordKey(have[i + k]) === wordKey(w))) return true;
  }
  return false;
}
const said = (s: string) => new Set((s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map(wordKey));
/** Hints have to add something each time: three of them, and none is the one before in new words. */
export const grows = (clues: string[]): boolean => clues.length === 3 && clues.every(Boolean) && clues.every((c, i) => clues.slice(0, i).every((b) => { const A = said(b), B = [...said(c)]; return B.filter((w) => !A.has(w)).length >= Math.min(2, B.length * 0.3); }));
export type Why = 'source' | 'card' | 'math' | 'clue' | 'hint' | 'mistake' | 'choices' | 'answer' | 'repeat';
export const WHY_TEXT: Record<Why, string> = { source: 'its note line was not in the notes', card: 'no lesson card teaches it', math: 'the math did not check out', clue: 'a clue gave the answer away', hint: 'its clues did not get bigger', mistake: 'a listed mistake was a right answer', choices: 'its choices were not clear', answer: 'its own answer did not pass', repeat: 'it repeated another question' };
/** strict is for decks from an outside AI: a pick-one with a number for its answer then needs proof too. */
export function checkQuestion(q: Question, cards: number, notes?: string, strict = false): Why | null {
  if (!Number.isInteger(q.card) || q.card < 0 || q.card >= cards) return 'card';
  if (notes !== undefined && (squash(q.source).length < 4 || !squash(notes).includes(squash(q.source)))) return 'source';
  if (q.kind === 'choice') { const c = q.choices ?? [], keys = new Set(c.map(squash)); if (c.length < 3 || c.length > 4 || keys.size !== c.length || c.filter((_, i) => checkChoice(q, i)).length !== 1) return 'choices'; }
  if (q.check) { if (!mathAgrees(q)) return 'math'; }
  else if (q.kind === 'expression') return 'math';
  else if (q.kind === 'number' || (strict && q.kind === 'choice' && readNumber(q.answer).ok)) { const a = readNumber(q.answer); if (!a.ok) return 'answer'; const inSource = (q.source.match(/\d[\d,]*(\.\d+)?/g) ?? []).some((m) => { const r = readNumber(m.replace(/,$/, '')); return r.ok && feq(r.value, a.value); }) || (q.source.toLowerCase().match(/[a-z-]+/g) ?? []).some((w) => { const r = readNumber(w); return r.ok && feq(r.value, a.value); }); if (!inSource) return 'math'; }
  if (strict && q.kind === 'text' && (q.answer.trim().split(/\s+/).length > 3 || (notes !== undefined && !q.answer.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3).every((w) => notes.toLowerCase().includes(w.slice(0, Math.max(4, w.length - 2))))))) return 'answer'; // nobody can guess a typed answer that was never taught
  if (q.kind !== 'choice' && checkAnswer(q, q.answer).v !== 'right') return 'answer';
  if (q.mistakes.some((m) => (q.kind === 'choice' ? [q.answer, ...q.accept].some((a) => squash(a) === squash(m.answer)) : checkAnswer({ ...q, mistakes: [] }, m.answer).v === 'right'))) return 'mistake';
  if (q.clues.some((c) => gives(c, q))) return 'clue';
  return null;
}
export type Report = { deck: Deck | null; kept: number; dropped: { ask: string; why: Why }[]; cut: boolean; problem?: 'nojson' | 'nolesson' | 'noquestions' };
/** Turns any reply into a checked deck, or says plainly why it can't. inLink: a shortened link leaves the notes out, so the note line can't be looked up again. */
export function readDeck(text: string, notes?: string, inLink = false): Report {
  const r = readJson(text), none = (problem: Report['problem'], cut = false): Report => ({ deck: null, kept: 0, dropped: [], cut, problem });
  if (!r) return none('nojson');
  const o = obj(r.value), les = obj(o.lesson), notesText = str(o.notesText, 20000), ground = notes?.trim() ? notes : inLink && !notesText ? undefined : notesText;
  const cards = (Array.isArray(les.cards) ? les.cards : []).slice(0, 7).map(shapeCard);
  if (!cards.some(Boolean) || !str(les.bigIdea)) return none(o.questions ? 'nolesson' : 'nojson', r.cut);
  const map = new Map<number, number>(); const good: Card[] = []; cards.forEach((c, i) => { if (c) { map.set(i, good.length); good.push(c); } });
  const dropped: Report['dropped'] = [], seen = new Set<string>(), keep: Question[] = [];
  for (const [i, v] of (Array.isArray(o.questions) ? o.questions : []).slice(0, 120).entries()) {
    const q = shapeQuestion(v, i); if (!q) { dropped.push({ ask: str(obj(v).ask, 80) || 'A question with parts missing', why: 'answer' }); continue; }
    if (map.has(q.card)) q.card = map.get(q.card)!; else q.card = -1;
    const why = checkQuestion(q, good.length, ground, true) ?? (inLink || grows(q.clues) ? null : 'hint'); if (why) { dropped.push({ ask: q.ask, why }); continue; }
    if (seen.has(squash(q.ask))) continue; seen.add(squash(q.ask)); while (keep.some((k) => k.id === q.id)) q.id += 'x'; keep.push(q);
  }
  for (const q of keep) if (q.twinOf && !keep.some((k) => k.id === q.twinOf)) delete q.twinOf;
  if (keep.filter((q) => !q.twinOf && q.level !== 'wormhole').length < 3) return { ...none('noquestions', r.cut), dropped, kept: keep.length };
  const examples = (Array.isArray(o.examples) ? o.examples : []).slice(0, 24).map((x) => shapeExample({ ...obj(x), card: map.get(Number(obj(x).card)) ?? -1 }, good.length, ground)).filter((x): x is Example => !!x);
  cards.forEach((c, i) => { const raw = obj((les.cards as unknown[])[i]), q = c && shapeQuestion(raw.newWorld, 0); if (!q) return; q.card = map.get(i)!; q.id = `new${q.card}`; if (seen.has(squash(q.ask)) || checkQuestion(q, good.length, ground, true) || !(inLink || grows(q.clues))) return; seen.add(squash(q.ask)); c!.newWorld = q; if (str(raw.same)) c!.same = str(raw.same, 240); });
  const edge = (v: unknown, i: number): Question => { const q = shapeQuestion(v, 900 + i); if (q) { q.card = Math.min(good.length - 1, Math.max(0, q.card)); if (q.kind !== 'choice' || ((q.choices?.length ?? 0) >= 2 && q.choices!.some((_, k) => checkChoice(q, k)))) return q; } const c = good[0]; return { id: i ? 'after' : 'before', card: 0, level: 'easy', kind: 'choice', ask: `${c.example} ${c.ask}`, answer: c.right, accept: [], choices: c.choices, clues: ['', '', ''], steps: [c.why], why: c.why, seconds: 0, mistakes: [], source: '' }; };
  const deck: Deck = { v: 1, title: str(o.title, 80) || 'My notes', lang: str(o.lang, 12) || 'en', level: str(o.level, 20) || 'middle', ...(notesText || notes ? { notesText: (notes?.trim() ? notes : notesText).slice(0, 20000) } : {}), before: edge(o.before, 0), after: edge(o.after, 1), lesson: { bigIdea: str(les.bigIdea), comparison: str(les.comparison), ...(list(les.worked, 8).length ? { worked: list(les.worked, 8) } : {}), cards: good }, questions: keep, ...(examples.length ? { examples } : {}), ...(o.big === true ? { big: true } : {}) };
  return { deck, kept: keep.length, dropped, cut: r.cut };
}
