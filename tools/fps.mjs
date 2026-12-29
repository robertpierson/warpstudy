// Frames a second on this computer's graphics chip while a race runs. node --experimental-strip-types --no-warnings tools/fps.mjs [slowdown]
import { chromium } from '@playwright/test'; import { answer, save } from '../tests/e2e/help.ts';
const slow = Number(process.argv[2] ?? 1), b = await chromium.launch({ headless: false, args: ['--window-position=3000,3000', '--use-angle=d3d11'] });
for (const [w, h] of [[1366, 768], [1920, 1080], [390, 844]]) {
  const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); await p.addInitScript((s) => localStorage.setItem('warpstudy.v1', s), save({ set: { mute: true, quick: true, clock: 'off' } })); await p.goto('http://127.0.0.1:5199/play.html'); if (slow > 1) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: slow });
  const run = async (name, ms, during) => { const m = p.evaluate((ms) => new Promise((ok) => { const g = [], t0 = performance.now(); let was = t0; const f = (t) => { g.push(t - was); was = t; if (t - t0 < ms) requestAnimationFrame(f); else { g.shift(); g.sort((a, b) => a - b); ok({ fps: Math.round(1000 / (g.reduce((a, b) => a + b, 0) / g.length)), worst5: Math.round(g[Math.floor(g.length * 0.95)] * 10) / 10 }); } }; requestAnimationFrame(f); }), ms); await during?.(); const r = await m; console.log(`${w}x${h} ${name}: ${r.fps} fps, 95% of frames under ${r.worst5} ms, effects ${await p.evaluate(() => (window.film?.stage.low ? 'lowered' : 'full'))}`); };
  await run('menu', 2500); const go = p.getByRole('button', { name: 'Play', exact: true }); await run('launch', 3000, () => go.click()); await p.locator('.race').waitFor(); await run('race and a right answer', 4000, async () => { await answer(p); }); await c.close();
}
await b.close();
