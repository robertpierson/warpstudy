import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SHELF, TOPICS } from '../../src/topics/index.ts';
const before = (id: string) => TOPICS.find((t) => t.id === id)!.deck.before;
test('four right answers on the front page reach the edge, and Play opens the game', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message)); await page.goto('./');
  for (const id of ['percent', 'photo', 'ww1', 'llm']) { await expect(page.locator('.try .ask')).toHaveText(before(id).ask); await page.locator('.choices .btn').getByText(before(id).answer, { exact: true }).click(); await expect(page.locator('.try .why')).toContainText(before(id).why); await page.locator('.try .main').click(); }
  await expect(page.locator('.try h2')).toHaveText('The edge of the universe.'); expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await page.getByRole('link', { name: 'Play the real thing' }).click(); await expect(page.getByRole('button', { name: 'Skip setup' })).toBeVisible(); expect(errs).toEqual([]);
});
test('a wrong answer on the front page gives its reason and another go', async ({ page }) => {
  await page.goto('./'); const q = before('percent'); await page.getByRole('button', { name: '$60' }).click(); await expect(page.locator('.try .why')).toHaveText(q.mistakes[0].why); await page.getByRole('button', { name: '$64' }).click(); await page.getByRole('button', { name: 'Next question' }).click(); await expect(page.locator('.try .where')).toContainText('past the Moon');
});
test('old race links on the front address still open in the game', async ({ page }) => { await page.goto('./#r=nonsense'); await expect(page).toHaveURL(/play\.html/); await expect(page.getByRole('heading', { name: 'That link didn\'t open' })).toBeVisible(); });
test('a topic on the front page opens its lesson', async ({ page }) => { await page.goto('./'); await page.locator('#topics a').nth(1).click(); await expect(page.locator('.lesson .ask')).toHaveText(before(SHELF[1].id).ask); });
for (const [w, h] of [[1366, 768], [375, 812], [320, 640]]) test(`the front page fits and passes axe at ${w}`, async ({ page }) => { await page.setViewportSize({ width: w, height: h }); await page.goto('./'); await page.waitForSelector('.choices'); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); const r = await new AxeBuilder({ page }).analyze(); expect(r.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]); });
