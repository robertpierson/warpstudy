import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open } from './help.ts';
test('hangar, crate, season and gift by keyboard only, and it is all still there after a reload', async ({ page }) => {
  const errs = await open(page, { coins: 900, xp: 800, races: 3 }); const press = async (name: string | RegExp) => { const b = page.getByRole('button', { name }).first(); await b.focus(); await page.keyboard.press('Enter'); };
  await press('Hangar'); await expect(page.getByRole('heading', { name: 'Hangar' })).toBeVisible();
  await press(/^Needle/); await press(/^Buy/); await expect(page.getByRole('button', { name: 'Wearing it' })).toBeVisible(); await expect(page.locator('.wallet')).toHaveText('780');
  await press('Shop'); await press(/^Open a crate/); await press('Skip'); await expect(page.locator('dialog h3')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('dialog')).toHaveCount(0);
  const left = Number(await page.locator('.wallet').textContent()); expect([580, 660]).toContain(left);
  await press('Menu'); await press(/^Season/); await press(/^Open today/); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await expect(page.getByText('Opened. The next one is here')).toBeVisible();
  await press(/^Collect 3/); await expect(page.getByRole('button', { name: /^Collect 2/ })).toBeVisible();
  await page.waitForTimeout(300); await page.reload(); await expect(page.getByText(/coins$/).first()).toBeVisible();
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem('warpstudy.v1')!)); expect(s).toMatchObject({ xp: 800, claimed: 1, gifts: 1, eq: { ship: 'needle' }, coins: left + 30 + 40 }); expect(errs).toEqual([]);
});
test('the judges\' switch opens everything for this visit only', async ({ page }) => {
  const errs = await open(page, { coins: 10 }); await page.getByRole('button', { name: 'Hangar' }).click(); await page.getByLabel(/Unlock everything/).check(); await page.getByRole('button', { name: /^Longwing/ }).click(); await page.getByRole('button', { name: 'Wear it' }).click();
  await expect(page.locator('.plate')).toContainText('Longwing'); await page.waitForTimeout(300); await page.reload(); await page.getByRole('button', { name: 'Hangar' }).click(); await expect(page.locator('.plate')).toContainText('Swiftwing'); await expect(page.locator('.wallet')).toHaveText('10');
});
test('axe finds nothing serious in the hangar, shop, crate and season', async ({ page }) => {
  await open(page, { coins: 900, xp: 2600, races: 3 }); const look = async (n: string) => { await page.waitForTimeout(500); const r = await new AxeBuilder({ page }).analyze(); expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${n} ${v.id} ${v.nodes[0].html.slice(0, 160)}`)).toEqual([]); };
  await page.getByRole('button', { name: 'Hangar' }).click(); await look('hangar'); await page.getByRole('button', { name: 'Shop' }).click(); await look('shop'); await page.getByRole('button', { name: /^Open a crate/ }).click(); await page.getByRole('button', { name: 'Skip' }).click(); await look('crate'); await page.getByRole('button', { name: 'Nice' }).click(); await page.getByRole('button', { name: 'Menu' }).click(); await page.getByRole('button', { name: /^Season/ }).click(); await page.waitForTimeout(3500); await look('season');
});
