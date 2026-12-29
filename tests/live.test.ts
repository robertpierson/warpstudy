import { expect, it, vi } from 'vitest';
import { newSecret, pack, unb64, unpack } from '../src/link.ts';
import { distAt, liveRunners, readSlot, roomName, track, type Pilot } from '../src/live.ts';
import { RaceCtl } from '../src/racectl.ts';
import { TOPICS } from '../src/topics/index.ts';
import { mendEq } from '../src/items.ts';
const eq = mendEq({}), pilot = (o: Partial<Pilot>): Pilot => ({ name: 'Maya', eq, d: [], done: false, away: false, ...o });
/** A pretend room: what one device sets, the test hands on by hand. */
function fake() { let slot: Function = () => {}, race: Function = () => {}, left: Function = () => {}, cheer: Function = () => {}; const sent: unknown[] = []; const room = { makeUserState: (n: string) => ({ set: (v: unknown) => sent.push(v), onChange: (f: Function) => { if (n === 'race') race = f; else slot = f; } }), makeAction: () => ({ send: (v: unknown) => sent.push(v), onMessage: (f: Function) => { cheer = f; } }), onUserLeave: (f: Function) => { left = f; }, leave: async () => {} }; return { live: track(room as never), sent, says: (id: string, v: unknown) => slot(v, { userId: id, self: false }), offers: (id: string, v: unknown) => race(v, { userId: id, self: false }), leaves: (id: string) => left({ userId: id }), cheers: (id: string, i: unknown) => cheer(i, { userId: id }) }; }
it('someone who leaves glides at their own average, 60 at most, and comes back', () => {
  expect(distAt(pilot({ d: [100, 200] }), 2)).toBe(200); expect(distAt(pilot({ d: [100, 200] }), 5)).toBe(200); expect(distAt(pilot({ d: [100, 200], away: true }), 5)).toBe(380); expect(distAt(pilot({ d: [30, 60], away: true }), 4)).toBe(120); expect(distAt(pilot({ away: true }), 4)).toBe(0); expect(distAt(pilot({ d: [100, 200], away: true, done: true }), 5)).toBe(200);
  const r = fake(); r.says('a', { name: 'Maya', eq, d: [100], done: false }); r.leaves('a'); expect([...r.live.pilots.values()][0].away).toBe(true); r.says('b', { name: 'Maya', eq, d: [100, 180], done: false }); expect(r.live.pilots.size).toBe(1); expect([...r.live.pilots.values()][0]).toMatchObject({ away: false, d: [100, 180] });
});
it('refuses anything odd from another device', () => {
  for (const bad of [null, 5, 'x', {}, { d: 'no' }, { d: [NaN] }, { d: [-1] }, { d: [1e9] }, { d: ['5'] }, { d: Array(50).fill(1) }]) expect(readSlot(bad), JSON.stringify(bad)).toBeNull();
  const s = readSlot({ name: '<img src=x onerror=alert(1)> very long', eq: { ship: 'nope', trail: 7 }, d: [80.4, 160], done: 'yes' })!; expect(s.name).not.toMatch(/[<>()=]/); expect(s.name.length).toBeLessThanOrEqual(16); expect(s.eq).toEqual(eq); expect(s.d).toEqual([80, 160]); expect(s.done).toBe(false);
  const r = fake(); for (let i = 0; i < 20; i++) r.says('p' + i, { name: 'P' + i, eq, d: [] }); expect(r.live.pilots.size).toBe(6);
});
it('cheers are only the four, and not a flood', () => {
  vi.useFakeTimers(); const r = fake(), got: string[] = []; r.live.onCheer = (n, i) => got.push(n + i); r.cheers('a', 0); r.says('a', { name: 'Maya', eq, d: [] }); r.cheers('a', 1); r.cheers('a', 2); r.cheers('a', 9); r.cheers('a', 'hi'); vi.advanceTimersByTime(2000); r.cheers('a', 3); expect(got).toEqual(['Maya1', 'Maya3']); vi.useRealTimers();
});
it('live ships show where they are now, and Tailwind compares at the same question', () => {
  const d = TOPICS[0].deck, ctl = new RaceCtl({ topic: 'percent', deck: d, diff: 'medium', learner: 'middle', quick: false, clock: 'off', seed: 1, order: d.questions.filter((q) => !q.twinOf).slice(0, 10), friends: true }), r = fake(); r.says('a', { name: 'Maya', eq, d: [100, 200, 300] }); ctl.runners = liveRunners(r.live, 10);
  expect(ctl.shownAt(ctl.runners[0])).toBe(300); expect(ctl.lead()).toBe(0); ctl.clue(); ctl.answer(ctl.q.answer); ctl.next(); expect(ctl.lead()).toBe(100);
});
it('a live race has its own 128-bit secret, the link carries it, and the relays never see it', async () => {
  const s = newSecret(); expect(unb64(s).length).toBe(16); expect(newSecret()).not.toBe(s); const name = await roomName(s); expect(name).toMatch(/^[0-9a-f]{64}$/); expect(name).not.toContain(s);
  const deck = TOPICS[0].deck, race = { room: 'abcdef', topic: 'percent', title: 'x', diff: 'medium' as const, learner: 'middle' as const, clock: 'normal' as const, quick: true, seed: 1, order: deck.questions.slice(0, 5).map((q) => q.id), runs: [] }, ready = () => deck;
  const a = await unpack(await pack({ ...race, live: s }, ready), ready), b = await unpack(await pack(race, ready), ready), c = await unpack(await pack({ ...race, live: 'short' }, ready), ready); expect(a.ok && a.race.live).toBe(s); expect(b.ok && b.race.live).toBeUndefined(); expect(c.ok && c.race.live).toBeUndefined();
});
it('a party passes on the race someone picked, and ships only show in the race they are flying', () => {
  const r = fake(), got: string[] = []; r.live.onOffer = (id, t) => got.push(id + t); r.live.offer('R1mine'); expect(r.sent).toContain('R1mine'); r.offers('a', 'R1abc'); r.offers('a', { evil: 1 }); r.offers('a', 'hello'); r.offers('a', 'R1' + 'x'.repeat(200000)); r.offers('a', null); expect(got).toEqual(['aR1abc']);
  r.says('a', { name: 'Maya', eq, d: [100], at: 'one' }); r.says('b', { name: 'Leo', eq, d: [] }); expect(liveRunners(r.live, 5, 'two').map((x) => x.name)).toEqual(['Leo']); expect(liveRunners(r.live, 5, 'one').length).toBe(2);
});
it('a party code can be typed any way, and nothing else counts as one', async () => {
  const { newParty, partyCode, partyLink, partyWords } = await import('../src/link.ts'); const room = newParty(), words = partyWords(room); expect(room).toMatch(/^[\w-]{22}$/); expect(words).toMatch(/^(\w{4}-){2}\w{4}$/);
  for (const t of [words, words.toLowerCase(), words.replace(/-/g, ' '), partyLink(room, 'https://x.y/play.html')]) expect(partyCode(t)).toBe(room); for (const t of ['', 'hello', 'O0I1-O0I1-O0I1', '<img src=x>', words + 'A']) expect(partyCode(t)).toBe(null);
});
it('a blocked name stays blocked when you meet it again', async () => {
  const { S, blocked, meet } = await import('../src/save.ts'); S.pals = [{ name: 'Rude', eq: S.eq, when: 1, no: true }]; meet('Rude', S.eq); meet('Nice', S.eq); expect(blocked('Rude')).toBe(true); expect(blocked('Nice')).toBe(false); expect(S.pals).toHaveLength(2);
});
