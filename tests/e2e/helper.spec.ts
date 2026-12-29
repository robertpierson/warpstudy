import { expect, test } from '@playwright/test';
import { home, open } from './help.ts';
import { cells } from '../../src/topics/cells.ts';
test('online helper: no button until an address is set, then notes make a checked deck, and trouble is said plainly', async ({ page }) => {
  let sent: { notes?: string } = {}, how = 'ok'; await page.route('https://helper.example/**', (r) => { const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }; if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h }); sent = r.request().postDataJSON(); return how === 'ok' ? r.fulfill({ headers: h, json: { deck: { ...cells, lesson: { ...cells.lesson, bigIdea: '<img src=x onerror="window.bad=1">' + cells.lesson.bigIdea } }, dropped: [] } }) : r.fulfill({ status: 429, headers: h, json: { error: how } }); });
  const errs = await open(page, {}), notes = async () => { await page.getByRole('button', { name: /^(Upload my notes|Add notes)/ }).first().click(); await page.getByLabel('My notes').fill(cells.notesText!); };
  await notes(); await expect(page.getByText('Use the online helper')).toHaveCount(0); await home(page);
  await page.evaluate(() => document.querySelector('meta[name=helper]')!.setAttribute('content', 'https://helper.example/api/deck')); await notes(); await expect(page.getByText(/sent there and not kept by this game/)).toBeVisible(); how = 'day'; await page.getByRole('button', { name: 'Send my notes to the helper' }).click(); await expect(page.getByText('The helper is done for today. Try again tomorrow.')).toBeVisible(); await expect(page.getByLabel('My notes')).toHaveValue(cells.notesText!);
  how = 'ok'; await page.getByRole('button', { name: 'Send my notes to the helper' }).click(); await expect(page.getByText(/\d+ questions are ready/)).toBeVisible(); expect(sent.notes).toBe(cells.notesText!); expect(await page.evaluate(() => (window as unknown as { bad?: number }).bad)).toBeUndefined(); expect(errs).toEqual([]);
});
