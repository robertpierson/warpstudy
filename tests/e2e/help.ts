import { expect, type Page } from '@playwright/test';
import { TOPICS } from '../../src/topics/index.ts';
import { parse, toWords } from '../../src/expr.ts';
import type { Question } from '../../src/types.ts';
export const spoken = (s: string) => s.replace(/\[\[(.+?)\]\]/g, (_, m: string) => { try { return m.split('=').map((x) => (/^([a-z]'?\([a-z]\)|[a-z]'|d[a-z]\/d[a-z])$/i.test(x.trim()) ? x.trim() : toWords(parse(x)))).join(' equals '); } catch { return m; } }).replace(/\s+/g, ' ').trim();
const all = TOPICS.flatMap((t) => [t.deck.before, t.deck.after, ...t.deck.questions, ...t.deck.lesson.cards.map((c) => c.newWorld!)]);
export const words = (p: Page, sel: string, n = 0) => p.locator(sel).nth(n).evaluate((e) => { const c = e.cloneNode(true) as HTMLElement; c.querySelectorAll('math').forEach((m) => m.remove()); return (c.textContent ?? '').replace(/\s+/g, ' ').trim(); });
export async function current(p: Page, extra: Question[] = []): Promise<Question> { const t = await words(p, '.qtext, .ask'); const q = [...extra, ...all].find((x) => spoken(x.ask) === t); if (!q) throw new Error('not a known question: ' + t); return q; }
/** Goes through an open example, one step per press, and back to the question. */
export async function example(p: Page, keys = false) { if (!(await p.locator('.example').count())) return 0; let n = 0; const next = p.locator('[data-step]'); while (await next.count()) { if (keys) { await tabTo(p, '[data-step]'); await p.keyboard.press('Enter'); } else await next.click(); n++; } await p.locator('.example [data-next]').click(); return n; }
/** Picks a reason when "What went wrong?" is open, and goes back to the question. */
export async function why(p: Page) { if (!(await p.locator('.why').count())) return false; await p.locator('.why .choices .btn').first().click(); await p.locator('[data-back]').click(); return true; }
/** Answers what is on screen. keys: use only the keyboard. */
export async function answer(p: Page, how: 'right' | 'wrong' = 'right', keys = false, extra: Question[] = []) {
  await why(p);
  const q = await current(p, extra);
  if (q.kind === 'choice') {
    const ok = (c: string) => c === q.answer || q.accept.includes(c), want = q.choices!.filter((c) => ok(c) === (how === 'right')).map(spoken), bs = p.locator('.choices .btn:not(.gone)'), n = await bs.count();
    for (let i = 0; i < n; i++) if (want.includes(await words(p, '.choices .btn:not(.gone)', i))) { if (keys) { const at = await bs.nth(i).evaluate((e) => [...e.parentElement!.children].indexOf(e) + 1); await tabTo(p, `.choices .btn:nth-child(${at})`); await p.keyboard.press('Enter'); } else await bs.nth(i).click(); return q; }
    throw new Error('choice not on screen: ' + want.join(' / '));
  }
  const text = how === 'right' ? q.answer : String(987654 + bad++); if (keys) { await tabTo(p, '#answer'); await p.keyboard.type(text); await p.keyboard.press('Enter'); } else { await p.fill('#answer', text); await p.getByRole('button', { name: /^(Check|Comprobar)$/ }).click(); } return q;
}
let bad = 0;
export async function tabTo(p: Page, sel: string) { for (let i = 0; i < 60; i++) { if (await p.evaluate((s) => document.activeElement?.matches(s) ?? false, sel)) return; await p.keyboard.press('Tab'); } throw new Error('could not reach by Tab: ' + sel); }
export const save = (o: object = {}) => JSON.stringify({ v: 1, ask: true, races: 2, launches: 3, lessons: TOPICS.map((t) => t.id), set: { mute: true }, ...o });
export async function open(p: Page, o?: object, hash = '') { if (o) await p.addInitScript((s) => { if (!localStorage.getItem('warpstudy.v1')) localStorage.setItem('warpstudy.v1', s); }, save(o)); const errs: string[] = []; p.on('pageerror', (e) => errs.push(e.message)); await p.goto('./play.html' + hash); if (!o && !hash) await p.getByRole('button', { name: 'Skip setup' }).click(); return errs; }
/** Opens one part of Settings. */
export async function part(p: Page, name: string) { await p.locator('[data-tab=settings]').click(); await p.locator('.parts').getByRole('button', { name, exact: true }).click(); }
/** Opens the friends panel from the lobby. */
export const friendsPage = (p: Page) => p.getByRole('button', { name: 'Invite a friend' }).first().click();
/** Back to the lobby from any main page. */
export const home = (p: Page) => p.locator('[data-tab=lobby], .top .btn').first().click();
/** Picks a sample on the menu and stays in the lobby. */
export async function sample(p: Page, topic = 0) { await p.locator('.pickt').click(); await p.locator('.samples .topic:not(.still)').filter({ hasText: TOPICS[topic].deck.title }).first().click(); }
/** Picks a sample and presses Play: the lesson if it is new, or else the race. */
export async function choose(p: Page, topic = 0) { await sample(p, topic); await p.getByRole('button', { name: 'Play', exact: true }).click(); }
export async function toRace(p: Page, topic = 0) { await choose(p, topic); await expect(p.locator('.race')).toBeVisible(); }
export async function flyAll(p: Page, plan: ('right' | 'wrong')[] = [], extra: Question[] = []) {
  for (let i = 0; i < 14; i++) {
    if (await p.locator('.race.over, .lesson, .results').count()) break; const worm = p.getByRole('button', { name: /^Normal question/ }); if (await worm.count()) await worm.click();
    if (plan[i] === 'wrong') { for (let k = 0; k < 9 && !(await p.locator('.q [data-next]').count()); k++) { await why(p); await answer(p, 'wrong', false, extra).catch(() => answer(p, 'right', false, extra)); await example(p); } } else await answer(p, 'right', false, extra);
    await p.locator('[data-next]').click();
  }
}
/** The look-alike pair at the end of a lesson or a later-day flight, when one shows. */
export async function pair(p: Page, keys = false) { if (!(await p.locator('.pick').count())) return false; if (keys) { await tabTo(p, '.pick'); await p.keyboard.press('Enter'); } else await p.locator('.pick').first().click(); await expect(p.locator('.alike mark')).toHaveCount(2); await expect(p.locator('[data-next]')).toBeFocused(); await p.keyboard.press('Enter'); return true; }
/** The question after the race, when there is one, and on to the results. */
export async function lastOne(p: Page, how: 'right' | 'wrong' = 'right') { await p.locator('.lesson .ask, .results').first().waitFor({ timeout: 20000 }); if (await p.locator('.lesson .ask').count()) { await answer(p, how); await p.locator('.btn.main.big').first().click(); } await expect(p.locator('.results')).toBeVisible(); }
