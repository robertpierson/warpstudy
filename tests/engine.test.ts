import { describe, expect, it } from 'vitest';
import { type Ev, type Player, type Race, canClue, fold, glide, inLap, newPlayer, oneTry, scale, shown, step, wormOffered, distAt } from '../src/engine.ts';
import { go, limit, newClock, ready, start, stop, tick, ticking, topUp, typical } from '../src/clock.ts';
import { deal, rng, shuffle } from '../src/rng.ts';
const race = (n = 10, choices = 0, worm = false): Race => ({ slots: Array.from({ length: n }, (_, i) => ({ choices, worm: worm && i === 6 })) });
const run = (r: Race, list: (Partial<Ev> & { t: Ev['t'] })[], p = newPlayer()) => list.reduce((s, e, i) => step(r, s, { p: 'a', q: s.q, s: i, ...e }), p);
describe('engine', () => {
  const r = race();
  it('levels, clues, wrong guesses and the worked answer', () => {
    expect(run(r, [{ t: 'right' }]).dist).toBe(100);
    expect(run(r, [{ t: 'clue' }, { t: 'right' }]).dist).toBe(80);
    expect(run(r, [{ t: 'clue' }, { t: 'wrong' }, { t: 'right' }]).dist).toBe(60);
    expect(run(r, [{ t: 'clue' }, { t: 'clue' }, { t: 'clue' }, { t: 'right' }]).dist).toBe(40);
    const out = [{ t: 'clue' }, { t: 'clue' }, { t: 'clue' }, { t: 'wrong' }] as const, p = run(r, [...out]);
    expect([p.dist, p.q, p.ex]).toEqual([0, 0, true]);
    expect(canClue(r, p)).toBe(false);
    expect(run(r, [...out, { t: 'right' }])).toMatchObject({ dist: 30, q: 1, ex: false });
    expect(run(r, [...out, { t: 'wrong' }])).toMatchObject({ dist: 20, q: 1, ex: false });
    expect(run(r, [...out, { t: 'timeout' }]).log[0]).toMatchObject({ score: 20, right: false, ex: true });
    const c = race(10, 4);
    const w = run(c, [{ t: 'wrong', v: 2 }]);
    expect([w.level, w.clues, w.crossed]).toEqual([2, 1, [2]]);
    expect(run(c, [{ t: 'wrong', v: 2 }, { t: 'wrong', v: 2 }]).crossed).toEqual([2]);
    const all = run(c, [{ t: 'wrong', v: 0 }, { t: 'wrong', v: 1 }, { t: 'wrong', v: 2 }]);
    expect([all.ex, all.crossed, step(c, all, { p: 'a', q: 0, s: 9, t: 'wrong', v: 0 }).dist]).toEqual([true, [], 20]);
    expect(run(r, [{ t: 'timeout' }, { t: 'right' }]).dist).toBe(80);
  });
  it('call it', () => {
    expect(run(r, [{ t: 'call' }, { t: 'right' }]).dist).toBe(120);
    expect(run(r, [{ t: 'call' }, { t: 'wrong' }]).level).toBe(2);
    expect(run(r, [{ t: 'call' }, { t: 'timeout' }, { t: 'right' }]).dist).toBe(80);
    expect(run(r, [{ t: 'clue' }, { t: 'call' }]).calls).toBe(3);
    expect(run(r, Array.from({ length: 4 }, () => [{ t: 'call' as const }, { t: 'right' as const }]).flat()).dist).toBe(460);
  });
  it('shield, scout, two clean answers, every second fix', () => {
    const two = run(r, [{ t: 'right' }, { t: 'right' }]);
    expect(two.offer).toBe(true);
    const sh = step(r, two, { p: 'a', q: 2, s: 9, t: 'pick', pick: 'shield' });
    const hit = step(r, sh, { p: 'a', q: 2, s: 10, t: 'wrong' });
    expect([sh.shield, hit.shield, hit.level, hit.clues]).toEqual([true, false, 0, 1]);
    const sc = step(r, two, { p: 'a', q: 2, s: 9, t: 'pick', pick: 'scout' });
    const used = step(r, sc, { p: 'a', q: 2, s: 10, t: 'scout' });
    expect([used.level, used.clues, used.scout]).toEqual([0, 1, false]);
    expect(run(r, [{ t: 'wrong' }, { t: 'right' }, { t: 'wrong' }, { t: 'right' }]).scout).toBe(true);
  });
  it('wormhole on question 7', () => {
    const w = race(10, 0, true), six = run(w, Array.from({ length: 6 }, () => ({ t: 'right' as const })));
    expect(wormOffered(w, six)).toBe(true);
    expect(step(w, six, { p: 'a', q: 6, s: 7, t: 'right' }).q).toBe(6);
    const inn = step(w, six, { p: 'a', q: 6, s: 7, t: 'worm', v: 1 });
    expect(step(w, inn, { p: 'a', q: 6, s: 8, t: 'right' }).dist).toBe(780);
    expect(step(w, inn, { p: 'a', q: 6, s: 8, t: 'wrong' }).dist).toBe(630);
    const late = step(w, inn, { p: 'a', q: 6, s: 8, t: 'timeout' });
    expect([late.q, step(w, late, { p: 'a', q: 6, s: 9, t: 'timeout' }).dist]).toEqual([6, 630]);
    expect(step(w, step(w, six, { p: 'a', q: 6, s: 7, t: 'worm', v: 0 }), { p: 'a', q: 6, s: 8, t: 'right' }).dist).toBe(700);
  });
  it('the fix-it lap: each missed idea once, biggest loss first, 3 at most, part of the loss back, and never all of it', () => {
    const c: Race = { slots: [0, 0, 1, 2, 3, 4].map((card, i) => ({ choices: 0, worm: false, card, ...(i === 5 ? {} : { fix: 0 }) })) }, once = [{ t: 'wrong' }, { t: 'right' }] as { t: Ev['t'] }[], lost = [...Array(4).fill({ t: 'wrong' }), { t: 'wrong' }] as { t: Ev['t'] }[];
    const all = run(c, [...once, ...lost, ...once, ...once, ...once, ...once]); // two misses on idea 0, one each on 1, 2, 3, and idea 4 has no other question
    expect([inLap(c, all), all.lap, all.dist]).toEqual([true, [1, 2, 3], 80 * 5 + 20]); expect(canClue(c, all)).toBe(false);
    let p = step(c, all, { p: 'a', q: 6, s: 50, t: 'right' }); expect([p.dist - all.dist, p.log[1].back, p.log[1].lap, p.log[1].score]).toEqual([40, 40, true, 20]);
    p = step(c, p, { p: 'a', q: 7, s: 51, t: 'wrong' }); expect([p.dist - all.dist, p.log[2].lap, p.done]).toEqual([40, false, false]);
    p = step(c, step(c, p, { p: 'a', q: 8, s: 52, t: 'timeout' }), { p: 'a', q: 8, s: 53, t: 'right' }); expect([p.dist - all.dist, p.done]).toEqual([50, true]);
    for (const l of p.log) expect(l.score + (l.back ?? 0)).toBeLessThan(l.wrong ? 100 : 101);
    expect(run(c, [{ t: 'clue' }, ...Array(6).fill({ t: 'right' })])).toMatchObject({ done: true, lap: [] });
  });
  it('a missed "Call it" opens the lap: same questions, same distance, only the order', () => {
    const c: Race = { slots: [0, 1, 2, 3, 4].map((card) => ({ choices: 0, worm: false, card, fix: 0 })) }, miss = [{ t: 'wrong' }, { t: 'right' }] as { t: Ev['t'] }[], bad = Array(5).fill({ t: 'wrong' }) as { t: Ev['t'] }[], good = [{ t: 'right' }] as { t: Ev['t'] }[];
    const plain = run(c, [...bad, ...bad, ...miss, ...good, ...good]), said = run(c, [...bad, ...bad, { t: 'call' }, ...miss, ...good, ...good]); expect([plain.lap, said.lap]).toEqual([[0, 1, 2], [2, 0, 1]]); expect(said.log[2].sure).toBe(true);
    const four = run(c, [...bad, ...bad, ...bad, { t: 'call' }, ...miss, ...good]); expect(four.lap).toEqual([0, 1, 2]); // being sure never changes which ideas come back
    expect(run(c, [{ t: 'call' }, { t: 'right' }]).log[0].sure).toBeUndefined(); expect(run(c, [{ t: 'call' }, { t: 'clue' }, { t: 'right' }]).log[0].sure).toBeUndefined();
  });
  it('a flag lifts to 60 once, and takes the question out of the lap', () => {
    const f = run(r, [{ t: 'clue' }, { t: 'clue' }, { t: 'clue' }, { t: 'right' }, { t: 'flag' }, { t: 'flag' }]); expect(f.dist).toBe(60);
    const c: Race = { slots: [{ choices: 0, worm: false, card: 0, fix: 0 }] }, p = run(c, [{ t: 'wrong' }, { t: 'right' }]); expect(inLap(c, p)).toBe(true); expect(step(c, p, { p: 'a', q: 1, s: 9, t: 'flag', v: 0 })).toMatchObject({ done: true, lap: [], dist: 80 });
    expect(step(c, step(c, p, { p: 'a', q: 1, s: 8, t: 'right' }), { p: 'a', q: 1, s: 9, t: 'flag', v: 0 }).dist).toBe(90);
  });
  it('tailwind uses the leader distance in the event', () => {
    expect(run(r, [{ t: 'right', lead: 80 }]).dist).toBe(150);
    expect(run(r, [{ t: 'right', lead: 79 }]).dist).toBe(100);
    expect(run(r, [{ t: 'clue' }, { t: 'clue' }, { t: 'clue' }, { t: 'right', lead: 600 }]).dist).toBe(40);
  });
  it('short races reach as far, away ships glide at 60 at most', () => {
    expect(shown(race(4), 400)).toBe(1000); expect(scale(race(5))).toBe(2); expect(scale(race(10))).toBe(1);
    expect(glide(run(r, [{ t: 'right' }]), 3)).toBe(220);
  });
  it('20,000 random matches hold up', () => {
    const rnd = rng('matches'), types: Ev['t'][] = ['right', 'right', 'wrong', 'clue', 'timeout', 'call', 'scout', 'flag', 'worm', 'pick'];
    let bad = 0;
    for (let m = 0; m < 20000; m++) {
      const n = 4 + Math.floor(rnd() * 7), rc: Race = { slots: Array.from({ length: n }, (_, i) => ({ choices: rnd() < 0.4 ? 3 + Math.floor(rnd() * 2) : 0, worm: n === 10 && i === 6 })) };
      const evs: Ev[] = []; let p: Player = newPlayer(), last = 0;
      for (let s = 0; !p.done && s < 400; s++) {
        const slot = rc.slots[p.q];
        const e: Ev = { p: 'a', q: p.q, s, t: wormOffered(rc, p) ? 'worm' : types[Math.floor(rnd() * types.length)], v: Math.floor(rnd() * 4) % (slot?.choices || 4), lead: Math.floor(rnd() * 900), pick: rnd() < 0.5 ? 'shield' : 'scout' };
        if (e.t === 'worm') e.v = rnd() < 0.5 ? 1 : 0; if (e.t === 'flag') delete e.v;
        evs.push(e); p = step(rc, p, e);
        if (p.dist < last) bad++; last = p.dist;
        if (p.level > 4 || p.clues > 3) bad++;
      }
      if (!p.done || p.log.some((l) => l.score < 20) || p.log.length !== n || distAt(p, n) !== p.dist) bad++;
      if (m % 4 === 0) {
        const mixed = shuffle([...evs, ...evs.filter(() => rnd() < 0.3)], rnd);
        if (JSON.stringify(fold(rc, mixed).a) !== JSON.stringify(p)) bad++;
      }
    }
    expect(bad).toBe(0);
  });
});
describe('clock', () => {
  const q = { ask: 'A $50 game is 10% off, then another 10% off the new price. What do you pay?', kind: 'number' as const, level: 'medium' as const, steps: ['a', 'b'] };
  it('matches the three worked examples', () => {
    expect(limit({ ask: 'Which phase lines the chromosomes up in the middle of the cell?', choices: ['Prophase', 'Metaphase', 'Anaphase'], kind: 'choice', level: 'easy', steps: ['a'] }, 'middle')).toBe(35);
    expect(limit(q, 'middle')).toBe(75);
    expect(limit({ ask: 'Find the derivative of [[x^2*sin(x)]].', kind: 'expression', level: 'medium', steps: ['a', 'b'] }, 'college', true)).toBe(270);
  });
  it('keeps the AI number inside its limits and rounds up to 5', () => {
    const t = typical(q, 'middle');
    expect(limit({ ...q, seconds: 1 }, 'middle')).toBe(Math.ceil(t * 1.75 / 5) * 5);
    expect(limit({ ...q, seconds: 9999 }, 'middle')).toBe(Math.ceil(t * 5 / 5) * 5);
    expect(limit({ ...q, seconds: 62 }, 'middle')).toBe(65);
    expect(limit({ ...q, seconds: NaN }, 'middle')).toBe(75);
    expect(limit({ ...q, seconds: 9e9, steps: Array(9).fill('s') }, 'early', true)).toBe(480);
  });
  it('settings, pauses, one warning and top ups', () => {
    expect([newClock(35, 'normal').total, newClock(35, '1.5').total, newClock(35, '2').total]).toEqual([35, 55, 70]);
    let c = start(newClock(50, 'normal')), warns = 0;
    for (let i = 0; i < 45; i++) { const r = tick(c, 1000); c = r.clock; if (r.event === 'warn') warns++; }
    expect([c.left, warns]).toEqual([5, 1]);
    expect(topUp(c).left).toBe(25); expect(topUp({ ...c, left: 40 }).left).toBe(40);
    for (const why of ['feedback', 'pause', 'hidden', 'read', 'card']) { const s = stop(c, why); expect(tick(s, 9000).clock.left).toBe(5); expect(ticking(go(s, why))).toBe(true); }
    expect(ticking(go(stop(stop(c, 'pause'), 'hidden'), 'pause'))).toBe(false);
    expect(tick(c, 6000).event).toBe('timeout');
    const off = start(newClock(50, 'off')); expect(tick(off, 1e9).event).toBeUndefined();
    const w = start(newClock(50, 'normal', true)); expect(ticking(w)).toBe(false); expect(ticking(ready(w))).toBe(true);
  });
  it('a player who never answers still reaches the end', () => {
    for (const choices of [0, 3, 4]) {
      const rc = race(10, choices, true); let p = newPlayer(), n = 0;
      while (!p.done && n++ < 200) p = step(rc, p, { p: 'a', q: p.q, s: n, t: wormOffered(rc, p) ? 'worm' : 'timeout', v: n % 2 });
      expect(p.done).toBe(true); expect(p.dist).toBe(210);
      expect(canClue(rc, p) || oneTry(rc, p)).toBe(false);
    }
  });
});

describe('where the right answer sits', () => {
  it('moves around evenly and never stays in one place three times running', () => {
    const r = rng('places'), past: number[] = [], n = 6000; for (let i = 0; i < n; i++) { const p = deal(3, i % 3, r, past); expect([...p].sort()).toEqual([0, 1, 2]); expect(p[past[i]]).toBe(i % 3); }
    for (const k of [0, 1, 2]) expect(Math.abs(past.filter((x) => x === k).length / n - 1 / 3)).toBeLessThan(0.03); expect(past.some((x, i) => i > 1 && x === past[i - 1] && x === past[i - 2])).toBe(false);
  });
  it('leaves a typed question alone', () => { const past: number[] = []; expect(deal(0, -1, rng(1), past)).toEqual([]); expect(past).toEqual([]); });
});
