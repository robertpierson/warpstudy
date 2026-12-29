import { beforeEach, expect, test } from 'vitest';
import { S, clean, fresh, today } from '../src/save.ts';
import { GIFTS, ONLY, PIECES, RARITIES, SEASON, backIn, buy, inCrates, minutesLeft, todays, canWear, claimNext, giftWaiting, openCrate, openGift, owns, pieceOf, price, roll, unlockVisit, visit, wear } from '../src/shop.ts';
import { MONEY, XP } from '../src/tuning.ts';
import { gainXp, mission, missionsToday, pilotLevel, seasonLevel, swapMission } from '../src/learn.ts';
import { rng } from '../src/rng.ts';
import { drawBadge } from '../src/render/badge.ts';
beforeEach(() => { Object.assign(S, fresh()); visit.all = false; });
test('crate odds match the ones on the page over 100,000 openings', () => {
  const n = 100000, got: Record<string, number> = {}, r = rng('crates'); for (let i = 0; i < n; i++) { const k = roll(r).item.rarity; got[k] = (got[k] ?? 0) + 1; }
  for (const [k, p] of Object.entries(MONEY.odds)) expect(Math.abs(got[k] / n - p), `${k} ${got[k] / n}`).toBeLessThan(4 * Math.sqrt((p * (1 - p)) / n));
  expect(Object.values(MONEY.odds).reduce((a, b) => a + b)).toBeCloseTo(1);
});
test('crates cost 200, give 80 back for a repeat, and can hold everything except the starters', () => {
  S.coins = 199; expect(openCrate()).toBeNull(); expect(S.coins).toBe(199);
  S.coins = 400; const same = () => rng('one'); expect(openCrate(same())!.repeat).toBe(false); expect(S.coins).toBe(200); expect(openCrate(same())).toMatchObject({ repeat: true, coins: 80 }); expect(S.coins).toBe(80);
  const seen = new Set<string>(), r = rng('all'); for (let i = 0; i < 60000; i++) seen.add(roll(r).key); expect(seen.size).toBe(PIECES.length - 7 - Object.keys(ONLY).length); expect(inCrates).toBe(seen.size); for (const k in ONLY) expect(seen.has(k), k).toBe(false);
});
test('buying takes the price once, and trying things on as a judge changes nothing you own', () => {
  const p = todays().find((x) => x.item.rarity === 'rare')!, away = PIECES.find((x) => backIn(x) > 0)!; S.coins = 9999; expect(buy(away)).toBe('away'); expect(buy(pieceOf('ship:rex')!)).toBe('away'); S.coins = 0; expect(buy(p)).toBe('short'); expect(wear(p)).toBe(false); S.coins = 300; expect(buy(p)).toBe('ok'); expect(S.coins).toBe(300 - price(p)); expect(buy(p)).toBe('own'); expect(wear(p)).toBe(true); expect(S.eq[p.kind]).toBe(p.item.id); S.eq = fresh().eq;
  const owned = [...S.owned], coins = S.coins; unlockVisit(true); expect(canWear('ship:dragon')).toBe(true); wear(pieceOf('ship:dragon')!); expect(S.eq.ship).toBe('dragon'); expect(clean(JSON.parse(JSON.stringify(S))).eq.ship).toBe('swift'); unlockVisit(false); expect(S.eq.ship).toBe('swift'); expect(S.owned).toEqual(owned); expect(S.coins).toBe(coins);
});
test('season: 40 real rewards, big ones at 10, 20, 30, 40, each collected once and never taken back', () => {
  expect(SEASON.gifts.length).toBe(XP.seasonLevels); expect(GIFTS.length).toBe(28); const keys = [...SEASON.gifts, ...GIFTS].flatMap((g) => g.key ?? []); expect(new Set(keys).size).toBe(keys.length); for (const k of keys) expect(pieceOf(k), k).toBeTruthy();
  for (const i of [10, 20, 30, 40]) expect(['epic', 'legendary', 'cosmic']).toContain(pieceOf(SEASON.gifts[i - 1].key!)!.item.rarity);
  expect(claimNext()).toBeNull(); S.xp = 250 * 40 + 9999; expect(seasonLevel()).toBe(40); for (let i = 1; i <= 40; i++) expect(claimNext()!.level).toBe(i); expect(claimNext()).toBeNull(); for (const g of SEASON.gifts) if (g.key) expect(owns(g.key)).toBe(true);
});
test('XP never falls, whatever is added', () => { const r = rng('xp'); let was = S.xp; for (let i = 0; i < 500; i++) { gainXp((r() - 0.5) * 400); expect(S.xp).toBeGreaterThanOrEqual(was); expect(pilotLevel()).toBeGreaterThanOrEqual(Math.floor(was / 300) + 1); was = S.xp; } });
test('daily gift counts days you came: a missed month loses nothing and the clock can jump anywhere', () => {
  expect(openGift('2026-12-28')).toBeTruthy(); expect(openGift('2026-12-28')).toBeNull(); expect(openGift('2027-02-14')).toBeTruthy(); expect(S.gifts).toBe(2);
  for (const day of ['1970-01-01', '9999-12-31', '2026-12-28', 'NaN-NaN-NaN', today(new Date(NaN))]) { const n = S.gifts, coins = S.coins, owned = S.owned.length; openGift(day); missionsToday(day); expect(S.gifts).toBeLessThanOrEqual(n + 1); expect(S.coins).toBeGreaterThanOrEqual(coins); expect(S.owned.length).toBeGreaterThanOrEqual(owned); expect(clean(JSON.parse(JSON.stringify(S))).gifts).toBe(S.gifts); }
  S.giftDay = ''; for (let i = 0; i < 70; i++) expect(openGift('day' + i)).toBeTruthy(); expect(giftWaiting('day69')).toBe(false);
});
test('three missions, one swap a day, paid once', () => {
  const m = missionsToday('2026-12-28'); expect(new Set(m.list).size).toBe(3); expect(missionsToday('2026-12-29').list.length).toBe(3);
  missionsToday(); S.missions.list = ['race1', 'fix3', 'lesson1']; mission('race'); mission('race'); expect(S.coins).toBe(30); expect(S.missions.done).toEqual(['race1']); swapMission('fix3'); expect(S.missions.list).not.toContain('fix3'); const l = [...S.missions.list]; swapMission('lesson1'); expect(S.missions.list).toEqual(l); expect(new Set(l).size).toBe(3);
});
test('the first 56 pilot levels each have their own badge', () => { const seen = new Set<string>(); for (let i = 1; i <= 56; i++) seen.add(drawBadge(i).d.join()); expect(seen.size).toBe(56); });
test('the shop: 13 things a day, rarest first, the same for everyone, and everything comes back', () => {
  const seen = new Set<string>(); let was = '';
  for (let d = 0; d < 60; d++) { const day = today(new Date(2026, 11, 28 + d)), l = todays(day); expect(l.length).toBe(13); expect(new Set(l).size).toBe(13); const r = l.map((p) => RARITIES.indexOf(p.item.rarity)); expect(r).toEqual([...r].sort((a, b) => b - a)); expect(new Set(r).size).toBe(6); const k = l.map((p) => p.key).join(); expect(k).not.toBe(was); was = k; expect(todays(day)).toEqual(l); for (const p of l) { seen.add(p.key); expect(backIn(p, day)).toBe(0); } }
  expect(seen.size).toBe(inCrates); for (const p of PIECES) { const n = backIn(p, '2026-12-28'); if (seen.has(p.key)) expect(n).toBeGreaterThanOrEqual(0); else expect(n).toBe(-1); }
  expect(todays('what').length).toBe(13); expect(minutesLeft(new Date(2026, 11, 28, 23, 59, 30))).toBe(1); expect(minutesLeft(new Date(2026, 11, 28, 0, 0))).toBe(1440);
});
test('season and gift exclusives are on the list that hands them out, once', () => { for (const [k, from] of Object.entries(ONLY)) { expect(pieceOf(k), k).toBeTruthy(); expect((from === 'gift' ? GIFTS : SEASON.gifts).filter((g) => g.key === k).length, k).toBe(1); } });
