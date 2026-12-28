import { describe, expect, it } from 'vitest';
import { RaceCtl, fixFor, ideaName, ideaOf } from '../src/racectl.ts';
import { exampleFor, exampleProblem } from '../src/example.ts';
import { mendRun } from '../src/link.ts';
import { askWho, practice, understood } from '../src/learn.ts';
import { fresh } from '../src/save.ts';
import { readRun, runCode } from '../src/link.ts';
import type { Runner } from '../src/racectl.ts';
import { playNow } from '../src/playnow.ts';
import { TOPICS } from '../src/topics/index.ts';
import type { Question } from '../src/types.ts';

const deck = TOPICS.find((t) => t.id === 'percent')!.deck, base = deck.questions.filter((q) => !q.twinOf && q.level !== 'wormhole' && q.kind !== 'choice');
const card = base.map((q) => q.card).find((c) => base.filter((q) => q.card === c).length >= 2)!, two = base.filter((q) => q.card === card).slice(0, 2);
const race = (order: Question[]) => new RaceCtl({ topic: 'percent', deck, diff: 'medium', learner: 'middle', quick: true, clock: 'off', seed: 1, order, friends: false });
const right = (c: RaceCtl) => { c.answer(c.q.answer); c.next(); }, wrong = (c: RaceCtl, n = 1) => { for (let i = 0; i < n; i++) c.answer(String(987654 + Math.random() * 1e6 | 0)); };
const lost = (c: RaceCtl) => { while (!c.reveal) { wrong(c); if (c.example) c.closeExample(); } c.next(); };
const lap = (c: RaceCtl, ok = true) => { while (!c.me.done) { if (ok) right(c); else { wrong(c); c.next(); } } };
const state = (c: RaceCtl, end?: { card: number; right: boolean }) => understood(c, end).map((x) => x.state);

describe('what the results say you understand', () => {
  it('Knew it only when it was right with no miss', () => {
    const a = race(two); right(a); right(a); expect(understood(a)).toMatchObject([{ card, state: 'knew', n: 2, m: 2 }]);
    const b = race([two[0]]); b.clue(); right(b); expect(state(b)).toEqual(['shaky']);
    const c = race(two); right(c); c.clue(); right(c); expect(state(c)).toEqual(['knew']);
  });
  it('Fixed it only when new facts came out right alone after a miss', () => {
    const a = race(two); wrong(a); right(a); right(a); expect(state(a)).toEqual(['fixed']);
    const b = race([two[0]]); wrong(b); right(b); expect(state(b)).toEqual(['shaky']);
    const c = race(two); right(c); wrong(c); right(c); expect(state(c)).toEqual(['shaky']);
    const d = race([two[0]]); lost(d); expect(state(d)).toEqual(['shaky']); expect(state(d, { card, right: true })).toEqual(['fixed']);
  });
  it('a miss on the last question is never hidden', () => { const a = race(two); right(a); right(a); expect(state(a, { card, right: false })).toEqual(['shaky']); expect(state(a, { card: card + 1, right: false })).toEqual(['knew']); });
  it('practice is on that idea, never the same facts twice, and new ones first', () => { const a = race(two), p = practice(a, card); expect(p.length).toBeGreaterThan(0); expect(p.every((q) => q.card === card)).toBe(true); expect(p.some((q) => two.includes(q))).toBe(false); expect(new Set(p.map((q) => q.twinOf ?? q.id)).size).toBe(p.length); });
  it('the lap decides: right on new facts is Fixed it, a miss there is Still shaky', () => {
    for (const ok of [true, false]) { const a = race(two); wrong(a); right(a); right(a); expect(a.me.done).toBe(false); expect(a.q.id).not.toBe(two[0].id); expect(a.q.card).toBe(card); const was = a.me.dist; lap(a, ok); expect(state(a)).toEqual([ok ? 'fixed' : 'shaky']); expect(a.me.dist - was).toBe(ok ? 10 : 0); const line = a.runLine(); expect(line).toHaveLength(3); expect(mendRun({ name: 'x', eq: {}, d: line })?.d).toEqual(line); }
  });
  it('every ready question can come back with facts that are not its own or its example\'s', () => {
    for (const t of TOPICS) { const ids = t.deck.questions.filter((q) => !q.twinOf).slice(0, 10).map((q) => q.id); for (const q of t.deck.questions.filter((x) => x.level !== 'wormhole')) { const f = fixFor(t.deck, q, ids.includes(q.id) ? ids : [q.id]), e = exampleFor(t.deck, q)!; expect(f, q.ask).toBeTruthy(); expect(f!.card, q.ask).toBe(q.card); expect(f!.ask).not.toBe(q.ask); expect(exampleProblem(e, f!), q.ask).not.toBe('same facts'); } }
  });
  it('a race picked up in the middle of its lap goes on there', () => { const a = race(two); wrong(a); right(a); right(a); const b = race(two); b.restore(a.events); expect([b.lapAt, b.q.id]).toEqual([0, a.q.id]); });
});
describe('pasted notes with no AI', () => {
  const d = playNow('Volcanoes\nMagma is melted rock under the ground.\nLava is melted rock that has reached the surface.\nA shield volcano has gentle slopes and runny lava.\nA composite volcano has steep sides and explodes.\nMauna Loa is a shield volcano in Hawaii.\nPumice is a rock full of gas bubbles that can float on water.\nObsidian is volcanic glass that forms when lava cools fast.\nA caldera is a large bowl that forms when a volcano collapses.', 1).deck!;
  const mate = (a: Question) => d.questions.find((q) => q.card === a.card && q.source !== a.source), a = d.questions.find(mate)!, b = mate(a)!, go = (order: Question[]) => new RaceCtl({ topic: '', deck: d, diff: 'medium', learner: 'middle', quick: true, clock: 'off', seed: 1, order, friends: false });
  it('getting one line right never says another line was fixed', () => { const c = go([a, b]); lost(c); right(c); const u = understood(c); expect(u.map((x) => [ideaName(d, x.card), x.state])).toEqual([[a.source, 'shaky'], [b.source, 'knew']]); });
  it('the lap and practice stay on the same line', () => { for (const q of d.questions) { const f = fixFor(d, q, [q.id]); if (f) expect(f.source).toBe(q.source); } for (const q of practice(go([a, b]), ideaOf(d, a))) expect(q.source).toBe(a.source); });
});

describe('ask someone who got it', () => {
  const four = [0, 1, 3, 4].map((c) => base.find((q) => q.card === c)!), eq = fresh().eq, mate = (name: string, d: number[], o: Partial<Runner> = {}): Runner => ({ id: 'r' + name, name, kind: 'recorded', eq, run: { name, eq, d }, ...o });
  const flew = (miss: number[]) => { const c = race(four); four.forEach((_, i) => { if (miss.includes(i)) wrong(c); right(c); }); lap(c); return c; }, who = (c: RaceCtl, rs: Runner[]) => askWho(c, rs).map((a) => a.who);
  it('names a friend who got that same question, and nobody when nobody did', () => { const c = flew([1]); expect(askWho(c, [mate('Mia', [60, 160, 260, 360])])).toEqual([{ card: 1, q: four[1], who: 'Mia' }]); expect(who(c, [mate('Mia', [100, 160, 260, 360])])).toEqual([null]); expect(who(c, [mate('Mia', [100, 179, 260, 360])])).toEqual([null]); expect(who(c, [mate('Mia', [100, 180, 260, 360])])).toEqual(['Mia']); });
  it('picks a different friend for each idea when it can', () => { const c = flew([0, 1]), all = [100, 200, 300, 400]; expect(new Set(who(c, [mate('Mia', all), mate('Sam', all)]))).toEqual(new Set(['Mia', 'Sam'])); expect(who(c, [mate('Mia', all), mate('Sam', [0, 0, 0, 0])])).toEqual(['Mia', 'Mia']); });
  it('two friends with the same name both work', () => { expect(who(flew([0, 1]), [mate('Mia', [100, 100, 100, 100]), mate('Mia', [0, 100, 100, 100], { id: 'r2' })])).toEqual(['Mia', 'Mia']); });
  it('skips the maker, your own best, the lap, and anyone still flying', () => { const c = flew([3]), all = [100, 200, 300, 400]; expect(who(c, [mate('x', all, { id: 'maker' }), mate('Your best', all, { id: 'best', kind: 'best' })])).toEqual([]); expect(who(c, [mate('Mia', [100, 200, 300, 300, 400])])).toEqual([null]); expect(who(c, [mate('Mia', [100, 200], { kind: 'live' })])).toEqual([]); expect(who(flew([]), [mate('Mia', all)])).toEqual([]); });
  it('a Wormhole win is not an answer to the main question', () => { const seven = base.slice(0, 8), c = new RaceCtl({ topic: 'percent', deck, diff: 'medium', learner: 'middle', quick: false, clock: 'off', seed: 1, order: seven, worm: deck.questions.find((q) => q.level === 'wormhole'), friends: true }); c.worm(false); while (!c.me.done) { if (c.offered) c.worm(false); if (c.q === seven[6] && !c.tried.length) wrong(c); right(c); } const d = (j: number) => [0, 0, 0, 0, 0, 0, j, j]; expect(who(c, [mate('Mia', d(180))])).toEqual([null]); expect(who(c, [mate('Mia', d(100))])).toEqual(['Mia']); });
  it('a run code from before the fix-it lap reads the same way', () => { const code = readRun(runCode('abcdefgh', { name: 'Mia', eq, d: [100, 200, 300, 400] })); expect(code.ok).toBe(true); if (code.ok) expect(who(flew([2]), [mate('Mia', code.run.d)])).toEqual(['Mia']); });
});
