import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mistakeWhy } from '../../src/answers.ts';
import { slipGuess } from '../../src/racectl.ts';
import { SLIPS } from '../../src/topics/slips.ts';
import { answer, current, example, flyAll, lastOne, open, spoken, tabTo, toRace, words, pair } from './help.ts';

test('nothing starts before a choice, and a lesson opens in two taps', async ({ page }) => {
  const errs = await open(page); await page.waitForTimeout(1500); await expect(page.locator('.menu')).toBeVisible(); expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await expect(page.getByText('Save your ships and progress on this device?')).toBeVisible(); const a = await page.getByRole('button', { name: 'Save my progress' }).boundingBox(), b = await page.getByRole('button', { name: 'Don\'t save' }).boundingBox(); expect(Math.abs(a!.width - b!.width)).toBeLessThan(3); expect(a!.height).toBe(b!.height);
  await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await expect(page.locator('.lesson .ask')).toContainText('$100 jacket'); expect(errs).toEqual([]);
});
test('do not save stores only that answer', async ({ page }) => {
  await open(page); await page.getByRole('button', { name: 'Don\'t save' }).click(); await toLobby(page); await page.waitForTimeout(400); expect(await page.evaluate(() => Object.values(localStorage))).toEqual(['{"ask":false}']);
});
const toLobby = async (page: import('@playwright/test').Page) => { await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await page.getByRole('button', { name: 'Skip to the race' }).click(); await expect(page.getByRole('button', { name: 'Launch', exact: true })).toBeVisible(); };
test('the whole lesson works, and a wrong choice explains itself', async ({ page }) => {
  await open(page); await page.getByRole('button', { name: 'Don\'t save' }).click(); await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await answer(page, 'wrong'); await expect(page.locator('.lesson')).toContainText('$64');
  for (let i = 0; i < 24; i++) { if (await page.getByRole('button', { name: 'To the launch pad' }).count()) break; if (await page.locator('.pick').count()) { await expect(page.locator('.alike')).toContainText('One tap, no score.'); expect(await pair(page, true)).toBe(true); continue; } const nx = page.locator('[data-next], .btn.main.big').first(); if (await nx.count()) { await nx.click(); continue; } const cs = page.locator('.choices .btn:not(.gone)'); await cs.first().click(); }
  await page.getByRole('button', { name: 'To the launch pad' }).click(); await expect(page.getByRole('button', { name: 'Launch', exact: true })).toBeVisible();
});
test('a full race by keyboard only, on mute, clock off, reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1366, height: 768 } }), p = await ctx.newPage(); const errs = await open(p, { set: { mute: true, clock: 'off', quick: true } });
  await tabTo(p, '.mplay .main'); await p.keyboard.press('Enter'); await tabTo(p, '.topic'); await p.keyboard.press('Enter'); await tabTo(p, '.btn.main.big'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Space'); await expect(p.locator('.race')).toBeVisible();
  await expect(p.locator('.qhead')).toContainText('Clock off'); await expect.poll(() => p.evaluate(() => document.activeElement?.className)).toContain('qtext');
  for (let i = 0; i < 5; i++) { await answer(p, 'right', true); await expect(p.locator('[data-next]')).toBeVisible(); await expect(p.locator('#live')).toContainText(/Right/); const pick = p.getByRole('button', { name: /^Shield/ }); if (await pick.count()) { await pick.focus(); await p.keyboard.press('Enter'); } await tabTo(p, '[data-next]'); await p.keyboard.press('Enter'); }
  await expect(p.locator('.lesson .ask')).toBeVisible({ timeout: 15000 }); await answer(p, 'right', true); await p.keyboard.press('Enter'); await expect(p.locator('.results')).toBeVisible(); await expect(p.locator('.results .hero')).toContainText('You knew every idea here.'); await expect(p.locator('.ideas .knew').first()).toBeVisible(); await expect(p.locator('.results .huge')).toHaveText('1000'); expect(await p.evaluate(() => document.querySelector('.results .btn')?.textContent)).toBe('Fly again'); expect(errs).toEqual([]); await ctx.close();
});
test('wrong guesses give clues, the worked answer comes at the end, and missed questions are listed', async ({ page }) => {
  const errs = await open(page, {}); await toRace(page); const q = await current(page); const html = await page.content(); for (const a of [q.why, ...q.steps]) expect(html).not.toContain(a); if (q.kind !== 'choice') expect(await words(page, '.q')).not.toContain(` ${spoken(q.answer)} `);
  await answer(page, 'wrong'); await expect(page.locator('.clue').first()).toBeVisible(); await flyAll(page, ['wrong', 'right', 'right', 'right', 'right', 'wrong']); await lastOne(page, 'wrong'); await expect(page.locator('.ideas .ba').first()).toContainText('Not in a new place yet. Each new percent works on the new price.'); await expect(page.getByText('What you missed')).toBeVisible(); await expect(page.getByRole('button', { name: 'Fly these again' })).toBeVisible(); await expect(page.locator('.ideas .shaky').first()).toContainText('Still shaky'); expect(errs).toEqual([]);
});
test('pause hides the question, and a race can be left and picked up again', async ({ page }) => {
  const errs = await open(page, {}); await toRace(page); await answer(page); const ask = await page.locator('.q').innerText(); expect(ask).toContain('Next question'); await page.locator('[data-next]').click(); const second = await current(page); await page.keyboard.press('Escape'); await expect(page.locator('.pauseveil')).toBeVisible(); await page.getByRole('button', { name: 'Save and leave' }).click(); await page.reload(); await page.getByRole('button', { name: /^Keep flying/ }).click(); await expect(page.locator('.race')).toBeVisible(); expect((await current(page)).id).toBe(second.id); await expect(page.locator('.qhead')).toContainText('Question 2 of 5'); expect(errs).toEqual([]);
});
test('call your flight: a number is optional, lasts through a reload, pays nothing, and shows up in the results', async ({ page }) => {
  const errs = await open(page, {}), said = page.locator('[data-guess]'), dial = page.getByRole('group', { name: 'How many will you get with no clue?' }); await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await expect(dial.getByRole('button')).toHaveCount(6); await expect(dial.locator('[aria-pressed=true]')).toHaveCount(0);
  await tabTo(page, '.callrow .btn:nth-child(5)'); await page.keyboard.press('Enter'); await expect(dial.locator('[aria-pressed=true]')).toHaveText('4'); await page.keyboard.press('Enter'); await expect(dial.locator('[aria-pressed=true]')).toHaveCount(0); await page.keyboard.press('Enter'); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(page.locator('.race')).toBeVisible();
  await answer(page); await page.locator('[data-next]').click(); await page.waitForTimeout(300); await page.reload(); await page.getByRole('button', { name: /^Keep flying/ }).click(); await expect(page.locator('.race')).toBeVisible(); await flyAll(page, ['wrong', 'wrong']); await lastOne(page); await expect(said).toHaveText('You said 4. You got 3.'); expect(errs).toEqual([]);
  await page.getByRole('button', { name: 'Fly again' }).click(); await expect(dial.locator('[aria-pressed=true]')).toHaveCount(0); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(page.locator('.race')).toBeVisible(); await flyAll(page); await lastOne(page); await expect(said).toHaveCount(0);
});
test('the map bar shows each ship and opens a card by keyboard', async ({ page }) => {
  const eq = { ship: 'manta', skin: 'lagoon', trail: 'dust', beam: 'classic', launch: 'straight', victory: 'roll', banner: 'plain' };
  await open(page, { best: { 'percent|5': { dist: 300, run: { name: 'You', eq, d: [60, 120, 180, 240, 300] } } } }); await toRace(page); await answer(page); const minis = page.locator('.mini'); await expect(minis).toHaveCount(2); const pics = await minis.locator('img').evaluateAll((x) => x.map((i) => (i as HTMLImageElement).src)); expect(new Set(pics).size).toBe(2);
  await minis.nth(1).focus(); await page.keyboard.press('Enter'); await expect(page.getByRole('dialog')).toContainText('120'); await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('no serious accessibility problem on the main screens', async ({ page }) => {
  await open(page, {}); const bad: string[] = [], look = async (n: string) => { await page.waitForTimeout(500); const r = await new AxeBuilder({ page }).analyze(); for (const v of r.violations) if (['serious', 'critical'].includes(v.impact ?? '')) bad.push(`${n}: ${v.id} ${v.nodes[0].target} ${v.nodes[0].failureSummary?.slice(0, 160)}`); };
  await look('menu'); await page.getByRole('button', { name: 'Settings' }).click(); await look('settings'); await page.getByRole('button', { name: 'Menu' }).click(); await page.getByRole('button', { name: 'Play', exact: true }).click(); await look('play'); await page.locator('.topic').first().click(); await look('lobby'); await page.getByRole('button', { name: 'See the lesson again' }).click(); await look('lesson'); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(page.locator('.race')).toBeVisible(); await look('race'); await answer(page); await look('reveal'); await page.locator('[data-next]').click(); await flyAll(page); await expect(page.locator('.lesson .ask')).toBeVisible({ timeout: 15000 }); await answer(page); await page.getByRole('button', { name: 'See the results' }).click(); await look('results'); expect(bad).toEqual([]);
});
test('no sideways scroll at 360 px, and buttons are big enough', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } }), p = await ctx.newPage(); await open(p, {}); const bad: string[] = [], look = async (n: string) => { const r = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, small: [...document.querySelectorAll('button')].filter((b) => { const x = b.getBoundingClientRect(); return x.width > 0 && !b.classList.contains('mini') && (x.width < 47.5 || x.height < 47.5); }).map((b) => b.textContent) })); if (r.w > 360) bad.push(n + ' wide ' + r.w); if (r.small.length) bad.push(n + ' small ' + r.small); };
  await look('menu'); await p.getByRole('button', { name: 'Settings' }).click(); await look('settings'); await p.getByRole('button', { name: 'Menu' }).click(); await toRace(p); await look('race'); await answer(p); await look('reveal'); expect(bad).toEqual([]); await ctx.close();
});
test('it still plays without WebGL', async ({ page }) => { const errs = await open(page, {}); await page.goto('./play.html?flat'); await toRace(page); await answer(page); await expect(page.locator('[data-next]')).toBeVisible(); expect(errs).toEqual([]); });
test('someone who never knows can still finish: "idk" asks for a clue, then an example opens, then "Show me how"', async ({ page }) => {
  const errs = await open(page, { lessons: [], set: { mute: true, clock: 'off', quick: true } }); await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await page.locator('.race').waitFor();
  let steps = 0; const ex = page.getByRole('button', { name: 'Show me an example' }), how = page.getByRole('button', { name: 'Show me how' }), next = page.locator('[data-next]'), box = page.locator('#answer'); let typed = 0;
  for (let q = 0; q < 14 && !(await page.locator('.race.over').count()); q++) { const worm = page.getByRole('button', { name: /^(No thanks|Stay|Skip)/ }); if (await worm.count()) await worm.first().click(); for (let i = 0; i < 7 && !(await next.count()); i++) { if (await ex.count()) { await ex.click(); steps += await example(page); } else if (await how.count()) await how.click(); else if (await box.count()) { typed++; await box.fill('idk'); await box.press('Enter'); } else await page.getByRole('button', { name: /^Clue, then/ }).click(); } await next.click(); await page.waitForTimeout(200); }
  expect(typed).toBeGreaterThan(0); expect(steps).toBeGreaterThan(9); await page.getByRole('button', { name: 'See the results' }).click(); expect(errs).toEqual([]);
});
test('after the third clue a miss opens an example: note line marked, one step per tap, by keyboard, spoken, clock stopped, then the same question again', async ({ page }) => {
  const errs = await open(page, {}); await toRace(page); const q = await current(page); for (let i = 0; i < 5 && !(await page.locator('.example').count()); i++) await answer(page, 'wrong');
  const box = page.locator('.example'), live = page.locator('#live'); await expect(box).toContainText('Clock stopped'); expect(await words(page, '.example mark')).toBe(spoken(q.source)); await expect.poll(() => page.evaluate(() => document.activeElement?.className)).toContain('qtext'); await expect(live).toContainText(spoken(q.source)); await expect(page.locator('.steplist li')).toHaveCount(0);
  const r = await new AxeBuilder({ page }).analyze(); expect(r.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')).map((v) => v.id)).toEqual([]);
  await tabTo(page, '[data-step]'); await page.keyboard.press('Enter'); await expect(page.locator('.steplist li')).toHaveCount(1); await expect(live).not.toContainText('explains it'); while (await page.locator('[data-step]').count()) await page.keyboard.press('Enter'); await expect(box).toContainText('Answer:'); await page.keyboard.press('Enter');
  expect((await current(page)).id).toBe(q.id); await expect(page.locator('.worth')).toContainText('60'); await expect(page.locator('.choices .gone')).toHaveCount(0); await answer(page, 'right'); await expect(page.locator('.q')).toContainText('You got it'); await expect(page.locator('.q')).toContainText('+60'); expect(errs).toEqual([]);
});
test('results open with each idea, a fix gets the big cheer, and one tap practices a shaky one', async ({ page }) => {
  const errs = await open(page, {}); await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.locator('.topic').first().click(); await page.getByRole('button', { name: 'See the lesson again' }).click(); await answer(page, 'wrong'); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await flyAll(page, ['wrong', 'wrong', 'wrong', 'wrong', 'right', 'wrong']); await lastOne(page);
  await expect(page.locator('.results h1')).toBeFocused(); await expect(page.locator('.ideas .fixed').first()).toContainText('then got a new one right'); await expect(page.locator('.hero.fixed .crowd')).toBeVisible(); await expect(page.locator('#live')).toContainText('the crew is cheering'); await expect(page.locator('.ideas .ba').first()).toContainText('You used it somewhere new.'); await expect(page.locator('.ideas .ba').last()).toContainText('Before the lesson you guessed'); await expect(page.locator('.ideas .ba').last()).toContainText('so it was harder');
  const order = await page.locator('.results h1, .ideas, .ba, .huge').evaluateAll((x) => x.map((e) => e.className.split(' ')[0] || e.tagName)); expect(order.at(-1)).toBe('huge');
  const go = page.locator('.ideas .shaky button').first(); await go.focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space'); await expect(page.locator('.race')).toBeVisible(); expect(errs).toEqual([]);
});
test('the fix-it lap brings missed ideas back once with new facts, by keyboard, and the last question still asks that idea in a new world', async ({ page }) => {
  const errs = await open(page, {}); await toRace(page); const missed: string[] = [], seen: string[] = [];
  for (let i = 0; i < 5; i++) { const q = await current(page); seen.push(q.ask); if (q.card === 0 && !missed.length) { missed.push(q.id); await answer(page, 'wrong'); } await answer(page, 'right'); if (i < 4) await page.locator('.q [data-next]').click(); }
  expect(missed).toHaveLength(1); const go = page.locator('.q [data-next]'); await expect(go).toHaveText('Start the fix-it lap'); await go.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('.qhead')).toContainText('Fix-it lap: 1 of 1'); await expect(page.locator('.worth')).toContainText('A miss costs nothing'); await expect(page.locator('#live')).toContainText('Fix-it lap'); await expect(page.getByRole('button', { name: /^Clue/ })).toHaveCount(0);
  const q = await current(page); expect(q.card).toBe(0); expect(seen).not.toContain(q.ask); await answer(page, 'right', true); await expect(page.locator('.q')).toContainText('Fixed it!'); await expect(page.locator('#live')).toContainText('Fixed it!'); await page.keyboard.press('Enter');
  await expect(page.locator('.lesson')).toContainText('New world. Same idea, different place.', { timeout: 15000 }); const last = await current(page); expect(last.id).toBe('percent-new0'); await answer(page, 'right', true); await expect(page.locator('.lesson h2')).toHaveText('You used it somewhere new.'); await expect(page.locator('.lesson .same')).toContainText('People leaving a stream'); await expect(page.locator('#live')).toContainText('People leaving a stream'); await page.keyboard.press('Enter');
  await expect(page.locator('.results')).toBeVisible({ timeout: 15000 }); await expect(page.locator('.ideas .fixed')).toHaveCount(1); await expect(page.locator('.results h1')).toContainText('You fixed an idea!'); expect(errs).toEqual([]);
});
test('What went wrong? comes after a known mistake, by keyboard: clock stopped, spoken, free, twice at most', async ({ page }) => {
  const errs = await open(page, {}); await toRace(page); let asked = 0;
  for (let i = 0; i < 5; i++) {
    const q = await current(page), slip = SLIPS.percent[q.id]?.find(([g]) => mistakeWhy(q, slipGuess(q, g)));
    if (slip && q.kind === 'number') {
      await page.fill('#answer', slipGuess(q, slip[0])); await page.locator('#answer').press('Enter');
      if (asked < 2) {
        const why = page.locator('.why'); await expect(why).toBeVisible(); await expect(why.locator('h2')).toBeFocused(); await expect(why.locator('.choices .btn')).toHaveCount(3); await expect(why).toContainText('It costs nothing'); await expect(page.locator('#live')).toContainText(slip[1]); expect(await why.textContent()).not.toContain(mistakeWhy(q, slipGuess(q, slip[0]))!);
        const right = asked === 0, bs = await why.locator('.choices .btn').allTextContents(), at = bs.findIndex((b) => (b === slip[1]) === right); await tabTo(page, `.why .choices .btn:nth-child(${at + 1})`); await page.keyboard.press('Enter');
        await expect(why).toContainText(right ? 'Yes, you found it.' : 'This is what happened: ' + slip[1]); await expect(page.locator('#live')).toContainText(right ? 'Yes, you found it.' : slip[1]); await expect(page.locator('[data-back]')).toBeFocused(); await page.keyboard.press('Enter');
        await expect(page.locator('.worth')).toContainText('60'); await expect(page.locator('.clue')).toHaveCount(1); await expect(page.locator('.qtext')).toBeFocused(); asked++;
      } else await expect(page.locator('.why')).toHaveCount(0);
    }
    await answer(page, 'right'); await page.locator('.q [data-next]').click();
  }
  expect(asked).toBe(2); expect(errs).toEqual([]);
});

