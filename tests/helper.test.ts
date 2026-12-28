import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { OPTIONS, POST, reset } from '../api/deck.ts';
import { TOPICS } from '../src/topics/index.ts';
const SITE = 'https://game.example', KEY = 'fake-key-for-tests', deck = TOPICS[0].deck, notes = deck.notesText!; let sent: { url: string; init: RequestInit }[] = [];
const req = (body: unknown, h: Record<string, string> = {}) => new Request('https://host.example/api/deck', { method: 'POST', headers: { origin: SITE, 'x-real-ip': '10.0.0.1', ...h }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const provider = (text: string, status = 200) => vi.stubGlobal('fetch', async (url: string, init: RequestInit) => { sent.push({ url, init }); return new Response(JSON.stringify({ content: [{ type: 'text', text }], choices: [{ message: { content: text } }] }), { status }); });
beforeEach(() => { reset(); sent = []; for (const [k, v] of Object.entries({ SITE_ORIGIN: SITE, AI_API_KEY: KEY, AI_PROVIDER: 'anthropic', AI_MODEL: 'fake', AI_PER_HOUR: '3', AI_PER_DAY: '4' })) vi.stubEnv(k, v); provider('Here you go: ' + JSON.stringify(deck)); });
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
it.each(['anthropic', 'openai'])('turns notes into a checked deck with a fake %s', async (p) => {
  vi.stubEnv('AI_PROVIDER', p); const r = await POST(req({ notes, level: 'middle' })), text = await r.text(); expect(r.status).toBe(200); expect(JSON.parse(text).deck.questions.length).toBeGreaterThan(40);
  expect(sent).toHaveLength(1); expect(String(sent[0].init.body)).toContain('middle school'); expect(String(sent[0].init.body)).not.toContain(KEY); expect(text).not.toContain(KEY); expect(r.headers.get('access-control-allow-origin')).toBe(SITE); expect(r.headers.get('cache-control')).toBe('no-store');
});
it('is off without a key, and refuses other sites', async () => {
  vi.stubEnv('AI_API_KEY', ''); expect((await POST(req({ notes }))).status).toBe(503); expect((await POST(req({ notes }, { origin: 'https://other.example' }))).status).toBe(403); expect(OPTIONS(req('x', { origin: 'https://other.example' })).status).toBe(403); expect(OPTIONS(req('x')).status).toBe(204); vi.stubEnv('SITE_ORIGIN', ''); expect((await POST(req({ notes }))).status).toBe(403); expect(sent).toHaveLength(0);
});
it('limits the size, each person and the whole day', async () => {
  expect((await POST(req({ notes: 'a '.repeat(15000) }))).status).toBe(413); expect((await POST(req('{'))).status).toBe(400); expect((await POST(req({ notes: 'hi' }))).status).toBe(400); expect((await POST(req({ notes: ['x'] }))).status).toBe(400); expect(sent).toHaveLength(0);
  for (let i = 0; i < 3; i++) expect((await POST(req({ notes }))).status).toBe(200); expect((await POST(req({ notes }))).status).toBe(429); expect((await POST(req({ notes }, { 'x-real-ip': '10.0.0.2' }))).status).toBe(200); expect(await (await POST(req({ notes }, { 'x-real-ip': '10.0.0.3' }))).json()).toEqual({ error: 'day' }); expect(sent).toHaveLength(4);
});
it('gives a plain error when the provider fails or answers junk, and never repeats it', async () => {
  provider('secret detail ' + KEY, 500); const a = await POST(req({ notes })); expect(a.status).toBe(502); expect(await a.text()).toBe('{"error":"provider"}'); provider('Sorry, I cannot help.'); expect(await (await POST(req({ notes }))).json()).toEqual({ error: 'deck' });
});
