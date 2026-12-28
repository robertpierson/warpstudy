import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { CUT, linkFor, fileFor, newRoom, pack, readRun, runCode, sum, unpack, type Shared } from '../src/link.ts';
import { TOPICS, topicById } from '../src/topics/index.ts';
import { playNow } from '../src/playnow.ts';
import { fresh, type Run } from '../src/save.ts';
import { RaceCtl, fixFor, pickQuestions } from '../src/racectl.ts';
import type { Deck } from '../src/types.ts';
import { rng } from '../src/rng.ts';
const ready = (id: string) => topicById(id)?.deck, eq = fresh().eq, run = (name: string, n = 10): Run => ({ name, eq, d: Array.from({ length: n }, (_, i) => (i + 1) * 80), first: 4, fixed: 1 });
const race = (o: Partial<Shared> = {}): Shared => { const d = TOPICS[0].deck, p = pickQuestions(d, { diff: 'medium', learner: 'middle', quick: false, seed: 5 }); return { room: newRoom(), topic: 'percent', title: d.title, diff: 'medium', learner: 'middle', clock: '1.5', quick: false, seed: 5, order: p.order.map((q) => q.id), worm: p.worm?.id, runs: [run('Sam'), run('Captain Noodle')], ...o }; };
const open = async (t: string) => { const r = await unpack(t, ready); if (!r.ok) throw Error(r.say); return r.race; };
const asAi = (i: number): Shared => { const d = structuredClone(TOPICS[i].deck); d.title += ' again'; const p = pickQuestions(d, { diff: 'hard', learner: 'high', quick: false, seed: 9 }); return race({ topic: '', title: d.title, deck: d, order: p.order.map((q) => q.id), worm: p.worm?.id, looked: 3 }); };
test('a ready topic goes round in a short link', async () => { const s = race(), code = await pack(s, ready), got = await open(`hey try this ${linkFor(code, 'https://x.dev/a/?q=1#old')} lol`); expect(linkFor(code, 'https://x.dev/a/?q=1#old').length).toBeLessThan(600); expect({ ...got, deck: undefined, from: undefined }).toEqual({ ...s, looked: 0, deck: undefined, from: undefined }); });
test('short notes travel as notes and rebuild the same questions', async () => { const notes = readFileSync('tests/notes/cells.txt', 'utf8'), d = playNow(notes).deck!, p = pickQuestions(d, { diff: 'easy', learner: 'middle', quick: true, seed: 3 }), s = race({ topic: '', title: d.title, deck: d, order: p.order.map((q) => q.id), worm: undefined, runs: [run('Sam', p.order.length)] }), code = await pack(s, ready), got = await open(code); expect(linkFor(code, 'https://robertpierson.github.io/warpstudy/').length).toBeLessThan(1900); expect(got.deck!.questions).toEqual(d.questions); expect(got.order).toEqual(s.order); });
test('an AI deck travels whole, or trimmed to this race', async () => { for (const i of [0, 1, 2, 3]) { const s = asAi(i), full = await open(await pack(s, ready)), code = await pack(s, ready, true), small = await open(code); expect(full.order).toEqual(s.order); expect(full.deck!.questions.length).toBeGreaterThan(small.deck!.questions.length); expect(small.order).toEqual(s.order); expect(small.looked).toBe(3); expect(code.length).toBeLessThan((await pack(s, ready)).length * 0.6); expect(fileFor(s.title, linkFor(code, 'https://x.dev/'))).toContain(code); } });
test('cut off, one letter changed, junk, huge: a plain line and no crash', async () => {
  const code = await pack(race(), ready), r = rng(4); for (const n of [30, 60, code.length - 1]) { const x = await unpack(code.slice(0, n), ready); expect(x.ok).toBe(false); if (!x.ok) expect(x.say).toBe(CUT); }
  for (let i = 0; i < 300; i++) { const at = 9 + Math.floor(r() * (code.length - 9)), c = 'abcXYZ019_-'[Math.floor(r() * 11)]; if (code[at] === c) continue; const x = await unpack(code.slice(0, at) + c + code.slice(at + 1), ready); expect(x.ok).toBe(false); }
  for (const t of ['', 'hello', '#r=', 'R1', 'R1' + 'a'.repeat(5000), '<script>alert(1)</script>', 'x'.repeat(700000)]) expect((await unpack(t, ready)).ok).toBe(false);
  const bomb = await new Response(new Blob(['a'.repeat(5e6)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(), z = Buffer.from(bomb).toString('base64url'); expect((await unpack(`R1${sum(z)}${z}`, ready)).ok).toBe(false);
});
test('HTML and cheating runs inside a link stay harmless', async () => { const s = race({ runs: [{ ...run('<img src=x onerror=1>') }, { ...run('Cheat'), d: [9999] }, { ...run('Back'), d: [100, 50, 60] }, run('Fine')] }), got = await open(await pack(s, ready)); expect(got.runs.map((r) => r.name)).toEqual(['<img src=x oner', 'Fine'].map((x) => x.slice(0, 16)).map((x, i) => (i ? x : '<img src=x onerr'))); });
test('a hostile deck in a link cannot hang the game, and a shortened link carries no notes', async () => {
  const s = asAi(0), q = s.deck!.questions[1]; q.check = { how: 'sum', of: '((((9^64)^64)^64)^64)^64' }; const t = Date.now(), full = await unpack(await pack({ ...s, order: [q.id] }, ready), ready); expect(Date.now() - t).toBeLessThan(1500); expect(full.ok).toBe(false);
  const p = asAi(1); p.deck!.notesText = 'my private diary line\n' + TOPICS[1].deck.notesText; const small = await open(await pack(p, ready, true)); expect(JSON.stringify(small)).not.toContain('diary');
});
test('run codes are under 150 characters and come back the same', () => {
  const r = rng(8); for (let i = 0; i < 2000; i++) { let at = 0; const x: Run = { name: ['Sam', '🚀🚀🚀🚀🚀🚀🚀🚀', 'ñandú número 1234', 'WWWWWWWWWWWWWWWW', '宇宙船宇宙船宇宙船宇宙船宇宙船宇'][i % 5], eq, d: Array.from({ length: 11 }, () => (at += Math.floor(r() * 150))), first: i % 11, fixed: i % 6, ...(i % 2 ? { own: true } : {}) }, room = newRoom(), code = runCode(room, x); expect(code.length).toBeLessThan(150); const got = readRun(`here: ${code} !`); if (!got.ok) throw Error(got.say); expect(got.room).toBe(room); expect(got.run.d).toEqual(x.d); expect(got.run.first).toBe(x.first); expect(x.name.startsWith(got.run.name)).toBe(true); }
  const c = runCode(newRoom(), run('Sam')); expect(readRun(c.slice(0, -3)).ok).toBe(false); expect(readRun(c.replace(/.$/, (z) => (z === 'A' ? 'B' : 'A'))).ok).toBe(false); expect(readRun('nope').ok).toBe(false);
});
test('links and run codes made before the fix-it lap still open and fly', async () => {
  const old = JSON.parse(readFileSync('tests/fixtures/old-links.json', 'utf8')) as { ready: string; trimmed: string; run: string; order: string[] };
  for (const code of [old.ready, old.trimmed]) {
    const r = await open(code), by = (id: string) => r.deck!.questions.find((q) => q.id === id)!; expect(r.order).toEqual(old.order); expect(r.runs.map((x) => x.d.length)).toEqual([5, 6]);
    const c = new RaceCtl({ topic: r.topic, deck: r.deck!, diff: r.diff, learner: r.learner, quick: r.quick, clock: 'off', seed: r.seed, order: r.order.map(by), friends: true }); let n = 0;
    while (!c.me.done && n++ < 40) { if (c.example) c.closeExample(); const q = c.q, miss = c.me.q === 1 && !c.me.wrong && !c.single; if (q.kind === 'choice') c.choose(q.choices!.findIndex((x) => (x === q.answer) !== miss)); else c.answer(miss ? '98765' : q.answer); c.next(); }
    expect(c.me.done).toBe(true); expect(c.me.lap).toHaveLength(code === old.ready ? 1 : 0);
  }
  expect(readRun(old.run)).toMatchObject({ ok: true, run: { name: 'Old one', d: [100, 180, 280, 340, 440] } });
});
test('a shortened link keeps the questions its fix-it lap needs, so everyone gets the same lap', async () => {
  for (const i of [0, 1, 2, 3]) { const s = asAi(i), small = await open(await pack(s, ready, true)), laps = (d: Deck) => s.order.map((id) => fixFor(d, d.questions.find((q) => q.id === id)!, s.order)?.ask); expect(laps(small.deck!)).toEqual(laps(s.deck!)); }
});
