import { expect, test } from 'vitest';
import { ITEMS, KINDS } from '../src/items.ts';
import { MONEY } from '../src/tuning.ts';
test('the collection: every id and name is its own, every rarity has something', () => {
  const least = { ship: 16, skin: 40, trail: 24, beam: 10, launch: 12, victory: 12, banner: 20 };
  for (const k of KINDS) { const l = ITEMS[k]; expect(l.length).toBeGreaterThanOrEqual(least[k]); expect(new Set(l.map((i) => i.id)).size).toBe(l.length); expect(new Set(l.map((i) => i.name)).size).toBe(l.length); expect(l.every((i) => i.rarity in MONEY.price)).toBe(true); }
  for (const r of Object.keys(MONEY.price)) expect(KINDS.flatMap((k) => ITEMS[k]).filter((i) => i.rarity === r).length).toBeGreaterThan(4);
});
test('launches and victory moves start and end at rest and never jump', () => {
  const turn = (v = 0) => Math.abs(v - Math.round(v / (Math.PI * 2)) * Math.PI * 2);
  for (const k of ['launch', 'victory'] as const) for (const i of ITEMS[k] as unknown as { id: string; f: (f: number) => Record<string, number> }[]) {
    for (const e of [0, 1]) { const m = i.f(e); expect([i.id, e, Math.abs(m.x ?? 0) < 0.02 && Math.abs(m.y ?? 0) < 0.02 && turn(m.roll) < 0.07 && turn(m.pitch) < 0.07 && turn(m.yaw) < 0.07 && Math.abs((m.size ?? 1) - 1) < 0.02]).toEqual([i.id, e, true]); }
    let was = i.f(0); for (let f = 0.005; f <= 1; f += 0.005) { const m = i.f(f); for (const a of ['x', 'y', 'roll', 'pitch', 'yaw', 'size']) expect([i.id, a, f.toFixed(3), Math.abs((m[a] ?? 0) - (was[a] ?? 0)) < (a === 'x' || a === 'y' || a === 'size' ? 0.06 : 0.35)]).toEqual([i.id, a, f.toFixed(3), true]); was = m; }
  }
});
