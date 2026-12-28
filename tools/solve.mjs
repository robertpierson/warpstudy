// Finds the question on screen in the decks, so test drives can answer it.
import { TOPICS } from '../src/topics/index.ts';
import { spoken } from './spoken.mjs';
const all = TOPICS.flatMap((t) => [t.deck.before, t.deck.after, ...t.deck.questions, ...t.deck.lesson.cards.map((c) => c.newWorld)]);
export const lookup = (text) => all.find((q) => spoken(q.ask) === text.replace(/\s+/g, ' ').trim());
export async function askOnPage(p) { const t = await p.evaluate(() => { const e = document.querySelector('.qtext, .ask'); if (!e) return ''; const c = e.cloneNode(true); c.querySelectorAll('math').forEach((m) => m.remove()); return c.textContent; }); return lookup(t); }
/** Gets past "What went wrong?" when it is open. */
export async function past(p) { if (await p.locator('.why').count()) { await p.locator('.why .choices .btn').first().click(); await p.locator('[data-back]').click(); } }
/** how: 'right' | 'clue' | 'wrong' */
export async function answer(p, how = 'right') {
  await past(p); const q = await askOnPage(p); if (!q) throw new Error('unknown question: ' + (await p.locator('.qtext, .ask').first().textContent()));
  if (how === 'clue') await p.getByRole('button', { name: /^Clue, then/ }).click();
  if (q.kind === 'choice') { const pick = how === 'wrong' ? q.choices.findIndex((c) => c !== q.answer && !q.accept.includes(c)) : q.choices.indexOf(q.answer); const bs = p.locator('.choices .btn'); const n = await bs.count(); for (let i = 0; i < n; i++) { const t = await bs.nth(i).evaluate((e) => { const c = e.cloneNode(true); c.querySelectorAll('math').forEach((m) => m.remove()); return c.textContent; }); if (t.replace(/, crossed out$/, '').trim() === spoken(q.choices[pick])) { await bs.nth(i).click(); return q; } } throw new Error('choice not found'); }
  await p.fill('#answer', how === 'wrong' ? (q.mistakes[0]?.answer ?? '99999') : q.answer); await p.getByRole('button', { name: 'Check', exact: true }).click(); return q;
}
