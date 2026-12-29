// PLAY NOW: turns pasted notes into a lesson and a race with no AI. It only asks what the notes say, in their own words.
import { checkQuestion, exact, gives } from './check.ts';
import { feq, frac, readNumber, toFloat, wordKey } from './answers.ts';
import { parse } from './expr.ts';
import { rng, shuffle, type Rng } from './rng.ts';
import type { Card, Deck, Question } from './types.ts';

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", ndash: '-', mdash: '-' };
/** Plain text only: tags, scripts and odd characters are taken out before anything else happens. */
export const tidy = (raw: string) => raw.slice(0, 60000).replace(/\r\n?/g, '\n').replace(/<(script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi, ' ').replace(/<\/(p|div|li|h\d|tr)\s*>|<br\s*\/?>/gi, '\n').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<\/?[a-z][^>\n]{0,300}>/gi, '').replace(/&(#?\w{2,6});/g, (m, e) => ENT[e] ?? m).replace(/[\u0000-\u0008\u000b-\u001f\u200b-\u200f\ufeff]/g, '').replace(/[ \t\u00a0]+/g, ' ').split('\n').map((l) => l.trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
export const SKIP = /\?\s*$|https?:|www\.|\b(homework|due|quiz(zes)?|midterm|final exam|test (on|is|next|this)|exam (on|is)|page \d+|pages \d+|pp?\. ?\d+|tarea|examen|página)\b/i;
const FILLER = new Set('doesnt dont didnt isnt arent wasnt werent cant couldnt wont wouldnt hasnt havent about above across after again against almost along already also although always among another around because become becomes before behind being below between beyond both called cannot could during each either enough every example first found from have having however include includes including inside instead into itself just known later least like many might more most much must near never often only other others outside over same second several should since some something sometimes still such than that their them themselves then there therefore these they thing things third this those though through together toward under until upon used uses using usually very were what when where whether which while whose will with within without would your para como cuando donde entre sobre desde hasta porque también después antes mucho muchos otros otras tiene tienen están'.split(' '));
/** English or Spanish, by its smallest words. The voice and screen readers need to know. */
export const guessLang = (s: string) => ((s.match(/(?<!\p{L})(el|la|los|las|es|del?|una?|en|que|por|con)(?!\p{L})/giu) ?? []).length > (s.match(/\b(the|is|are|of|an?|in|and|to|with|it)\b/gi) ?? []).length ? 'es' : 'en');
const words = (s: string) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*(?:[.,]\d+)*/gu) ?? [];
const letters = (s: string) => (s.match(/[\p{L}\p{N} ]/gu) ?? []).length;
const looksLikeCode = (s: string) => /[{};]\s*$|=>|<\/|\(\)|^\s*(const|let|var|def|import|function|class|return|#include|public)\b/.test(s) || letters(s) < s.length * 0.72;
/** Split into sentences without breaking on e.g., Dr., U.S. or 3.5 */
export function sentences(line: string): string[] {
  const out: string[] = []; let from = 0; const re = /[.!?]+["')\]]?\s+(?=["'(\p{Lu}\p{N}])/gu; let m: RegExpExecArray | null;
  while ((m = re.exec(line))) { const before = line.slice(from, m.index + 1); if (/(^|[\s(])(e\.g|i\.e|etc|vs|cf|approx|ca|Dr|Mr|Mrs|Ms|St|Prof|Sr|Jr|No|Fig|Vol|Gen|Col|\p{Lu})\.$/u.test(before) || /(\p{Lu}\.){2,}$/u.test(before)) continue; out.push(line.slice(from, m.index + m[0].trimEnd().length).trim()); from = m.index + m[0].length; }
  out.push(line.slice(from).trim()); return out.filter(Boolean);
}
const VERB = /^(is|are|was|were|has|have|had|means?|makes?|turns?|happens?|causes?|gives?|becomes?|uses?|gets?|goes|lives?|helps?|needs?|starts?|ends?|won|es|son|fue|tiene|tienen|significa|hace)$/i;
/** Notes typed as one long breath. Cuts at "and", "but", "so" or "then" when a new fact starts there, so every piece is still word for word. */
export function runOn(s: string): string[] {
  if (words(s).length <= 28) return [s]; const out: string[] = []; let from = 0;
  for (const m of s.matchAll(/(?:,\s*|\s)(?:and then|and|but|so|then|y|pero)\s+/gi)) { const next = m.index! + m[0].length, rest = words(s.slice(next, next + 200)).slice(0, 5); if (words(s.slice(from, Math.min(m.index!, from + 200))).length < 4 || rest.length < 5 || !(rest.slice(1).some((w) => VERB.test(w)) || /^(the|an?|when|if|el|la|los|las|cuando)$/i.test(rest[0]))) continue; out.push(s.slice(from, m.index).trim()); from = m.index! + m[0].length; }
  return [...out, s.slice(from).trim()];
}
/** School verbs. "Ribosomes build proteins" is a fact, however short, and never a heading. */
const DOES = /^(is|are|was|were|has|have|(make|build|store|hold|release|carr[yi]|produce|contain|control|protect|turn|change|convert|absorb|break|form|move|send|use|need|eat|live|cause|give|take|measure|mean|become|create|support|allow|keep|transport|digest|pump|help|lead|start|begin|happen|cover|connect|grow|equal|lose|orbit|melt|freeze|boil)(s|es|d|ed)?|held|built|made|led|won|lost|began|became|took|gave|kept|sent)$/;
const tells = (w: string[]) => w.length > 2 && w.slice(1, -1).some((x) => DOES.test(x));
type Fact = { line: string; head: string; prev: string; kind: 'line' | 'pair' | 'math'; a?: string; b?: string };
/** With no heading, the notes are named after the word they use most. Never after a whole line, which would give an answer away. */
const topWord = (facts: Fact[]) => { const n = new Map<string, number>(); for (const f of facts) for (const w of new Set(words(f.line).map((x) => x.toLowerCase()))) if (w.length > 3 && !FILLER.has(w) && !/\d/.test(w)) n.set(w, (n.get(w) ?? 0) + 1); const top = [...n].sort((a, b) => b[1] - a[1])[0]; return top && top[1] > 1 ? `My notes: ${top[0]}` : 'My notes'; };
export type Read = { text: string; title: string; facts: Fact[]; heads: string[] };
export function readNotes(raw: string): Read {
  const text = tidy(raw), rows = text.split('\n').map((l) => l.trim()), facts: Fact[] = [], heads: string[] = []; let head = '', prev = '', title = ''; const seen = new Set<string>();
  const put = (f: Fact) => { const k = f.line.toLowerCase().replace(/\W+/g, ' '); if (!seen.has(k)) { seen.add(k); facts.push(f); } };
  rows.forEach((row, i) => {
    if (!row) return; const bullet = /^([-*•–▪◦]|\d{1,2}[.)])\s+/.test(row), l = row.replace(/^([-*•–▪◦]|\d{1,2}[.)])\s+/, '').replace(/\*\*|__|`/g, '').replace(/^[*_~=\s]+|[*_~\s]+$/g, '').trim(); if (!l) return;
    const next = rows.slice(i + 1).find(Boolean) ?? '', short = words(l).length <= 5 && !/[.!?,;=]$|[=–—-]/.test(l) && !bullet && !tells(words(l));
    if (/^#+\s/.test(l) || (/:$/.test(l) && words(l).length <= 12) || (short && !/:\s/.test(l) && next && (/^([-*•–▪◦]|\d{1,2}[.)])\s+/.test(next) || next.length > l.length))) { head = l.replace(/^#+\s*/, '').replace(/:$/, ''); if (!looksLikeCode(head)) { heads.push(head); title ||= head; } prev = ''; return; }
    if (SKIP.test(l)) return;
    if (/=/.test(l) && /\d/.test(l)) { const m = readMath(l); if (m !== 'none') { if (m) put({ line: l, head, prev, kind: 'math' }); return; } }
    const way = /^([\p{L}][^\d<>→=(){};]{1,48}?)\s*(?:-{1,2}>|→)\s*([^<>→=(){};]{6,200})$/u.exec(l); if (!way && looksLikeCode(l)) return;
    const p = way ?? /^([\p{L}\p{N}][^:=]{1,48}?)\s*(?::\s+|\s[-–—]\s|\s=\s)(\S.{5,200})$/u.exec(l);
    if (p && words(p[1]).length <= 5 && words(p[2]).length >= 2 && !/^(note|remember|example|important|tip|e\.g|warning|nota|ejemplo)$/i.test(p[1].trim())) { put({ line: l, head, prev, kind: 'pair', a: p[1].trim(), b: p[2].trim().replace(/[.;]$/, '') }); prev = l; return; }
    for (const s of sentences(l).flatMap(runOn)) { const n = words(s).length; if ((n >= 4 || tells(words(s))) && n <= 28 && !SKIP.test(s) && !looksLikeCode(s)) put({ line: s, head, prev, kind: 'line' }); prev = s; }
  });
  return { text, title: (title || topWord(facts)).slice(0, 60), facts: facts.slice(0, 80), heads };
}
// ---- math lines we can check ourselves ----
type Mth = { how: 'sum' | 'percent' | 'line'; of: string; ans: string } | null;
const say = (s: string) => s.replace(/\*/g, 'x');
/** null: it is math, but wrong or unreadable, so it is skipped. 'none': not one of the three shapes. */
export function readMath(l: string): Mth | 'none' {
  const s = l.replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/(\d)\s*x\s*(?=\d)/gi, '$1 * ').replace(/[.;]$/, '').trim(); let m: RegExpExecArray | null;
  if ((m = /^\$?([\d.]+)\s*%\s*of\s*\$?([\d,.]+)\s*=\s*\$?([\d,.]+)$/i.exec(s))) { const a = readNumber(m[1]), b = readNumber(m[2]), c = readNumber(m[3]); if (!a.ok || !b.ok || !c.ok) return null; return Math.abs(toFloat(a.value) * toFloat(b.value) / 100 - toFloat(c.value)) < 1e-9 ? { how: 'percent', of: `${m[1]}|${m[2].replace(/,/g, '')}`, ans: m[3] } : null; }
  if ((m = /^(-?\d*)\s*([a-z])\s*([+-])\s*(\d+)\s*=\s*(-?\d+)\s*(?:,|;|so|then|->|→|\s)\s*(?:so\s+)?\2\s*=\s*(-?\d+)$/i.exec(s))) { const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = +(m[3] + m[4]); return a && a * +m[6] + b === +m[5] ? { how: 'line', of: `${a}|${m[2]}|${b}`, ans: m[6] } : null; }
  if ((m = /^([\d\s.+*/^()$-]+)=\s*\$?(-?[\d,.]+(?:\s*\/\s*\d+)?)$/.exec(s)) && /\d\s*[+*/^-]\s*[\d(]/.test(m[1])) { try { const e = m[1].replace(/\$/g, '').trim(), v = exact(parse(e)), c = readNumber(m[2]); return v && c.ok && feq(v, c.value) ? { how: 'sum', of: e, ans: m[2] } : null; } catch { return null; } }
  return 'none';
}
const nice = (v: { n: bigint; d: bigint }) => { const x = toFloat(v); return Number.isInteger(Math.round(x * 100 * 1e6) / 1e6) && Math.abs(x) < 1e7 ? String(Math.round(x * 100) / 100) : null; };
function mathQs(f: Fact, r: Rng): Question[] {
  const m = readMath(f.line), out: Question[] = []; if (!m || m === 'none') return out; const same = new Set<string>();
  const make = (ask: string, ans: string, check: Question['check'], steps: string[], clues: [string, string, string]) => { if (same.has(ask) || same.has(ans)) return; same.add(ask); same.add(ans); out.push({ id: '', card: 0, level: out.length ? 'hard' : 'medium', kind: 'number', ask, answer: ans, accept: [], clues, steps, why: `Your notes show the same steps: ${f.line}`, seconds: 0, mistakes: [], check, source: f.line }); };
  for (let tries = 0; tries < 30 && out.length < 2; tries++) {
    const d = 1 + Math.floor(r() * 6);
    if (m.how === 'percent') { const [a, b] = m.of.split('|').map(Number), na = Math.max(5, Math.min(95, a + (d - 3) * 5)), nb = b + d * 10, v = na * nb / 100; if ((na === a && nb === b) || !Number.isInteger(v * 100)) continue; make(`Your notes show: '${f.line}' Now try ${na}% of ${nb}.`, String(v), { how: 'sum', of: `${na} / 100 * ${nb}` }, [`${na}% means ${na} out of 100.`, `${na} / 100 x ${nb} = ${v}`], [`Your example does it like this: ${f.line}`, `${na}% means ${na} out of every 100.`, `Work out ${na} / 100 x ${nb}.`]); }
    else if (m.how === 'line') { const [as, x, bs] = m.of.split('|'), a = +as, b = +bs, n = +m.ans + d - 3; if (n === +m.ans) continue; const c = a * n + b, left = `${a === 1 ? '' : a === -1 ? '-' : a}${x} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`; make(`Your notes show: '${f.line}' Now solve ${left} = ${c}. What is ${x}?`, String(n), { how: 'solves', of: `${left} = ${c}` }, [b < 0 ? `Add ${-b} to both sides: ${c - b}.` : `Take ${b} from both sides: ${c - b}.`, `Divide by ${a}: ${x} = ${n}`], ['Do the same steps your example does.', b < 0 ? `First add ${-b} to both sides.` : `First take ${b} from both sides.`, `Then divide by ${a}.`]); }
    else { const nums = [...m.of.matchAll(/\d+(\.\d+)?/g)].filter((k) => !/[/^]\s*\(?\s*$/.test(m.of.slice(0, k.index))); if (!nums.length) return out; const k = nums[Math.floor(r() * nums.length)], e = m.of.slice(0, k.index) + String(+(+k[0] + d).toFixed(2)) + m.of.slice(k.index! + k[0].length); let v; try { v = exact(parse(e)); } catch { v = null; } const s = v && nice(v); if (!s) continue; make(`Your notes show: '${f.line}' Now try ${say(e)}.`, s, { how: 'sum', of: e }, [`${say(e)} = ${s}`], ['Only one number changed from your example.', `Your example has ${k[0]}. Here it is ${+(+k[0] + d).toFixed(2)}.`, /[+-]/.test(e) && /[*/]/.test(e) ? 'Do times and divide first, then plus and minus, the way your example does.' : 'Put the new number in, and do each step the way your example does.']); }
  }
  return out;
}
// ---- blanks ----
type Hole = { word: string; at: number; type: 'number' | 'name' | 'word'; loose?: boolean };
const BEFORE_NOUN = /(^|\s)(a|an|the|of|in|into|on|by|from|to|and|or|with|under|called|as|for|its|their|many|some|few|two|three|four|five|six|\d[\d,.]*|el|la|los|las|un|una|de|del|y|en|le|les|des|du|et|au)\s+([\p{L}-]+\s+)?$/iu;
const stem = (w: string) => wordKey(w);
function holes(f: Fact, heads: Set<string>): Hole[] {
  const s = f.line, all = [...s.matchAll(/[\p{L}\p{N}][\p{L}\p{N}'’-]*(?:[.,]\d+)*/gu)], count = (w: string) => all.filter((m) => stem(m[0]) === stem(w)).length, out: Hole[] = [];
  for (const [i, m] of all.entries()) { const w = m[0], at = m.index!; if (/^\d[\d,.]*$/.test(w)) { if (count(w) === 1 && readNumber(w).ok && !/([/^]\s*|\d[-–—])$/.test(s.slice(0, at)) && !/^(\s*[/^]|[-–—]\d)/.test(s.slice(at + w.length))) out.push({ word: w, at, type: 'number' }); continue; }
    if (heads.has(stem(w)) || FILLER.has(w.toLowerCase().replace(/['’]/g, '')) || count(w) > 1 || /\d/.test(w)) continue; const cap = /^\p{Lu}/u.test(w);
    if (cap && i > 0 && !/[.!?:]\s*["'(]*$/.test(s.slice(0, at))) { let end = at + w.length, j = i; while (all[j + 1] && /^\p{Lu}/u.test(all[j + 1][0]) && all[j + 1].index === end + 1 && s[end] === ' ' && j - i < 2) { j++; end = all[j].index! + all[j][0].length; } const p = all[i - 1]; if (p && /^\p{Lu}/u.test(p[0]) && p.index! + p[0].length + 1 === at) continue; if (w.length > 2 || j > i) out.push({ word: s.slice(at, end), at, type: 'name' }); continue; }
    if (w.length >= 6 && !cap) out.push({ word: w, at, type: 'word', loose: !BEFORE_NOUN.test(s.slice(0, at)) || /(ing|ed|ly)$/.test(w) }); }
  const rank = { number: 0, name: 1, word: 2 }, firm = out.filter((h) => !h.loose); return (firm.length ? firm : out).sort((a, b) => rank[a.type] - rank[b.type] || b.word.length - a.word.length);
}
const blank = (f: Fact, h: Hole) => f.line.slice(0, h.at) + '____' + f.line.slice(h.at + h.word.length);
const digits = (w: string) => w.replace(/\D/g, '').length;
/** 3 other words of the same kind from the notes that would not make another true line. */
function others(f: Fact, h: Hole, all: { f: Fact; h: Hole }[], lines: Set<string>, r: Rng, need = 3): string[] {
  const got = new Map<string, string>(); for (const o of shuffle(all, r)) { const k = stem(o.h.word); if (o.h.type !== h.type || k === stem(h.word) || got.has(k) || (h.type === 'number' && digits(o.h.word) !== digits(h.word)) || words(f.line).some((w) => stem(w) === k) || (h.type === 'word' && o.h.word.slice(-2) !== h.word.slice(-2) && got.size < 1 && r() < 0.5)) continue; if (lines.has(f.line.replace(h.word, o.h.word).toLowerCase())) continue; got.set(k, o.h.word); if (got.size === need) break; } return [...got.values()];
}
const near = (f: Fact, facts: Fact[], q: Pick<Question, 'answer' | 'accept' | 'kind'>) => { const i = facts.indexOf(f), same = facts.map((x, j) => ({ x, d: Math.abs(j - i) })).filter(({ x }) => x !== f && x.head === f.head && !gives(x.line, q)).sort((a, b) => a.d - b.d)[0]; return same ? `Near it, your notes say: '${same.x.line}'` : f.head && !gives(f.head, q) ? `Look under '${f.head}' in your notes.` : 'Think back to the line in your lesson.'; };
function clues(f: Fact, facts: Fact[], ans: string, accept: string[], kind: 'number' | 'text'): [string, string, string] {
  const first = near(f, facts, { answer: ans, accept, kind }); if (kind === 'number') { const v = toFloat((readNumber(ans) as { value: ReturnType<typeof frac> }).value), d = ans.replace(/\D/g, ''); return d.length > 2 ? [first, `It has ${d.length} digits and starts with ${d[0]}.`, `It starts ${d.slice(0, Math.ceil(d.length / 2))}, then ${Math.floor(d.length / 2)} more.`] : [first, `It is less than ${Math.ceil(v) + 7}.`, `It is more than ${Math.max(-1, Math.floor(v) - 3)} and less than ${Math.ceil(v) + 3}.`]; }
  const n = [...ans.replace(/\s/g, '')].length, w = ans.split(' ').length; return [first, `${w > 1 ? `${w} words` : `${n} letters`}, starting with ${ans[0].toUpperCase()}.`, `It starts '${ans.slice(0, Math.ceil(ans.length / 2)).trim()}'.`];
}
export type Made = { deck: Deck | null; facts: number; quick: boolean; say: string };
export function playNow(raw: string, seed: string | number = 1): Made {
  const N = readNotes(raw), r = rng(String(seed) + N.text.length), heads = new Set([N.title && N.heads.includes(N.title) ? N.title : '', ...N.heads].flatMap(words).map(stem)), { facts } = N, lines = new Set(facts.map((f) => f.line.toLowerCase()));
  const pairs = facts.filter((f) => f.kind === 'pair'), usePairs = pairs.filter((p) => !words(p.b!).some((w) => words(p.a!).some((x) => x.length > 3 && stem(x) === stem(w)))), both = pairs.length >= 3, qs: Question[] = [];
  const plain = facts.filter((f) => f.kind === 'line' || (f.kind === 'pair' && !both && words(f.line).length >= 4)), all = plain.flatMap((f) => holes(f, heads).map((h) => ({ f, h })));
  const add = (q: Omit<Question, 'id' | 'card' | 'steps' | 'seconds' | 'mistakes'> & Partial<Question>) => { qs.push({ id: '', card: 0, steps: [q.why], seconds: 0, mistakes: [], ...q }); };
  if (both) for (const p of usePairs) { // both ways round
    const rest = shuffle(usePairs.filter((x) => x !== p && stem(x.a!) !== stem(p.a!) && stem(x.b!) !== stem(p.b!)), r), q = { answer: p.a!, accept: [] as string[], kind: 'text' as const };
    if (rest.length >= 2) add({ level: 'easy', kind: 'choice', ask: `In your notes, what goes with '${p.a}'?`, answer: p.b!, accept: [], choices: [p.b!, ...rest.slice(0, 3).map((x) => x.b!)], clues: [near(p, facts, { answer: p.b!, accept: [], kind: 'text' }), `It isn't '${rest[0].b}'.`, `It isn't '${rest[1].b}' either.`], why: `Your notes say: '${p.line}'`, source: p.line });
    if (words(p.a!).length <= 3) add({ level: 'medium', kind: 'text', ask: `Which word or name in your notes goes with this? '${p.b}'`, answer: p.a!, accept: [], clues: [near(p, facts, q), ...clues(p, facts, p.a!, [], 'text').slice(1)] as Question['clues'], why: `Your notes say: '${p.line}'`, source: p.line });
  }
  const extra: Question[] = [];
  for (const f of plain) { const hs = holes(f, heads).slice(0, 2); hs.forEach((h, k) => {
    const isNum = h.type === 'number', accept = h.type === 'name' && h.word.includes(' ') ? [h.word.split(' ').at(-1)!].filter((w) => w.length > 3) : [], before = /^(It|They|This|These|He|She|Ella|Ellos|Esto)\b/.test(f.line) && f.prev && f.prev !== f.line ? `${f.prev} ` : '', wrong = others(f, h, all, lines, r), choice = wrong.length === 3 && (k === 0 ? (qs.length + extra.length) % 2 === 0 : false);
    const base = { ask: `Your notes say: '${before}${blank(f, h)}'`, answer: h.word, accept, why: `Your notes say: '${f.line}'`, source: f.line }, to = k ? extra : qs, push = (q: Omit<Question, 'id' | 'card' | 'steps' | 'seconds' | 'mistakes'>) => to.push({ id: '', card: 0, steps: [q.why], seconds: 0, mistakes: [], ...q });
    if (gives(before + blank(f, h), { answer: h.word, accept, kind: isNum ? 'number' : 'text' })) return;
    if (choice) push({ ...base, level: 'easy', kind: 'choice', choices: [h.word, ...wrong], clues: [near(f, facts, { answer: h.word, accept, kind: 'text' }), `It isn't ${wrong[0]}.`, `It isn't ${wrong[1]} either.`] }); else push({ ...base, level: k ? 'hard' : 'medium', kind: isNum ? 'number' : 'text', clues: clues(f, facts, h.word, accept, isNum ? 'number' : 'text') });
  }); }
  for (const f of facts) if (f.kind === 'math') qs.push(...mathQs(f, r));
  // the lesson is their own lines with one word to tap in
  const cards: Card[] = [], from: Fact[] = [], cardOf = (f: Fact, other = false): Card | null => {
    if (f.kind === 'math') { if (other) return null; const q = qs.find((x) => x.source === f.line); if (!q) return null; const v = +q.answer, c = [q.answer, String(v + 1), String(v + 10)]; return { example: `Your notes show: ${f.line}`, ask: q.ask.replace(/^Your notes show: '.*' Now/, 'Now'), choices: c, right: q.answer, why: q.steps.at(-1)!, rule: f.line, name: f.head || 'From your notes' }; }
    if (f.kind === 'pair' && both) { const rest = pairs.filter((x) => x !== f && stem(x.a!) !== stem(f.a!)).slice(0, 2); if (other && rest.length) return { example: `'${f.a}'`, ask: 'What do your notes say about this?', choices: [f.b!, ...rest.map((x) => x.b!)], right: f.b!, why: `Your notes say: '${f.line}'`, rule: f.line, name: '' }; return rest.length ? { example: `'${f.b}'`, ask: 'Which one is this?', choices: [f.a!, ...rest.map((x) => x.a!)], right: f.a!, why: `Your notes say: '${f.line}'`, rule: f.line, name: f.head || f.a! } : null; }
    const hs = holes(f, heads), full = hs.filter((x) => others(f, x, all, lines, r, 2).length === 2), h = other ? full.find((x) => x !== (full[0] ?? hs[0])) : full[0] ?? hs[0]; if (!h) return null; let c = others(f, h, all, lines, r, 2); if (other && c.length < 2) return null; if (!c.length) c = [...new Set(all.filter((o) => stem(o.h.word) !== stem(h.word) && !words(f.line).some((w) => stem(w) === stem(o.h.word))).map((o) => o.h.word))].slice(0, 2); return c.length ? { example: f.prev && /^(It|They|This|These|He|She)\b/.test(f.line) ? f.prev : f.head ? `From '${f.head}':` : 'From your notes:', ask: `'${blank(f, h)}' Which one is missing?`, choices: [h.word, ...c], right: h.word, why: `Your notes say: '${f.line}'`, rule: f.line, name: f.head || 'From your notes' } : null; };
  const usable = facts.filter((f) => [...qs, ...extra].some((q) => q.source === f.line)), step = Math.max(1, usable.length / 5); for (let i = 0; i < usable.length && cards.length < 5; i += step) { const f = usable[Math.floor(i)], c = from.includes(f) ? null : cardOf(f); if (c) { cards.push(c); from.push(f); } }
  const cardFor = (q: Question) => { const i = from.findIndex((f) => f.line === q.source); if (i >= 0) return i; const f = facts.find((x) => x.line === q.source)!, at = facts.indexOf(f), d = from.map((x, k) => ({ k, d: Math.abs(facts.indexOf(x) - at) + (x.head === f.head ? 0 : 50) })).sort((a, b) => a.d - b.d); return d[0]?.k ?? 0; };
  const good: Question[] = []; for (const q of [...qs, ...extra]) { q.card = cardFor(q); q.id = 'n' + (good.length + 1); if (!checkQuestion(q, cards.length, N.text) && !good.some((g) => g.ask === q.ask) && good.filter((g) => stem(g.answer) === stem(q.answer)).length < 2) good.push(q); }
  const count = new Set(good.map((q) => q.source)).size;
  if (count < 3 || !cards.length) return { deck: null, facts: count, quick: true, say: count === 0 ? 'I couldn\'t find any facts in there. Add a few lines like "The Moon is 384,400 km away", or fly a ready topic.' : `I only found ${count} fact${count === 1 ? '' : 's'}. Add a few more lines, or fly a ready topic.` };
  const once = (i: number, id: string): Question => { const c = cardOf(from[i], true) ?? cards[i]; return { id, card: i, level: 'easy', kind: 'choice', ask: `${c.example} ${c.ask}`, answer: c.right, accept: [], choices: c.choices, clues: ['', '', ''], steps: [c.why], why: c.why, seconds: 0, mistakes: [], source: c.rule }; };
  return { facts: count, quick: count < 5, say: 'Straight from your notes. For a real lesson, use an AI.', deck: { v: 1, title: N.title, lang: guessLang(N.text), level: 'middle', notesText: N.text.slice(0, 20000), plain: true, before: once(0, 'before'), after: once(cards.length - 1, 'after'), lesson: { bigIdea: 'These are the main lines from your notes. Tap the missing word into each one.', comparison: 'Straight from your notes. For a real lesson, use an AI.', cards }, questions: good } };
}
