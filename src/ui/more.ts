// A server helper that is off unless the site owner sets one up.
import { btn, h, toast } from './dom.ts';
import { show } from '../app.ts';
import { T } from '../i18n.ts';
import { readDeck } from '../check.ts';
import { extraNotes, finish, notes } from './notes.ts';
import { fx } from '../audio.ts';

/** Empty means off. The owner puts the helper's address in the page's <meta name="helper"> tag. */
const helper = () => { const u = document.querySelector<HTMLMetaElement>('meta[name=helper]')?.content.trim() ?? ''; try { const x = new URL(u); return x.protocol === 'https:' || x.hostname === '127.0.0.1' ? x.href : ''; } catch { return ''; } };
const WHY: Record<string, string> = { off: 'The helper is turned off right now.', site: 'The helper does not know this page.', slow: 'You have used the helper a lot this hour. Try again later.', day: 'The helper is done for today. Try again tomorrow.', big: 'Those notes are too long for the helper. Paste a shorter part.', short: 'Paste a few lines of notes first.' };
async function useHelper(url: string, text: string, level: string) {
  const stop = new AbortController(); show('making', h('main', { class: 'page', style: 'max-width:760px' }, h('h1', null, T('Writing your lesson')), h('div', { class: 'panel col' }, h('p', { class: 'qtext', role: 'status' }, T('The helper is writing. This can take a few minutes.')), h('p', { class: 'small dim' }, T('Code checks every question when it comes back.')), h('div', { class: 'row' }, btn(T('Cancel'), notes, 'ghost')))), { scene: 'town', tune: 'town', title: T('Writing your lesson'), leave: () => stop.abort() }); let code = '';
  try { const r = await fetch(url, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ notes: text, level }), signal: AbortSignal.any([stop.signal, AbortSignal.timeout(300000)]) }), raw = (await r.text()).slice(0, 600000); if (stop.signal.aborted) return; if (r.ok) { const j = JSON.parse(raw); fx('level'); return finish(readDeck(JSON.stringify(j.deck ?? null), text), text); } code = (JSON.parse(raw) as { error?: string }).error ?? ''; } catch { /* said below */ }
  if (stop.signal.aborted) return; notes(); toast(T(WHY[code] ?? 'The helper didn\'t answer. The other ways still work.'), 6000);
}
export function plugMore() {
  extraNotes.more = (text, level) => {
    const url = helper(), send = () => { const t = text(); if (t.trim().length < 40) return void toast(T('Paste a few lines of notes first.')); void useHelper(url, t, level()); };
    return url ? h('section', { class: 'panel col' }, h('h2', null, T('Use the online helper')), h('p', null, T('An AI on a server writes the lesson. Your notes are sent there and not kept by this game. Don\'t send names or private things.')), h('div', { class: 'row' }, btn(T('Send my notes to the helper'), send))) : null;
  };
}
