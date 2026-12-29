// Live races, an extra that is off until someone turns it on. Each player owns one signed slot with their own distances, so nobody can move anyone else.
import { blocked } from './save.ts';
import type { Room } from 'trystero';
import type { Runner } from './racectl.ts';
import { mendEq } from './items.ts';
import type { Equip, Run } from './save.ts';
export const CHEERS = ['Nice flying!', 'Go, go, go!', 'So close!', 'Catch me!'];
export type Slot = { name: string; eq: Equip; d: number[]; done: boolean; at?: string };
export type Pilot = Slot & { away: boolean };
const MOST = 400; // plain distance one question could ever be worth, with room to spare
/** Whatever another device sends is checked before it touches the race. */
export function readSlot(v: unknown): Slot | null {
  const o = v as Partial<Slot> | null; if (!o || typeof o !== 'object' || !Array.isArray(o.d) || o.d.length > 11) return null; let last = 0; const d: number[] = [];
  for (const x of o.d) { if (typeof x !== 'number' || !Number.isFinite(x) || x < 0 || x > last + MOST) return null; last = Math.round(x); d.push(last); }
  const name = (typeof o.name === 'string' ? o.name : '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, 16) || 'Friend'; return { name, eq: mendEq(o.eq), d, done: o.done === true, ...(typeof o.at === 'string' ? { at: o.at.slice(0, 16) } : {}) };
}
/** Where a pilot is at question q. Someone who left glides on at their own average, 60 at most a question. */
export function distAt(p: Pilot, q: number): number {
  const n = p.d.length, last = p.d[n - 1] ?? 0; if (q <= 0) return 0; if (q <= n) return p.d[q - 1]; return p.away && !p.done && n ? Math.round(last + (q - n) * Math.min(60, last / n)) : last;
}
export type Live = { pilots: Map<string, Pilot>; send: (s: Slot) => void; cheer: (i: number) => void; onChange?: () => void; onCheer?: (name: string, i: number) => void; offer: (race: string) => void; onOffer?: (id: string, race: string) => void; leave: () => void; quiet: boolean };
/** Everything about a room that isn't the network, so it can be tested with a pretend room. */
export function track(room: Pick<Room, 'makeUserState' | 'makeAction' | 'onUserLeave' | 'leave'>): Live {
  const pilots = new Map<string, Pilot>(), slot = room.makeUserState<Slot | null>('run', null), races = room.makeUserState<string | null>('race', null), cheers = room.makeAction<number>('cheer'), last = new Map<string, number>();
  const live: Live = { pilots, quiet: true, send: (s) => { void slot.set(s as never); }, cheer: (i) => { void cheers.send(i); }, offer: (r) => { void races.set(r as never); }, leave: () => { live.onChange = live.onCheer = live.onOffer = undefined; void room.leave(); } };
  const gone = (id: string) => { const p = pilots.get(id); if (p && !p.away) { p.away = true; live.onChange?.(); } };
  slot.onChange((v: unknown, c: { userId: string; self: boolean; removed?: boolean }) => {
    if (c.self) return; if (c.removed) return gone(c.userId); const s = readSlot(v); if (!s) return; if (blocked(s.name)) { pilots.delete(c.userId); return live.onChange?.(); } if (!pilots.has(c.userId)) { if (pilots.size >= 6) { const old = [...pilots].find(([, p]) => p.away); if (!old) return; pilots.delete(old[0]); } for (const [id, p] of pilots) if (p.away && p.name === s.name) pilots.delete(id); } // the same nickname coming back takes its ship again
    live.quiet = false; pilots.set(c.userId, { ...s, away: false }); live.onChange?.();
  });
  races.onChange((v: unknown, c: { userId: string; self: boolean }) => { if (!c.self && typeof v === 'string' && v.startsWith('R1') && v.length < 200000) live.onOffer?.(c.userId, v); }); // the race itself is checked when it is unpacked
  room.onUserLeave(({ userId }) => gone(userId));
  cheers.onMessage((i: unknown, { userId }: { userId: string }) => { const p = pilots.get(userId), now = Date.now(); if (!p || typeof i !== 'number' || !CHEERS[i] || now - (last.get(userId) ?? 0) < 1500) return; last.set(userId, now); live.onCheer?.(p.name, i); });
  return live;
}
/** Ships for the race. They show where the pilot is now, and compare at the same question number for Tailwind. */
export const liveRunners = (l: Live, total: number, at?: string): Runner[] => [...l.pilots].filter(([, p]) => !at || !p.at || p.at === at).map(([id, p]) => ({ id: 'live-' + id.slice(0, 12), name: p.name, kind: p.away ? 'away' : 'live', eq: p.eq, run: { name: p.name, eq: p.eq, d: p.d.length ? p.d : [0] } as Run, dist: (q) => distAt(p, q), now: (q) => (p.away ? distAt(p, Math.min(total, Math.max(q, p.d.length))) : (p.d.at(-1) ?? 0)) }));
/** The library loads only here. Offers are locked with the secret from the link. The public relays see only a one-way hash of it as the room's name. */
export const roomName = async (secret: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('warpstudy live room ' + secret)))].map((b) => b.toString(16).padStart(2, '0')).join('');
export async function join(secret: string): Promise<Live> { const [{ joinRoom }, name] = await Promise.all([import('trystero'), roomName(secret)]); return track(joinRoom({ appId: 'warpstudy-live-1', password: secret, identity: 'none', maxUsers: 7, relayConfig: { warnOnRelayFailure: false } }, name)); }
