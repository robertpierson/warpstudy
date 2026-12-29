import { expect, test, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open } from './help.ts';
import { MONEY } from '../../src/tuning.ts';
const tab = (page: Page, id: string) => page.locator(`[data-tab=${id}]`);
test('shop, crate, season and gift by keyboard only, and it is all still there after a reload', async ({ page }) => {
  const errs = await open(page, { coins: 900, xp: 800, races: 3 }), wallet = async () => Number(await page.locator('.wallet').textContent()), stored = () => page.evaluate(() => JSON.parse(localStorage.getItem('warpstudy.v1')!));
  const press = async (b: Locator) => { await b.focus(); await page.keyboard.press('Enter'); }, named = (name: string | RegExp) => page.getByRole('button', { name }).first();
  await press(tab(page, 'shop')); await expect(page.getByRole('heading', { name: 'Shop' })).toBeAttached();
  await press(page.locator('.shelf [data-key]').last()); const buy = page.locator('dialog').getByRole('button', { name: /^Buy/ }), cost = Number((await buy.textContent())!.replace(/\D/g, '')); expect(cost).toBeGreaterThan(0); await press(buy); await press(named('Wear it')); await expect(named('Wearing it')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('dialog')).toHaveCount(0); expect(await wallet()).toBe(900 - cost);
  const before = await wallet(); await press(named(/^Open a crate/)); await press(named('Skip')); await expect(page.locator('dialog h3')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('dialog')).toHaveCount(0); expect([before - MONEY.crate, before - MONEY.crate + MONEY.repeat]).toContain(await wallet());
  await press(tab(page, 'season')); await press(named(/^Open today/)); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await expect(page.getByText('Opened. The next one is here')).toBeVisible();
  await press(named(/^Collect 3/)); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await expect(named(/^Collect 2/)).toBeVisible();
  await page.waitForTimeout(300); const was = await stored(); await page.reload(); await expect(tab(page, 'lobby')).toBeVisible();
  const s = await stored(); expect(s).toMatchObject({ xp: 800, claimed: 1, gifts: 1, eq: was.eq, coins: was.coins }); expect(errs).toEqual([]);
});
test('the judges\' switch opens everything for this visit only', async ({ page }) => {
  const errs = await open(page, { coins: 10 }); await tab(page, 'hangar').click(); await page.getByLabel(/Unlock everything/).check(); await page.getByRole('button', { name: /^Longwing/ }).click(); await page.getByRole('button', { name: 'Wear it' }).click();
  await expect(page.locator('.plate')).toContainText('Longwing'); await page.waitForTimeout(300); await page.reload(); await tab(page, 'hangar').click(); await expect(page.locator('.plate')).toContainText('Swiftwing'); await expect(page.locator('.wallet')).toHaveText('10');
});
test('axe finds nothing serious in the hangar, shop, crate and season', async ({ page }) => {
  await open(page, { coins: 900, xp: 2600, races: 3 }); const look = async (n: string) => { await page.waitForTimeout(500); const r = await new AxeBuilder({ page }).analyze(); expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${n} ${v.id} ${v.nodes[0].html.slice(0, 160)}`)).toEqual([]); };
  await tab(page, 'hangar').click(); await look('hangar'); await tab(page, 'shop').click(); await look('shop'); await page.locator('.shelf [data-key]').first().click(); await look('one item'); await page.getByRole('button', { name: 'Close' }).click(); await page.getByRole('button', { name: /^Open a crate/ }).click(); await page.getByRole('button', { name: 'Skip' }).click(); await expect(page.locator('.loot'), 'the prize floats over the crate').toHaveCSS('position', 'absolute'); await look('crate'); await page.keyboard.press('Escape'); await tab(page, 'season').click(); await page.waitForTimeout(3000); await look('season');
});
