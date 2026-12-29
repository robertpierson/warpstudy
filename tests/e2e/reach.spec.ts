import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { answer, home, open, choose } from './help.ts';
/** A 1366x768 laptop zoomed to 200% gives the page 683x384 to work with. */
for (const [name, size, set] of [['200% zoom', { width: 683, height: 384 }, {}], ['high contrast with less motion', { width: 1366, height: 768 }, { contrast: true, motion: 'less' }]] as const) test(`every main screen holds up at ${name}`, async ({ page }) => {
  test.setTimeout(90000); await page.setViewportSize(size); const bad: string[] = [], errs = await open(page, { coins: 900, xp: 900, set: { mute: true, quick: true, clock: 'off', ...set } });
  const look = async (w: string, main?: string) => { await page.waitForTimeout(450); for (const v of (await new AxeBuilder({ page }).analyze()).violations) bad.push(`${w}: ${v.id} ${v.nodes.map((n) => n.target).join(' ')}`); if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bad.push(w + ': sideways scroll'); if (main) { const b = page.getByRole('button', { name: main, exact: true }).first(); await b.scrollIntoViewIfNeeded(); const r = (await b.boundingBox())!; if (r.x < 0 || r.y < -1 || r.x + r.width > size.width + 1 || r.y + r.height > size.height + 1) bad.push(`${w}: ${main} can't be reached`); const top = await b.evaluate((e) => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e === t || e.contains(t); }); if (!top) bad.push(`${w}: ${main} is covered`); } };
  const go = (n: string) => page.getByRole('button', { name: n, exact: true }).first().click();
  await look('menu', 'Upload my notes'); await go('Upload my notes'); await look('notes', 'Menu'); await go('Menu'); for (const t of ['hangar', 'shop', 'settings']) { await page.locator(`[data-tab=${t}]`).click(); await look(t); } await home(page);
  await page.locator('.pickt').click(); await look('topics'); await page.locator('.samples .topic:not(.still)').first().click(); await go('Play'); await expect(page.locator('.race')).toBeVisible(); await look('race', 'Pause'); await answer(page, 'wrong'); await look('clue'); await answer(page); await expect(page.locator('[data-next]')).toBeVisible(); await expect(page.locator('.zonecall')).toHaveCount(0); await look('reveal', 'Next question'); await page.waitForTimeout(1500); await go('Pause'); await look('paused', 'Keep flying');
  expect(bad).toEqual([]); expect(errs).toEqual([]);
});

test('sound can be turned off before anything plays, and stays off in the race', async ({ page }) => {
  await open(page); await page.locator('.vol summary').click(); await page.getByRole('button', { name: 'Mute', exact: true }).click(); await expect(page.getByRole('button', { name: 'Sound on', exact: true })).toBeVisible();
  await choose(page); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await page.keyboard.press('Enter');
  await expect(page.locator('.race .vol').getByRole('button', { name: 'Sound on', exact: true, includeHidden: true })).toHaveCount(1);
});
