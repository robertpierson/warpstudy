import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { exampleFor, exampleProblem, noteAround, readPic } from '../src/example.ts';
import { readDeck, shapeExample } from '../src/check.ts';
describe('Show me an example', () => {
  for (const t of TOPICS) it(`${t.id}: every question has a solved example with other facts, and its answer is worked out again`, () => {
    const d = t.deck, bad: string[] = [], pool = [d.before, d.after, ...d.questions];
    for (const q of pool) if (!exampleFor(d, q)) bad.push(`${q.id}: ${(d.examples ?? []).filter((e) => e.for!.includes(q.twinOf ?? q.id)).map((e) => pool.filter((x) => (x.twinOf ?? x.id) === (q.twinOf ?? q.id)).map((x) => `${x.id} ${exampleProblem(e, x)} (${x.answer})`).join(', ')).join() || 'none'}`);
    for (const e of d.examples!) for (const id of e.for!) if (!pool.some((q) => q.id === id)) bad.push(`no question ${id}`);
    expect(bad).toEqual([]);
  });
  it('an example from an AI needs a real note line and math that works out, or the note line and the card show instead', () => {
    const d = TOPICS[0].deck, q = d.questions[0], notes = d.notesText!, e = { card: q.card, ask: 'A $30 bag is 50% off, then 10% off. What do you pay?', steps: ['30 x 0.5 = 15.', '15 x 0.9 = 13.5.'], answer: '13.5', check: { how: 'sum', of: '30*0.5*0.9' }, source: q.source };
    const pick = (x: object) => { const s = shapeExample(x, 5, notes); return s && exampleFor({ ...d, examples: [s] }, q); };
    expect(pick(e)?.answer).toBe('13.5');
    expect([pick({ ...e, answer: '14' }), pick({ ...e, check: undefined }), pick({ ...e, source: 'Not a line in the notes.' }), pick({ ...e, ask: q.ask }), pick({ ...e, steps: ['One step.'] })].some(Boolean)).toBe(false);
    const own = readDeck(JSON.stringify({ ...d, examples: [e, { ...e, source: 'made up' }] }), notes).deck!; expect(own.examples).toHaveLength(1);
  });
  it('small pictures are readable, and grow with the steps', () => { for (const t of TOPICS) for (const e of t.deck.examples!) { const p = readPic(e.pic); expect(p, e.ask).toBeTruthy(); expect([0, 1], e.ask).toContain(p!.rows.length - e.steps.length); } expect([readPic('bars:a=x,b=2'), readPic('chain:one'), readPic('<b>'), readPic(undefined)]).toEqual([null, null, null, null]); });
  it('finds the note line and its neighbors', () => { expect(noteAround('one\ntwo is here. three\nfour', 'two is here.')).toEqual(['one', 'two is here.', 'three']); expect(noteAround(undefined, 'x')).toEqual(['', 'x', '']); });
});
