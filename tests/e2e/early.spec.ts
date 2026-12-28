import { expect, test } from '@playwright/test';
import { answer, open } from './help.ts';
test('a young child finds their level, their topic, and a big reading button by every question', async ({ page }) => {
  const errs = await open(page, { lessons: [], set: { mute: true } }); await page.getByRole('button', { name: 'Play', exact: true }).click(); await page.getByLabel('My level').selectOption('early');
  const first = page.locator('.topic').first(); await expect(first).toContainText('Make a ten'); await expect(first).toContainText('Start here'); await first.click(); await expect(page.locator('.readbig')).toBeVisible();
  await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await page.locator('.race').waitFor();
  for (let i = 0; i < 3; i++) { await expect(page.locator('.q .readbig')).toBeVisible(); await expect(page.locator('.q .choices')).toBeVisible(); await answer(page); await page.locator('[data-next]').click(); }
  expect(errs).toEqual([]);
});
