import { expect, test } from '@playwright/test';
import { open } from './help.ts';
const LINES = ['Volcanoes', 'Magma: melted rock under the ground', 'Lava: melted rock above the ground', 'Crater: the bowl at the top', 'Mauna Loa erupted in 1984.', 'Ash can travel a very long way'];
/** A page of notes in uneven light, a bit crooked, drawn by the browser. It is a made photo, not one from a real camera. */
const photo = (lines: string[]) => { const c = document.createElement('canvas'); c.width = 1400; c.height = 1000; const g = c.getContext('2d')!, l = g.createLinearGradient(0, 0, 1400, 900); l.addColorStop(0, '#fbf3e0'); l.addColorStop(1, '#8d8478'); g.fillStyle = l; g.fillRect(0, 0, 1400, 1000); g.rotate(0.012); g.fillStyle = '#2a2d44'; g.font = '52px Georgia'; lines.forEach((t, i) => g.fillText(t, 90, 150 + i * 120)); return c.toDataURL('image/jpeg', 0.8).split(',')[1]; };
test('a photo becomes notes, on this device only', async ({ page }) => {
  const out: string[] = []; page.on('request', (r) => { if (!/^(http:\/\/127\.0\.0\.1:5198|data:|blob:)/.test(r.url())) out.push(r.url()); });
  await open(page, {}); await page.getByRole('button', { name: 'Use my notes' }).click();
  const jpg = Buffer.from(await page.evaluate(photo, LINES), 'base64'); await page.locator('input[type=file][accept="image/*"]').setInputFiles({ name: 'n.jpg', mimeType: 'image/jpeg', buffer: jpg });
  const box = page.getByLabel('What I read'); await expect(box).toBeVisible({ timeout: 45000 }); const got = await box.inputValue(); for (const l of LINES) expect(got).toContain(l);
  await page.getByRole('button', { name: 'Use these words' }).click(); await expect(page.getByLabel('My notes')).toHaveValue(/Lava: melted rock/); await expect(page.getByText(/I found \d+ facts/)).toBeVisible();
  expect(out).toEqual([]); expect(await page.evaluate(async () => (await indexedDB.databases()).length)).toBe(0); expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('Lava');
});
test('a file that is not a photo gets a plain answer', async ({ page }) => {
  await open(page, {}); await page.getByRole('button', { name: 'Use my notes' }).click(); await page.locator('input[type=file][accept="image/*"]').setInputFiles({ name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('not a picture') });
  await expect(page.getByText('I couldn\'t open that photo. A JPG or PNG works.').first()).toBeVisible();
});
test('Scan my notes is on the menu and leads to the notes page', async ({ page }) => {
  const errs = await open(page, {}); await expect(page.getByRole('button', { name: 'Scan my notes' })).toBeVisible();
  const jpg = Buffer.from(await page.evaluate(photo, LINES), 'base64'); await page.locator('.menu input[type=file]').setInputFiles({ name: 'n.jpg', mimeType: 'image/jpeg', buffer: jpg });
  await page.getByRole('button', { name: 'Use these words' }).click({ timeout: 45000 }); await expect(page.getByLabel('My notes')).toHaveValue(/Lava: melted rock/); expect(errs).toEqual([]);
});
