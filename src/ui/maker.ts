// Hidden page at #maker: runs every AI job on your own AI, shows each check, and saves the deck as a file.
import { show } from '../app.ts';
import { btn, fill, h, rich } from './dom.ts';
import { S } from '../save.ts';
import { WHY_TEXT, checkQuestion } from '../check.ts';
import { makeDeck, type Made } from '../ai.ts';
import { LEARNERS } from '../tuning.ts';
import { addDeck, connect, deckPage } from './notes.ts';
import { download } from './settings.ts';
import { menu } from './menu.ts';
const SAMPLES = import.meta.glob('../../tests/notes/*.txt', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>;
export function maker() {
  const text = h('textarea', { rows: '9', 'aria-label': 'Notes' }), level = h('select', { 'aria-label': 'Level' }, h('option', { value: '' }, 'Let the AI pick'), LEARNERS.map((l) => h('option', { value: l.id }, l.name))), log = h('pre', { class: 'small', style: 'white-space:pre-wrap;margin:0', tabindex: '0', 'aria-label': 'What happened' }), out = h('div', { class: 'col' }); let stop: AbortController | null = null;
  const run = async () => {
    if (!S.ai) return connect(); if (text.value.trim().length < 40) { log.textContent = 'Paste some notes or pick a sample.'; return; } stop?.abort(); stop = new AbortController(); log.textContent = ''; fill(out); const line = (s: string) => { log.textContent += s + '\n'; }, notes = text.value;
    try { report(await makeDeck({ ...S.ai }, notes, { level: level.value || undefined, signal: stop.signal, log: line, onStep: (s) => line(`[${Math.round((s.done / s.total) * 100)}%] ${s.say}`) }), notes); } catch (e) { line('Stopped: ' + (e as Error).message); }
  };
  const report = (r: Made, notes: string) => {
    const d = r.deck; if (!d) { fill(out, h('p', { class: 'gold' }, 'No deck. ' + (r.problem ?? ''))); return; } d.notesText = notes; const mains = d.questions.filter((q) => !q.twinOf);
    fill(out, h('p', { class: 'qtext' }, `${mains.length} of ${r.tried} questions passed every check, with ${d.questions.length - mains.length} twins, in ${Math.round(r.seconds)} seconds. ${r.retried} needed a second try.`), h('div', { class: 'row' }, btn('Save the deck file', () => download(`${d.title.replace(/[^\w -]/g, '').slice(0, 40) || 'deck'}.json`, JSON.stringify(d, null, 1)), 'main'), btn('Use it in the game', () => deckPage(addDeck(d)))),
      r.dropped.length > 0 && h('ul', null, r.dropped.map((x) => h('li', null, `${x.ask}: ${WHY_TEXT[x.why]}`))),
      h('ol', { class: 'col' }, d.questions.map((q) => h('li', null, h('b', null, `${q.level}, ${q.kind}${q.twinOf ? ', twin' : ''}: `), ...rich(q.ask), ' ', h('b', { class: 'mint' }, q.answer), h('div', { class: 'small dim' }, `Checks: ${checkQuestion(q, d.lesson.cards.length, notes, true) ?? 'all passed'}. Line: ${q.source}. Clues: ${q.clues.join(' / ')}. ${q.seconds} s${q.check ? `. Worked out by code from ${q.check.of}` : ''}`)))));
  };
  show('maker', h('main', { class: 'page' }, h('div', { class: 'top' }, btn('Menu', () => { location.hash = ''; menu(); }, 'ghost'), h('h1', null, 'Deck maker')), h('div', { class: 'panel col' }, h('p', null, S.ai ? `Using ${S.ai.model} on this computer.` : 'No AI connected yet.'), h('div', { class: 'row' }, Object.entries(SAMPLES).map(([k, get]) => btn(k.replace(/^.*\/|\.txt$/g, ''), async () => { text.value = await get(); }, 'small'))), text, level, h('div', { class: 'row' }, btn(S.ai ? 'Make the deck' : 'Connect my AI', run, 'main'), btn('Cancel', () => stop?.abort(), 'ghost'))), h('div', { class: 'panel col' }, log, out)), { scene: 'dock', tune: 'off', title: 'Deck maker', leave: () => stop?.abort() });
}
