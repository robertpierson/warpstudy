import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { answer, flyAll, open } from './help.ts';
const finish = async (p: Page) => { await expect(p.locator('.lesson .ask')).toBeVisible({ timeout: 20000 }); await answer(p); await p.getByRole('button', { name: 'See the results' }).click(); await expect(p.locator('.results')).toBeVisible(); };
/** Everything outside the page's own address is blocked, like a strict school network. */
const wall = async (p: Page) => { const out: string[] = []; await p.route((u) => u.hostname !== '127.0.0.1' && /^(http|ws)/.test(u.protocol), (r) => { out.push(r.request().url()); return r.abort(); }); return out; };
const save = (name: string) => ({ name, set: { mute: true, quick: true, clock: 'off' } });
test('a friend race goes there and back with every outside connection blocked', async ({ browser }) => {
  const a = await (await browser.newContext()).newPage(), b = await (await browser.newContext()).newPage(), out = [await wall(a), await wall(b)];
  const e1 = await open(a, save('Captain Noodle')); await a.getByRole('button', { name: 'Friends' }).click(); await a.getByRole('button', { name: 'Percent changes' }).click(); await a.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(a.locator('.race')).toBeVisible(); await flyAll(a); await finish(a);
  const link = await a.getByLabel('The link').inputValue(); expect(link.length).toBeLessThan(1900); const asked: string[] = [];
  const e2 = await open(b, save('Sir Beep'), link.slice(link.indexOf('#'))); await expect(b.getByRole('heading', { name: 'Captain Noodle wants to race you' })).toBeVisible(); await b.getByRole('button', { name: 'Learn it, then race' }).click(); await expect(b.locator('.lesson')).toBeVisible(); await b.getByRole('button', { name: 'Skip to the race' }).click(); await b.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(b.locator('.race')).toBeVisible();
  await expect(b.getByText('Captain Noodle').first()).toBeVisible(); asked.push((await answer(b)).id); await b.locator('[data-next]').click(); await b.reload(); await b.getByRole('button', { name: /^Keep flying/ }).click(); await flyAll(b, ['wrong']); await finish(b);
  const code = await b.getByLabel('Your run code').inputValue(); expect(code.length).toBeLessThan(150);
  await a.getByText('Got a run back? Add their ship').click(); await a.getByLabel('A friend\'s run code').fill(`here you go: ${code} good luck`); await a.getByRole('button', { name: 'Add', exact: true }).click(); await expect(a.locator('#share .table')).toContainText('Sir Beep'); await expect.poll(() => a.evaluate(() => JSON.parse(localStorage['warpstudy.v1']).past[0].runs.length)).toBe(2);
  const [x, y] = await Promise.all([a, b].map((p) => p.evaluate(() => JSON.parse(localStorage['warpstudy.v1']).past[0]))); expect(y.order).toEqual(x.order); expect(y.id).toBe(x.id); expect(x.order).toContain(asked[0]); expect([...e1, ...e2, ...out.flat()]).toEqual([]);
});
test('pass it on: the next player on this device gets the same questions and the first ship', async ({ page }) => {
  await open(page, save('First Pilot')); await page.getByRole('button', { name: 'Friends' }).click(); await page.getByRole('button', { name: 'How cells divide' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await flyAll(page); await finish(page);
  await page.getByRole('button', { name: /^Pass it on/ }).click(); await page.getByLabel('Nickname for the next player').fill('Second Pilot'); await page.getByRole('button', { name: 'Start their lesson' }).click(); await page.getByRole('button', { name: 'Skip to the race' }).click(); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(page.locator('.race')).toBeVisible(); await flyAll(page); await finish(page);
  await expect(page.locator('.results .table').first()).toContainText('First Pilot'); const past = await page.evaluate(() => JSON.parse(localStorage['warpstudy.v1']).past); expect(past.length).toBe(1); expect(past[0].runs.map((r: { name: string }) => r.name)).toEqual(['First Pilot', 'Second Pilot']);
});
test('a broken link, a hostile paste and a stray code each get one plain line', async ({ page }) => {
  const errs = await open(page, save('A'), '#r=R1abcdefghhhhhhhhhhhhhhhhhhhhhhhhh'); await expect(page.getByText('This link got cut off. Ask for it again.').first()).toBeVisible(); await page.getByRole('button', { name: 'Paste a race' }).click(); const box = page.getByLabel('Paste a race or a run code');
  for (const [t, say] of [['<img src=x onerror=alert(1)>', 'I could not find a race in that'], ['F1' + 'a'.repeat(60), 'That code got cut off']]) { await box.fill(t); await page.getByRole('button', { name: 'Open it' }).click(); await expect(page.getByText(say)).toBeVisible(); } expect(errs).toEqual([]);
});
test('friends screens have no serious accessibility problem and fit 360 px', async ({ browser }) => {
  const p = await (await browser.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage(); await open(p, save('A')); await p.getByRole('button', { name: 'Friends' }).click(); await p.waitForTimeout(500); const r = await new AxeBuilder({ page: p }).analyze(); expect(r.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')).map((v) => v.id + ' ' + v.nodes[0].target)).toEqual([]); expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
