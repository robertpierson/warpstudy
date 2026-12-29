import { expect, test } from '@playwright/test';
import { answer, open, choose } from './help.ts';
test('a young child finds their level, their topic, and a big reading button by every question', async ({ page }) => {
  const errs = await open(page, { lessons: [], set: { mute: true } }); await page.locator('.pickt').click(); await page.getByLabel('My level').selectOption('early');
  const first = page.locator('.topic').first(); await expect(first).toContainText('Make a ten'); await expect(first).toContainText('Start here'); await page.getByRole('button', { name: 'Menu' }).click(); await expect(page.locator('.pickt')).toContainText('Make a ten'); await page.getByRole('button', { name: 'Play', exact: true }).click(); await expect(page.locator('.readbig')).toBeVisible();
  await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await page.locator('.race').waitFor();
  for (let i = 0; i < 3; i++) { await expect(page.locator('.q .readbig')).toBeVisible(); await expect(page.locator('.q .choices')).toBeVisible(); await answer(page); await page.locator('[data-next]').click(); }
  expect(errs).toEqual([]);
});
test('with only the live region: the example, the question number and the power choice are all said, and no power is offered after the last question', async ({ page }) => {
  await page.addInitScript(() => { const w = window as unknown as { heard: string[] }; w.heard = []; addEventListener('DOMContentLoaded', () => { const l = document.getElementById('live')!; new MutationObserver(() => { if (l.textContent) w.heard.push(l.textContent); }).observe(l, { childList: true, characterData: true, subtree: true }); }); });
  const heard = () => page.evaluate(() => (window as unknown as { heard: string[] }).heard.join('\n')), next = page.locator('[data-next]');
  await open(page, { lessons: [], races: 0, set: { mute: true, clock: 'off' } }); await choose(page); await page.locator('.choices .btn').first().click(); await next.click(); await next.click();
  await expect.poll(heard).toContain('Now it costs $80.'); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await page.locator('.race').waitFor();
  for (let i = 1; i <= 5; i++) { if (i > 1) await expect.poll(heard).toContain(`Question ${i} of 5`); await answer(page, i === 3 ? 'wrong' : 'right'); if (i === 3) await answer(page); if (i === 2) await expect.poll(heard).toContain('Pick one'); await expect(page.getByRole('button', { name: /^Shield:/ })).toHaveCount(i === 2 ? 1 : 0); if (i === 2) await page.getByRole('button', { name: /^Shield:/ }).click(); await next.click(); }
});
