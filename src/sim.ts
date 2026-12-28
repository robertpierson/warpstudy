// Made-up players on the real engine. Only for tests and SIMULATION.md, never in a race.
import { type Ev, type Player, type Race, canCall, canClue, distAt, newPlayer, oneTry, step, wormOffered } from './engine.ts';
import { T } from './tuning.ts';
import type { Rng } from './rng.ts';
export type Bot = { know: number; pace: number; plan?: 'random' | 'clues' | 'nothing' | 'examples' | 'miss' };
// Chance of getting it right now, by question level, before any clue. Each clue closes 45% of the gap, and the example closes as much as two clues. In the fix-it lap the help from the first time is worth one clue.
const HARD = [1.15, 1, 0.78, 0.5];
const pRight = (b: Bot, lvl: number, clues: number) => 1 - (1 - Math.min(0.97, b.know * HARD[lvl])) * 0.55 ** clues;
export function duel(race: Race, lvls: number[], bots: [Bot, Bot], r: Rng): [Player, Player] {
  const ps: [Player, Player] = [newPlayer(), newPlayer()];
  for (let q = 0; q < race.slots.length + T.lapMost; q++) {
    const before = ps.map((p) => distAt(p, Math.min(q, p.log.length)));
    for (const i of [0, 1]) {
      const b = bots[i], lead = Math.max(...before); let s = 0;
      while (!ps[i].done && ps[i].q === q && s < 40) {
        const p = ps[i], lap = q >= race.slots.length, ch = lap ? race.slots[p.lap[q - race.slots.length]].fix! : race.slots[q].choices, e: Ev = { p: 'b', q, s: s++, t: 'right', lead };
        const lvl = p.worm ? 3 : lvls[q] ?? 1, know = pRight(b, lvl, lap ? 1 : p.clues + (p.ex ? 2 : 0));
        if (p.offer) { ps[i] = step(race, p, { ...e, t: 'pick', pick: p.shield ? 'scout' : 'shield' }); continue; }
        if (wormOffered(race, p)) { e.t = 'worm'; e.v = !b.plan && b.know * HARD[3] > 0.3 ? 1 : 0; }
        else if (b.plan === 'nothing') e.t = 'timeout';
        else if (b.plan === 'examples' && !p.ex && !oneTry(race, p)) e.t = canClue(race, p) ? 'clue' : 'timeout';
        else if (b.plan === 'miss' && !p.wrong && !oneTry(race, p)) { e.t = 'wrong'; if (ch) e.v = ch - 1; }
        else if (b.plan === 'clues' && p.clues < 3 && !oneTry(race, p)) e.t = 'clue';
        else if (b.plan === 'random') {
          if (ch) { const open = [...Array(ch).keys()].filter((k) => !p.crossed.includes(k)); const g = open[Math.floor(r() * open.length)]; if (g !== 0) { e.t = 'wrong'; e.v = g; } }
          else e.t = 'wrong';
        } else {
          if (canCall(race, p) && know > 0.88 && r() < 0.5) { ps[i] = step(race, p, { ...e, t: 'call' }); continue; }
          // Typical time is 1/2.5 of the clock. Slower players take longer, sometimes too long.
          const time = b.pace * 0.4 * Math.exp((r() + r() + r() - 1.5) * 0.7) * (p.clues || p.timeouts ? 0.6 : 1), room = p.clues || p.timeouts ? 0.5 : 1;
          const sure = r() < know;
          if (time > room) e.t = 'timeout';
          else if (!sure) { if (p.scout) e.t = 'scout'; else if (r() < 0.45 && canClue(race, p)) e.t = 'clue'; else { e.t = 'wrong'; if (ch) e.v = [...Array(ch).keys()].filter((k) => k && !p.crossed.includes(k))[0]; } }
        }
        ps[i] = step(race, ps[i], e);
      }
    }
  }
  return ps;
}
export function table(r: Rng, games = 6000) {
  const LV = [0, 0, 1, 1, 1, 1, 1, 2, 2, 2];
  const race: Race = { slots: LV.map((_, i) => ({ choices: i % 2 ? 4 : 0, worm: i === 6, card: i % 5, fix: i % 2 ? 4 : 0 })) };
  const vs = (a: Bot, b: Bot) => { let w = 0, close = 0, d = 0; for (let g = 0; g < games; g++) { const [x, y] = duel(race, LV, [a, b], r); w += x.dist > y.dist ? 1 : x.dist === y.dist ? 0.5 : 0; close += Math.min(x.dist, y.dist) / Math.max(x.dist, y.dist); d += x.dist; } return { win: w / games, trail: close / games, dist: d / games }; };
  const mid: Bot = { know: 0.6, pace: 1 }, weak: Bot = { know: 0.4, pace: 1.2 };
  return {
    better: vs({ know: 0.92, pace: 1 }, mid), slightly: vs({ know: 0.72, pace: 1 }, mid), slower: vs({ know: 0.6, pace: 1.6 }, mid), equal: vs(mid, mid),
    random: vs({ know: 0, pace: 1, plan: 'random' }, weak), clues: vs({ know: 0.4, pace: 1, plan: 'clues' }, weak), nothing: vs({ know: 0, pace: 1, plan: 'nothing' }, weak),
    miss: vs({ know: 0.4, pace: 1, plan: 'miss' }, weak), examples: vs({ know: 0.4, pace: 1, plan: 'examples' }, weak),
  };
}
