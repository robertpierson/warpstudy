import { expect, test } from '@playwright/test';
import { answer, flyAll, lastOne, open, toRace } from './help.ts';
test('export, delete everything, then import brings it all back', async ({ page }) => {
  await open(page, { coins: 321, name: 'Captain Noodle' }); await page.getByRole('button', { name: 'Settings' }).click();
  const [d] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export', exact: true }).click()]); const file = await d.path();
  await page.getByRole('button', { name: 'Delete everything' }).click(); await page.getByRole('button', { name: 'Press again to delete it all' }).click(); await page.waitForTimeout(500); expect(JSON.stringify(await page.evaluate(() => Object.values(localStorage)))).not.toContain('321');
  await page.goto('./play.html'); await page.getByRole('button', { name: 'Settings' }).click(); await page.setInputFiles('input[type=file]', file); await page.waitForTimeout(600); expect(JSON.stringify(await page.evaluate(() => Object.values(localStorage)))).toContain('Captain Noodle');
});
test('a broken or hostile save never breaks the game', async ({ page }) => {
  const errs = await open(page); for (const bad of ['{', '[]', 'null', '{"v":1,"coins":"<img src=x onerror=alert(1)>","best":5,"set":7,"eq":{"ship":"nope"},"neighbors":-4}']) { await page.evaluate((s) => localStorage.setItem('warpstudy.v1', s), bad); await page.goto('./play.html'); await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible(); } expect(errs).toEqual([]);
});
test('stilling the lights, poking the ship, and a save from the old town days', async ({ page }) => {
  const errs = await open(page, { neighbors: 12 }); await page.getByRole('button', { name: 'Still the lights' }).click(); await page.getByRole('button', { name: 'Your ship. Poke it.' }).click(); await expect(page.locator('.bubble')).toHaveText('Vroom! Ready when you are.'); await toRace(page); await answer(page); expect(errs).toEqual([]);
});
test('on a first visit the save question never covers the menu or the end of the results', async ({ browser }) => {
  await Promise.all([[1366, 768], [1366, 620], [375, 740]].map(async ([width, height]) => {
    const p = await (await browser.newContext({ viewport: { width, height } })).newPage(); await open(p); await expect(p.locator('.savebar')).toBeVisible(); await p.waitForTimeout(400); for (const b of await p.locator('.place').all()) await b.click({ trial: true, timeout: 4000 });
    if (width === 1366 && height === 768) return; await p.getByRole('button', { name: 'Play', exact: true }).click(); await p.locator('.topic').first().click(); await p.getByRole('button', { name: 'Skip to the race' }).click(); await p.getByRole('button', { name: 'Launch', exact: true }).click(); await flyAll(p); await lastOne(p); await expect(p.locator('.savebar')).toBeVisible(); await p.locator('.results button:visible').last().click({ trial: true, timeout: 4000 });
  }));
});
