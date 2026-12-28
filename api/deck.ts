// Optional AI helper for a server. It is OFF until the host has AI_API_KEY set. It takes notes, returns a checked deck, and keeps nothing.
import { request } from '../src/ai.ts';
import { readDeck } from '../src/check.ts';
export const config = { maxDuration: 300 };
const MAX = 20000, HOUR = 3600e3, LEVELS = ['', 'early', 'elementary', 'middle', 'high', 'college'];
const env = (k: string) => (process.env[k] ?? '').trim(), many = (k: string, d: number) => (Number(env(k)) > 0 ? Number(env(k)) : d);
/** Counts live in this one running copy and vanish with it. ponytail: use a shared store if more than one copy runs. The provider's own spending limit is the real stop. */
let seen = new Map<string, number[]>(), today = '', used = 0;
export const reset = () => { seen = new Map(); today = ''; used = 0; };
type Provider = (key: string, model: string, text: string, signal: AbortSignal) => Promise<string>;
const post = async (url: string, headers: Record<string, string>, body: object, signal: AbortSignal) => { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal }); if (!r.ok) throw new Error('provider ' + r.status); return r.json(); };
const PROVIDERS: Record<string, Provider> = {
  anthropic: async (key, model, text, signal) => ((await post('https://api.anthropic.com/v1/messages', { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, { model, max_tokens: 16000, messages: [{ role: 'user', content: text }] }, signal)) as { content: { type: string; text?: string }[] }).content.map((c) => c.text ?? '').join(''),
  openai: async (key, model, text, signal) => ((await post('https://api.openai.com/v1/chat/completions', { authorization: `Bearer ${key}` }, { model, messages: [{ role: 'user', content: text }] }, signal)) as { choices: { message: { content: string } }[] }).choices[0].message.content,
};
const allowed = () => env('SITE_ORIGIN').split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean);
function reply(status: number, body: object | null, origin = ''): Response { return new Response(body && JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', vary: 'Origin', ...(origin ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type' } : {}) } }); }
/** Reads at most n letters, even if the sender lies about the size. */
async function small(req: Request, n: number): Promise<string | null> { const r = req.body?.getReader(); if (!r) return ''; const d = new TextDecoder(); let s = ''; for (;;) { const { done, value } = await r.read(); if (done) return s + d.decode(); s += d.decode(value, { stream: true }); if (s.length > n) { await r.cancel(); return null; } } }
export function OPTIONS(req: Request): Response { const o = req.headers.get('origin') ?? ''; return allowed().includes(o) ? reply(204, null, o) : reply(403, { error: 'site' }); }
export async function POST(req: Request): Promise<Response> {
  const o = req.headers.get('origin') ?? ''; if (!allowed().includes(o)) return reply(403, { error: 'site' });
  const key = env('AI_API_KEY'), model = env('AI_MODEL'), ask = PROVIDERS[env('AI_PROVIDER')]; if (!key || !model || !ask) return reply(503, { error: 'off' }, o);
  const raw = await small(req, MAX + 2000); if (raw === null) return reply(413, { error: 'big' }, o);
  let notes = '', level = ''; try { const j = JSON.parse(raw); notes = typeof j.notes === 'string' ? j.notes.trim() : ''; level = LEVELS.includes(j.level) ? j.level : ''; } catch { return reply(400, { error: 'shape' }, o); }
  if (notes.length < 40) return reply(400, { error: 'short' }, o); if (notes.length > MAX) return reply(413, { error: 'big' }, o);
  const now = Date.now(), day = new Date(now).toISOString().slice(0, 10), who = (req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0] ?? '?').trim(); if (day !== today) { today = day; used = 0; seen.clear(); }
  const mine = (seen.get(who) ?? []).filter((t) => now - t < HOUR); if (mine.length >= many('AI_PER_HOUR', 5)) return reply(429, { error: 'slow' }, o); if (used >= many('AI_PER_DAY', 100)) return reply(429, { error: 'day' }, o);
  mine.push(now); seen.set(who, mine); used++;
  let text = ''; try { text = await ask(key, model, request(notes, level), AbortSignal.timeout(280000)); } catch { return reply(502, { error: 'provider' }, o); } // never pass on or log what the provider said: it could hold the key or the notes
  const r = readDeck(text, notes); return r.deck ? reply(200, { deck: r.deck, dropped: r.dropped.length }, o) : reply(502, { error: 'deck' }, o);
}
