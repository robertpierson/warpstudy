import { expect, it } from 'vitest'; import fs from 'node:fs';
import { table } from '../src/sim.ts'; import { rng } from '../src/rng.ts';
it('simulation table on the real engine', () => {
  const t = table(rng('sim')), pc = (n: number) => Math.round(n * 100) + '%';
  const rows: [string, keyof typeof t, string][] = [['Clearly better player (knows 92% against 60%)', 'better', '87%'], ['Slightly better player (72% against 60%)', 'slightly', '65%'], ['Equal player who is 1.6 times slower', 'slower', '43%'], ['Two equal players', 'equal', '50%'], ['Random clicking against an honest weak player', 'random', '30% or less'], ['Taking every clue against an honest weak player', 'clues', '30% or less'], ['Doing nothing against an honest weak player', 'nothing', '30% or less'], ['Missing every question on purpose against an honest weak player', 'miss', '30% or less'], ['Opening every example against an honest weak player', 'examples', '30% or less']];
  const md = `# Simulation\n\nMade-up players on the real race rules, 6,000 races a row. These are computer players with guessed skill, not real students.\n\n| Player | Wins | Target | Trailing ship reaches | Average distance |\n|---|---|---|---|---|\n${rows.map(([n, k, goal]) => `| ${n} | ${pc(t[k].win)} | ${goal} | ${pc(t[k].trail)} of the winner | ${Math.round(t[k].dist)} |`).join('\n')}\n`;
  if (process.env.WRITE_SIM) fs.writeFileSync('SIMULATION.md', md);
  if (process.env.WRITE_SIM) console.log(md);
  expect(t.better.win).toBeGreaterThan(0.75); expect(t.slightly.win).toBeGreaterThan(0.55); expect(t.slightly.win).toBeLessThan(0.75);
  expect(t.slower.win).toBeGreaterThan(0.35); expect(t.better.trail).toBeGreaterThan(0.6);
  for (const k of ['random', 'clues', 'nothing', 'miss', 'examples'] as const) expect(t[k].win).toBeLessThanOrEqual(0.3);
}, 60000);
