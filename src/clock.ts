import { CLOCK, type Learner } from './tuning.ts';
import type { Question } from './types.ts';

const words = (s: string) => (s.replace(/\[\[|\]\]/g, '').match(/\S+/g) ?? []).length;
const up5 = (n: number) => Math.ceil((n - 1e-9) / CLOCK.round) * CLOCK.round;
type Timed = Pick<Question, 'ask' | 'choices' | 'kind' | 'level' | 'steps'> & { seconds?: number };

export function typical(q: Timed, learner: Learner, big = false): number {
  const read = (words(q.ask) + (q.choices ?? []).reduce((a, c) => a + words(c), 0)) / CLOCK.wpm[learner] * 60;
  return CLOCK.base + read + CLOCK.answer[q.kind] + Math.max(1, q.steps.length) * (big ? CLOCK.bigStep : CLOCK.step[q.level]);
}
export function limit(q: Timed, learner: Learner, big = false): number {
  const t = typical(q, learner, big), s = q.seconds;
  const want = typeof s === 'number' && Number.isFinite(s) && s > 0 ? Math.min(t * CLOCK.max, Math.max(t * CLOCK.min, s)) : t * CLOCK.fallback;
  return Math.min(CLOCK.cap, up5(want));
}

export type ClockSetting = 'normal' | '1.5' | '2' | 'off';
export type Clock = { total: number; left: number; running: boolean; ready: boolean; warned: boolean; off: boolean; stops: string[] };
/** The clock never reads real time: the caller says how much has passed. */
export function newClock(seconds: number, setting: ClockSetting, waitForReady = false): Clock {
  const total = Math.min(CLOCK.cap * 2, up5(seconds * (setting === '1.5' ? 1.5 : setting === '2' ? 2 : 1)));
  return { total, left: total, running: false, ready: !waitForReady, warned: false, off: setting === 'off', stops: [] };
}
export const start = (c: Clock): Clock => ({ ...c, running: true });
export const ready = (c: Clock): Clock => ({ ...c, ready: true });
export const stop = (c: Clock, why: string): Clock => (c.stops.includes(why) ? c : { ...c, stops: [...c.stops, why] });
export const go = (c: Clock, why: string): Clock => ({ ...c, stops: c.stops.filter((s) => s !== why) });
export const ticking = (c: Clock) => c.running && c.ready && !c.off && !c.stops.length && c.left > 0;
export function tick(c: Clock, ms: number): { clock: Clock; event?: 'warn' | 'timeout' } {
  if (!ticking(c) || ms <= 0) return { clock: c };
  const left = Math.max(0, c.left - ms / 1000);
  if (left === 0) return { clock: { ...c, left }, event: 'timeout' };
  if (!c.warned && left <= c.total * CLOCK.warnAt) return { clock: { ...c, left, warned: true }, event: 'warn' };
  return { clock: { ...c, left } };
}
/** Any help tops the clock up to at least half. */
export const topUp = (c: Clock): Clock => ({ ...c, left: Math.max(c.left, c.total * CLOCK.topUp), warned: false });
