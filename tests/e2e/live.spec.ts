import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { answer, home, open, part, sample } from './help.ts';
test('live is off, warns first, and a blocked network still flies', async ({ page }) => {
  const sockets: string[] = []; page.on('websocket', (w) => sockets.push(w.url())); await page.routeWebSocket(/.*/, (ws) => { ws.close(); });
  await open(page, {}); await part(page, 'Friends');
  await expect(page.getByText('Ask a grown-up first if you\'re under 18.')).toBeVisible(); await expect(page.getByText(/see each other's network address/)).toBeVisible(); expect(sockets).toEqual([]);
  await page.getByRole('button', { name: 'Turn live races on' }).click(); await home(page); await sample(page); await page.getByRole('button', { name: 'Invite a friend' }).first().click(); await page.getByRole('button', { name: 'Start a party' }).click(); await expect(page.getByText('Looking for your friends...')).toBeVisible(); await expect(page.locator('dialog')).toHaveCount(0); await page.waitForTimeout(500); expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id + v.nodes.map((n) => n.target + ' ' + n.any[0]?.message).join())).toEqual([]);
  await expect(page.getByText(/Nobody else is here yet/)).toBeVisible({ timeout: 25000 }); await page.getByRole('button', { name: 'Launch', exact: true }).click(); await expect(page.locator('.race')).toBeVisible(); await answer(page); await expect(page.locator('[data-next]')).toBeVisible(); await expect(page.getByRole('button', { name: 'Go, go, go!' })).toHaveCount(0);
});
