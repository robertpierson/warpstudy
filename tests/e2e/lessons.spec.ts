import { expect, test } from '@playwright/test';
import { open } from './help.ts';
import { TOPICS } from '../../src/topics/index.ts';
TOPICS.forEach((topic) => test(`every ${topic.id} card has a picture that fills in when you get it, and the words fit on a phone`, async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 }); const errs = await open(page, { lessons: [], set: { mute: true, motion: 'less' } }); let cards = 0;
  const seen = () => page.locator('.fig canvas').evaluate((c: HTMLCanvasElement) => c.toDataURL()), next = page.locator('[data-next]'), picks = page.locator('.choices .btn:not([disabled])');
  await page.locator('.pickt').click(); expect(await page.locator('.samples .topic:not(.still)').count()).toBe(TOPICS.length);
  await page.locator('.samples .topic:not(.still)').filter({ hasText: topic.deck.title }).first().click(); await page.getByRole('button', { name: 'Play', exact: true }).click(); await picks.first().click(); await next.click(); await next.click();
  while (await picks.count()) {
    cards++; const before = await seen(); for (let i = 0; i < 4 && !(await next.count()); i++) await picks.nth(i).click(); await expect(next).toBeVisible(); expect(await seen()).not.toBe(before);
    const out = await page.locator('.fig').evaluate((f) => { const b = f.getBoundingClientRect(); return [...f.querySelectorAll('span')].filter((s) => { const r = s.getBoundingClientRect(); return r.left < b.left - 14 || r.right > b.right + 14; }).map((s) => s.textContent); }); expect(out).toEqual([]); await next.click();
  }
  expect(cards).toBe(topic.deck.lesson.cards.length); expect(errs).toEqual([]);
}));
