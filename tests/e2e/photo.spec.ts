import { expect, test } from '@playwright/test';
import { open } from './help.ts';
const LINES = ['Volcanoes', 'Magma: melted rock under the ground', 'Lava: melted rock above the ground', 'Crater: the bowl at the top', 'Mauna Loa erupted in 1984.', 'Ash can travel a very long way'];
/** A page of notes in uneven light, a bit crooked, drawn by the browser. It is a made photo, not one from a real camera. */
const photo = (lines: string[]) => { const c = document.createElement('canvas'); c.width = 1400; c.height = 1000; const g = c.getContext('2d')!, l = g.createLinearGradient(0, 0, 1400, 900); l.addColorStop(0, '#fbf3e0'); l.addColorStop(1, '#8d8478'); g.fillStyle = l; g.fillRect(0, 0, 1400, 1000); g.rotate(0.012); g.fillStyle = '#2a2d44'; g.font = '52px Georgia'; lines.forEach((t, i) => g.fillText(t, 90, 150 + i * 120)); return c.toDataURL('image/jpeg', 0.8).split(',')[1]; };
const scribble = () => { const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 1200, 900); g.strokeStyle = '#223'; g.lineWidth = 4; for (let r = 0; r < 6; r++) { g.beginPath(); for (let i = 0; i < 160; i++) g.lineTo(80 + i * 6.4 + Math.sin(i * 7.7 + r) * 26, 120 + r * 130 + Math.sin(i * 3.1 * (r + 1)) * 30); g.stroke(); } return c.toDataURL('image/png').split(',')[1]; };
const file = 'input[aria-label="Open a notes file"]';
test('a photo becomes a race, on this device only', async ({ page }) => {
  const out: string[] = []; page.on('request', (r) => { if (!/^(http:\/\/127\.0\.0\.1:5198|data:|blob:)/.test(r.url())) out.push(r.url()); });
  const errs = await open(page, {}); await page.getByRole('button', { name: 'Upload my notes' }).click();
  await page.locator(file).setInputFiles({ name: 'n.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(await page.evaluate(photo, LINES), 'base64') });
  const ok = page.getByRole('button', { name: 'Looks right' }), lobby = page.locator('#toasts').getByText(/is ready: \d+ questions/); await expect(ok.or(lobby).first()).toBeVisible({ timeout: 30000 }); if (await ok.isVisible()) { for (const l of LINES.slice(1)) expect(await page.getByLabel('What I read').inputValue()).toContain(l); await ok.click(); }
  await expect(lobby).toContainText('Volcanoes'); await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  expect(out).toEqual([]); expect(await page.evaluate(async () => (await indexedDB.databases()).length)).toBe(0); expect(errs).toEqual([]);
});
test('a scribble is refused, not guessed', async ({ page }) => {
  await open(page, {}); await page.getByRole('button', { name: 'Upload my notes' }).click(); await page.locator(file).setInputFiles({ name: 's.png', mimeType: 'image/png', buffer: Buffer.from(await page.evaluate(scribble), 'base64') });
  await expect(page.getByText('I can\'t read this one').first()).toBeVisible({ timeout: 30000 });
});
test('files that cannot be opened get a plain answer', async ({ page }) => {
  await open(page, {}); for (const [name, mimeType, buffer, say] of [['x.png', 'image/png', Buffer.from('not a picture'), 'I couldn\'t open that photo'], ['x.pdf', 'application/pdf', Buffer.from('%PDF-1.4 nothing'), 'That PDF looks damaged'], ['x.docx', 'application/zip', Buffer.from('PK\u0003\u0004 nothing'), 'That file looks damaged']] as const) { await page.getByRole('button', { name: /Upload my notes|Type them instead/ }).first().click().catch(() => {}); await page.locator(file).setInputFiles({ name, mimeType, buffer }); await expect(page.getByText(say).first()).toBeVisible(); await page.getByRole('button', { name: 'Type them instead' }).click(); await page.getByRole('button', { name: 'Menu' }).click(); }
});
test('with no camera the scanner says so and still takes photos', async ({ page }) => {
  const errs = await open(page, {}); await page.getByRole('button', { name: 'Scan my notes' }).click(); await expect(page.locator('.finder .tip')).toContainText(/use photos instead/i);
  await page.locator('.scanner input[type=file]').setInputFiles({ name: 'n.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(await page.evaluate(photo, LINES), 'base64') }); await page.getByRole('button', { name: 'Page 1: fix the corners' }).click(); await page.getByRole('button', { name: 'Turn it' }).click(); await page.getByRole('button', { name: 'Remove it' }).click(); await expect(page.getByRole('button', { name: 'Read it' })).toBeDisabled(); expect(errs).toEqual([]);
});
