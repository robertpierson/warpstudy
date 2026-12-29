import { mendEq } from './items.ts';
import { GRADES, LANGS, type Difficulty, type Learner } from './tuning.ts';
import type { ClockSetting } from './clock.ts';
import type { Deck } from './types.ts';
/** Someone you flew with, kept on this device only. `no` means blocked. */
export type Pal = { name: string; eq: Equip; when: number; no?: true };
export type Equip = { ship: string; skin: string; trail: string; beam: string; launch: string; victory: string; banner: string };
export type Run = { name: string; eq: Equip; d: number[]; own?: boolean; first?: number; fixed?: number }; // d: plain distance after each question, then the final one
export type Idea = { seen: number; first: number; clues: number; slow: number; last: number };
/** One idea in the sky. last: when it was last practiced. step: which wait comes next. days: right on this many later days since a miss. back: how often it was asked on a later day. */
export type Star = { last: number; step: number; days: number; back: number; lit: boolean; bright: boolean; missed: boolean; sure: boolean; used: string[] };
export type Book = { stars: Record<string, Star>; recall: { right: number; tries: number } };
export type Review = { topic: string; q: string; step: number; due: number };
export type PastRace = { id: string; topic: string; title: string; when: number; n: number; diff: Difficulty; learner: Learner; clock: ClockSetting; quick: boolean; seed: number; order: string[]; worm?: string; runs: Run[]; mine: number; deck?: Deck; looked?: number; from?: string; live?: string };
export type Resume = { said?: { before?: string }; topic: string; diff: Difficulty; learner: Learner; quick: boolean; clock: ClockSetting; seed: number; order: string[]; worm?: string; events: unknown[]; when: number; before?: boolean; others?: Run[]; friends?: boolean; guess?: number; deck?: Deck; room?: string; from?: string; host?: { clock: ClockSetting; diff: Difficulty; learner: Learner; order: string[]; worm?: string; seed: number } };
export type Save = {
  v: 1; ask: boolean | null; coins: number; xp: number; owned: string[]; eq: Equip; name: string; races: number;
  set: { music: number; fx: number; mute: boolean; clock: ClockSetting; ready: boolean; motion: 'auto' | 'less' | 'full'; fewer: boolean; contrast: boolean; read: boolean; spelling: boolean; learner: Learner; diff: Difficulty; lang: string; live: boolean; still: boolean; power: 'auto' | 'low' | 'high'; quick: boolean; mode: 'quick' | 'full' | 'zen' | 'fix'; text: 'normal' | 'large' | 'huge'; roomy: boolean; voice: 'slow' | 'normal' | 'fast'; reasons: boolean; auto: boolean; tunes: 'all' | 'menu' | 'race'; names: boolean; grade: string };
  best: Record<string, { dist: number; run: Run }>; past: PastRace[]; resume: Resume | null; lessons: string[]; pick: string; ideas: Record<string, Idea>; pace: Record<string, number>; retired: string[];
  review: Review[]; paid: Record<string, number>; paidDay: string; gifts: number; giftDay: string; pals: Pal[]; missions: { day: string; list: string[]; got: Record<string, number>; done: string[] };
  decks: Record<string, Deck>; ai: { url: string; model: string; kind: 'ollama' | 'openai' } | null; launches: number; seen: string[];
  stars: Record<string, Star>; recall: Book['recall']; recallDay: string;
};
export const fresh = (): Save => ({
  v: 1, ask: null, coins: 0, xp: 0, owned: ['ship:swift', 'skin:ember', 'trail:dust', 'beam:classic', 'launch:straight', 'victory:roll', 'banner:plain'],
  eq: { ship: 'swift', skin: 'ember', trail: 'dust', beam: 'classic', launch: 'straight', victory: 'roll', banner: 'plain' }, name: '', races: 0,
  set: { music: 0.5, fx: 0.7, mute: false, clock: 'normal', ready: false, motion: 'auto', fewer: false, contrast: false, read: false, spelling: false, learner: 'middle', diff: 'medium', lang: 'en', live: false, still: false, power: 'auto', quick: true, mode: 'quick', text: 'normal', roomy: false, voice: 'normal', reasons: true, auto: false, tunes: 'all', names: true, grade: '' },
  best: {}, past: [], resume: null, lessons: [], pick: '', ideas: {}, pace: {}, retired: [], review: [], paid: {}, paidDay: '', gifts: 0, giftDay: '', pals: [], missions: { day: '', list: [], got: {}, done: [] }, decks: {}, ai: null, launches: 0, seen: [], stars: {}, recall: { right: 0, tries: 0 }, recallDay: '',
});
const KEY = 'warpstudy.v1', plain = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
/** Copies only values whose shape matches, so an old, broken or edited save can never crash the game. */
export function mend<A>(base: A, got: unknown, depth = 0): A {
  if (got === undefined || depth > 8) return base;
  if (base === null) return (got ?? null) as A;
  if (Array.isArray(base)) return (Array.isArray(got) ? got.slice(0, 5000) : base) as A;
  if (plain(base)) {
    if (!plain(got)) return base;
    const keys = Object.keys(base);
    if (!keys.length) return Object.fromEntries(Object.entries(got).filter(([k]) => k !== '__proto__').slice(0, 5000)) as A;
    return Object.fromEntries(keys.map((k) => [k, mend((base as Record<string, unknown>)[k], got[k], depth + 1)])) as A;
  }
  if (typeof base === 'number') return (typeof got === 'number' && Number.isFinite(got) ? got : base) as A;
  return (typeof got === typeof base ? got : base) as A;
}
const OPTIONS: Record<string, readonly string[]> = { clock: ['normal', '1.5', '2', 'off'], motion: ['auto', 'less', 'full'], learner: ['early', 'elementary', 'middle', 'high', 'college'], diff: ['easy', 'medium', 'hard'], lang: Object.keys(LANGS), power: ['auto', 'low', 'high'], mode: ['quick', 'full', 'zen', 'fix'], text: ['normal', 'large', 'huge'], voice: ['slow', 'normal', 'fast'], tunes: ['all', 'menu', 'race'], grade: ['', ...GRADES.map((g) => g.id)] };
export function clean(x: unknown): Save {
  const base = fresh(), s = mend(base, x) as Save, set = s.set as unknown as Record<string, unknown>;
  for (const [k, list] of Object.entries(OPTIONS)) if (!list.includes(String(set[k]))) set[k] = (base.set as unknown as Record<string, unknown>)[k];
  for (const k of ['music', 'fx'] as const) s.set[k] = Math.min(1, Math.max(0, s.set[k]));
  for (const k of ['coins', 'xp', 'races', 'gifts', 'launches'] as const) s[k] = Math.max(0, Math.floor(s[k]));
  s.owned = [...new Set([...base.owned, ...s.owned.filter((o) => typeof o === 'string')])]; s.name = String(s.name).slice(0, 16);
  for (const k of Object.keys(base.eq) as (keyof Equip)[]) if (!s.owned.includes(`${k}:${s.eq[k]}`)) s.eq[k] = base.eq[k]; // the judges' switch only lasts a visit
  s.review = s.review.filter((r) => plain(r) && typeof r.topic === 'string' && typeof r.q === 'string' && Number.isFinite(r.due) && Number.isFinite(r.step));
  s.past = s.past.filter((r) => plain(r) && typeof r.id === 'string' && Array.isArray(r.runs) && Array.isArray(r.order) && r.runs.every((x) => plain(x) && Array.isArray(x.d) && plain(x.eq))).slice(0, 20);
  const whole = (n: unknown, most: number) => (typeof n === 'number' && n > 0 ? Math.min(most, Math.floor(n)) : 0);
  if (!plain(x) || !plain(x.stars)) s.stars = Object.fromEntries(Object.entries(s.ideas).filter(([k, i]) => plain(i) && Number.isFinite(i.last) && !s.decks[k.split('#')[0]]?.plain).map(([k, i]) => [k, { last: i.last } as Star])); // a save from before the sky: what you flew is there as outlines
  s.stars = Object.fromEntries(Object.entries(s.stars).filter(([, r]) => plain(r) && Number.isFinite(r.last)).map(([k, r]) => [k, { last: r.last, step: whole(r.step, 3), days: whole(r.days, 9999), back: whole(r.back, 9999), lit: r.lit === true || r.bright === true, bright: r.bright === true, missed: r.missed === true, sure: r.sure === true, used: Array.isArray(r.used) ? r.used.filter((u) => typeof u === 'string').slice(-20) : [] }]));
  s.recall.tries = whole(s.recall.tries, 1e6); s.recall.right = whole(s.recall.right, s.recall.tries);
  s.pals = (Array.isArray(s.pals) ? s.pals : []).filter((p) => p && typeof p.name === 'string' && p.name && typeof p.when === 'number').slice(0, 60).map((p) => ({ name: p.name.slice(0, 16), eq: mendEq(p.eq), when: p.when, ...(p.no ? { no: true as const } : {}) }));
  s.missions.list = s.missions.list.filter((m) => typeof m === 'string');
  if (s.ask !== true && s.ask !== false) s.ask = null;
  if (s.resume && (!plain(s.resume) || !Array.isArray(s.resume.order) || !Array.isArray(s.resume.events))) s.resume = null;
  return s;
}
export let S: Save = fresh();
let timer = 0;
export function load() { try { const raw = localStorage.getItem(KEY); if (raw && raw.length < 5e6) { const j = JSON.parse(raw); S = j?.ask === false ? { ...fresh(), ask: false } : clean(j); } } catch { S = fresh(); } return S; }
export function flush() { clearTimeout(timer); timer = 0; try { if (S.ask === true) localStorage.setItem(KEY, JSON.stringify(S)); else if (S.ask === false) localStorage.setItem(KEY, JSON.stringify({ ask: false })); } catch { /* full or blocked: the visit still works */ } }
export function keep() { if (!timer) timer = setTimeout(flush, 150) as unknown as number; }
export const exportText = () => JSON.stringify({ app: KEY, save: S });
export function importText(text: string): boolean { try { if (text.length > 5e6) return false; const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); if (j?.app !== KEY || !plain(j.save)) return false; S = { ...clean(j.save), ask: S.ask }; flush(); return true; } catch { return false; } }
export function wipe() { try { localStorage.removeItem(KEY); } catch { /* nothing stored */ } S = fresh(); }
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const lessMotion = () => S.set.motion === 'less' || (S.set.motion === 'auto' && typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
if (typeof addEventListener === 'function') { addEventListener('pagehide', flush); }
export const blocked = (name: string) => S.pals.some((p) => p.no && p.name === name);
/** Remembers someone you flew with. A blocked name stays blocked. */
export function meet(name: string, eq: Equip) { name = name.slice(0, 16); if (!name || name === S.name) return; const old = S.pals.find((p) => p.name === name); if (old && Date.now() - old.when < 6e4) return; S.pals = [{ name, eq, when: Date.now(), ...(old?.no ? { no: true as const } : {}) }, ...S.pals.filter((p) => p !== old)].slice(0, 60); keep(); }
