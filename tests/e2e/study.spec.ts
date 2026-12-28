import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { answer, flyAll, open } from './help.ts';
test('#test: six before, the lesson, the race, six different ones after, then both scores', async ({ page }) => {
  test.setTimeout(120000); const errs = await open(page, { set: { mute: true, quick: true } }, '#test'), axe = async () => { await page.waitForTimeout(500); expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]); }; await axe(); await page.getByRole('button', { name: 'Percent changes' }).click(); const asked: string[] = [];
  for (let i = 0; i < 6; i++) { await expect(page.getByText(`Question ${i + 1} of 6`)).toBeVisible(); asked.push((await page.locator('.ask').textContent())!); if (i < 2) await answer(page); else await page.getByRole('button', { name: 'I don\'t know' }).click(); }
  await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await flyAll(page); await page.getByRole('button', { name: 'See the results' }).click(); await expect(page.getByRole('heading', { name: 'After the race' })).toBeVisible();
  for (let i = 0; i < 6; i++) { await expect(page.getByText(`Question ${i + 1} of 6`)).toBeVisible(); const t = (await page.locator('.ask').textContent())!; expect(asked).not.toContain(t); await answer(page); }
  await expect(page.getByText('Percent changes: 2 of 6 before, 6 of 6 after.')).toBeVisible(); await axe(); await page.screenshot({ path: 'tmp/study.png' }); await page.getByRole('button', { name: 'See the race results' }).click(); await expect(page.locator('.results')).toBeVisible(); expect(errs).toEqual([]);
});
test('Privacy, About and Credits open from Settings and read clean', async ({ page }) => {
  await open(page, {}); for (const [b, t] of [['Privacy', 'There is no account, no tracking and no ads.'], ['About this game', 'Lessons made with AI can be wrong.'], ['Credits', 'Free software inside']]) { await page.getByRole('button', { name: 'Settings' }).click(); await page.getByRole('button', { name: b, exact: true }).click(); await expect(page.getByText(t)).toBeVisible(); await page.waitForTimeout(500); expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]); await page.screenshot({ path: `tmp/page-${b.split(' ')[0]}.png` }); await page.getByRole('button', { name: 'Back', exact: true }).click(); await page.getByRole('button', { name: 'Menu', exact: true }).first().click(); }
});
