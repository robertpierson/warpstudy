import { afterAll, beforeAll, expect, test } from 'vitest';
import { createServer, type Server } from 'node:http';
import { readFileSync } from 'node:fs';
import { AiError, ask, chunks, explain, fit, goodUrl, looksMath, makeDeck, models, noteLines, request, type AI } from '../src/ai.ts';
import { readDeck } from '../src/check.ts';
import { cells } from '../src/topics/cells.ts';
import { limit } from '../src/clock.ts';
// A pretend AI server on this computer. It answers like Ollama or an OpenAI-style server, in every good and bad way we know.
let server: Server, base = '', mode = 'clean', calls = 0; const cell = readFileSync('tests/notes/cells.txt', 'utf8');
const LESSON = { title: 'Cell parts', level: 'middle', big: false, before: { ask: 'Which part releases energy?', choices: ['Mitochondria', 'Nucleus'], answer: 'Mitochondria', why: 'They release energy from sugar.' }, bigIdea: 'Each part has a job.', comparison: 'Like a town.', cards: [1, 2, 3].map((n) => ({ example: `Example ${n}.`, ask: `Pick ${n}?`, choices: ['Yes', 'No'], right: 'Yes', why: 'Because.', rule: `Rule ${n}.`, name: `Idea ${n}` })), worked: [], after: { ask: 'Which part holds DNA?', choices: ['Nucleus', 'Wall'], answer: 'Nucleus', why: 'It holds the DNA.' } };
/** Builds a question for each form the app asks for, by reading the form it sent. */
const fromForm = (schema: { properties: { questions: { minItems: number; items: { properties: Record<string, { enum?: string[] }> } } } }) => { const f = schema.properties.questions, p = f.items.properties; return { questions: Array.from({ length: f.minItems }, (_, i) => { calls++; const src = p.source.enum![i % p.source.enum!.length], ws = src.match(/[A-Za-z]{6,}/g) ?? ['Nucleus'], w = p.wrong ? `${ws[calls % ws.length]} ${calls}` : ws[calls % ws.length]; return { source: src, card: i % 3, ask: `Question number ${calls} about ${i}?`, steps: ['Read the line.'], answer: w, ...(p.wrong ? { wrong: ['red thing', 'blue thing', 'green thing'] } : { accept: [] }), why: 'The line says so.', mistakes: [{ answer: 'purplish', why: 'Not that one.' }], clues: mode === 'leaky' ? [`It is ${w}.`, 'Think.', 'Look.'] : ['Think about it.', 'Look at the line.', 'Almost there.'], seconds: mode === 'seconds' ? 99999 : 40 }; }) }; };
beforeAll(async () => {
  server = createServer((q, r) => { let body = ''; q.on('data', (d) => (body += d)); q.on('end', () => {
    if (mode === 'notallowed') { r.writeHead(403).end(); return; } if (mode === 'broken') { r.writeHead(500).end('oops'); return; } if (q.url === '/api/tags') return void r.end(JSON.stringify({ models: [{ name: 'gemma:2b' }, { name: 'huihui/qwen-abliterated:35b' }, { name: 'qwen3.5:9b' }] })); if (q.url === '/v1/models') return void r.end(JSON.stringify({ data: [{ id: 'local.gguf' }] }));
    const j = JSON.parse(body), open = q.url!.startsWith('/v1'), schema = open ? j.response_format?.json_schema?.schema : j.format; let text = schema?.properties?.questions ? JSON.stringify(fromForm(schema)) : schema ? JSON.stringify(LESSON) : 'You mixed up two parts. Look at what makes energy.';
    if (mode === 'chat') text = `<think>hmm { "a": 1 }</think>Sure! Here it is:\n\`\`\`json\n${text.replace(/\}$/, ',}')}\n\`\`\`\nHope that helps!`; if (mode === 'refuse') text = 'I am sorry, I cannot help with that.'; if (mode === 'junk') text = '][{{"x": <b>,,,'; const cut = mode === 'cut' && schema?.properties?.questions; if (cut) text = text.slice(0, Math.floor(text.length * 0.72));
    const bits = text.match(/[\s\S]{1,37}/g) ?? []; if (mode === 'hang') return void setTimeout(() => r.end(), 5000).unref();
    for (const b of bits) r.write(open ? `data: ${JSON.stringify({ choices: [{ delta: { content: b } }] })}\n\n` : JSON.stringify({ message: { content: b } }) + '\n'); r.end(open ? `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: cut ? 'length' : 'stop' }] })}\n\ndata: [DONE]\n\n` : JSON.stringify({ done: true, done_reason: cut ? 'length' : 'stop' }) + '\n'); }); });
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok)); base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
});
afterAll(() => { server.closeAllConnections(); server.close(); });
const ai = (kind: AI['kind'] = 'ollama'): AI => ({ kind, url: base, model: 'qwen3.5:9b' });
test('lists models, best first, and leaves out ones not fit for students', async () => { mode = 'clean'; expect(await models(ai())).toEqual(['qwen3.5:9b', 'gemma:2b']); expect(await models(ai('openai'))).toEqual(['local.gguf']); expect(fit('x-Uncensored-GGUF')).toBe(false); });
for (const kind of ['ollama', 'openai'] as const) for (const m of ['clean', 'chat', 'seconds']) test(`${kind}, ${m} replies make a full deck`, async () => { mode = m; const steps: string[] = [], r = await makeDeck(ai(kind), cell, { onStep: (s) => steps.push(s.say) }); expect(r.problem).toBeUndefined(); expect(r.deck!.questions.length).toBeGreaterThan(20); expect(r.deck!.questions.some((q) => q.twinOf)).toBe(true); expect(steps.length).toBeGreaterThan(8); for (const q of r.deck!.questions) expect(q.seconds === 0 || limit(q, 'middle', false) <= 480).toBe(true); });
test('a cut-off reply keeps every complete question and drops the rest', async () => { mode = 'cut'; const r = await makeDeck(ai(), cell, { twins: false }); expect(r.deck!.questions.length).toBeGreaterThan(5); expect(r.dropped.length).toBeGreaterThan(0); });
test('refusal and junk end with a plain reason, never a crash', async () => { for (mode of ['refuse', 'junk']) { const r = await makeDeck(ai(), cell); expect(r.deck).toBeNull(); expect(r.problem).toBe('nolesson'); } });
test('questions that give the answer away are dropped with the reason', async () => { mode = 'leaky'; const r = await makeDeck(ai(), cell, { twins: false }); expect(r.deck).toBeNull(); expect(r.dropped.every((d) => d.why === 'clue')).toBe(true); });
test('server off, page not allowed, broken, cancelled', async () => {
  const code = async (f: Promise<unknown>) => f.then(() => 'none', (e) => (e instanceof AiError ? e.code : 'raw ' + e)); expect(await code(models({ kind: 'ollama', url: 'http://127.0.0.1:9' }))).toMatch(/off|blocked/); mode = 'notallowed'; expect(await code(models(ai()))).toBe('blocked'); expect(await code(ask(ai(), 'a', 'b'))).toBe('blocked'); mode = 'broken'; expect(await code(ask(ai(), 'a', 'b'))).toBe('busy');
  mode = 'hang'; const c = new AbortController(); setTimeout(() => c.abort(), 50); expect(await code(makeDeck(ai(), cell, { signal: c.signal }))).toBe('stopped');
});
test('explains a wrong guess in short plain words', async () => { mode = 'clean'; expect(await explain(ai(), cells.questions[0], 'wall', 'middle')).toMatch(/mixed up/); });
test('addresses, chunks and lines', () => {
  expect(goodUrl('http://localhost:11434/api')).toBe('http://localhost:11434'); expect(goodUrl('http://127.0.0.1:1234/v1/')).toBe('http://127.0.0.1:1234'); expect(goodUrl('http://example.com')).toBeNull(); expect(goodUrl('javascript:alert(1)')).toBeNull();
  const long = Array.from({ length: 30 }, (_, i) => `# Part ${i}\n${'A fact about cells and energy. '.repeat(20)}`).join('\n'); const c = chunks(long); expect(c.length).toBeGreaterThan(2); expect(c.every((x) => x.length <= 8000)).toBe(true); expect(c.join('').replace(/\s/g, '')).toBe(long.replace(/\s/g, ''));
  expect(noteLines(cell).length).toBe(7); expect(noteLines('').length).toBe(1); expect(looksMath(readFileSync('tests/notes/linear.txt', 'utf8'))).toBe(true); expect(looksMath(cell)).toBe(false);
});
test('the copied request holds the notes, and a whole pasted deck round trips', () => {
  expect(request(cell, 'high')).toContain(cell.trim()); expect(request(cell, 'high', ['Old one?'])).toContain('Old one?'); const wrapped = `Here you go!\n\`\`\`json\n${JSON.stringify(cells)}\n\`\`\`\nEnjoy`; expect(readDeck(wrapped).deck!.questions.length).toBe(cells.questions.length);
  const cutoff = readDeck(JSON.stringify({ ...cells }).slice(0, -900)); expect(cutoff.cut).toBe(true); expect(cutoff.kept).toBeGreaterThan(10);
});
test('models that run on somebody else\'s computer or are unfiltered are never offered', () => { for (const m of ['qwen3.5:cloud', 'gpt-oss:120b-cloud', 'x-abliterated:9b', 'nomic-embed-text']) expect(fit(m)).toBe(false); expect(fit('qwen3.5:9b')).toBe(true); });
