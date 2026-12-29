// Use my notes: paste them, then play now, ask an AI on this computer, or use any AI chat.
import { crewPic, img, looks, screen, show } from '../app.ts';
import { btn, fill, h, rich, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep } from '../save.ts';
import { LEARNERS, type Learner } from '../tuning.ts';
import { playNow, tidy } from '../playnow.ts';
import { readDeck, WHY_TEXT, type Report } from '../check.ts';
import { AiError, HOSTS, explain, fit, goodUrl, makeDeck, models, nice, replace, request, whyWords, type AI, type Made } from '../ai.ts';
import { ideaKey, ideaState } from '../learn.ts';
import { TOPICS } from '../topics/index.ts';
import { download, extraSettings, settings } from './settings.ts';
import { aiHook } from './raceview.ts';
import { pickRow } from './lobby.ts';
import { extra, menu, openTopic, play } from './menu.ts';
import { fx } from '../audio.ts';
import { placePic } from './pics.ts';
import { remembered } from './sky.ts';
import type { Deck, Question } from '../types.ts';

const draft = { text: '', level: '' as '' | Learner }, MAX = 60000;
export const extraNotes: { scan?: () => void; files?: (f: File[]) => void; more?: (notes: () => string, level: () => string) => HTMLElement | null } = {};
const top = (title: string, back: () => void = menu, label = T('Menu')) => h('div', { class: 'top' }, btn(label, back, 'ghost'), h('h1', null, title));
const hash = (s: string) => { let a = 5381; for (const c of s) a = ((a * 33) ^ c.charCodeAt(0)) >>> 0; return a.toString(36); };
export const isMine = (id: string) => id in S.decks;
/** Keeps a deck on this device, up to 30 of them. */
/** Keeps 30 decks. Ones from friends' links have their own names and go first, so a link can never replace or push out a deck you made. */
/** A deck takes its stars with it. */
const dropDeck = (id: string) => { delete S.decks[id]; for (const k of Object.keys(S.stars)) if (k.startsWith(id + '#')) delete S.stars[k]; };
export function addDeck(d: Deck, fromLink = false): string { const id = (fromLink ? 'f' : 'n') + hash(JSON.stringify([d.title, d.lesson, d.questions])); S.decks[id] = d; const ids = Object.keys(S.decks).filter((x) => x !== id).sort((a, b) => Number(b[0] === 'f') - Number(a[0] === 'f')); for (const x of ids.slice(0, Math.max(0, ids.length - 29))) if (!fromLink || x[0] === 'f') dropDeck(x); keep(); return id; }
const aiNow = (): AI | null => (S.ai && goodUrl(S.ai.url) && fit(S.ai.model) ? { ...S.ai } : null);

export const addNotes = (t: string) => { draft.text = (draft.text.trim() ? draft.text.trimEnd() + '\n' : '') + t.slice(0, MAX); };
/** Notes to a race in one step: names it, builds the lesson and questions, and picks it in the lobby. Says why when it can't. */
export function raceFrom(text: string): string { const m = playNow(text); if (!m.deck) return m.say; const id = addDeck(m.deck); if (m.quick) S.set.quick = true; S.pick = id; keep(); draft.text = ''; fx('level'); menu(); toast(T('{t} is ready: {n} questions. Press Play.', { t: m.deck.title, n: m.deck.questions.filter((q) => !q.twinOf).length }), 5000); return ''; }
export function notes() {
  const box = h('textarea', { rows: '11', maxlength: String(MAX), 'aria-label': T('My notes'), placeholder: T('Paste your notes here. Messy is fine.\n\nShort lines work best, like\nMitochondria: release energy from sugar'), oninput: () => count() }); box.value = draft.text;
  const found = h('p', { class: 'small', role: 'status' }), out = h('div'); let timer = 0;
  const look = () => { draft.text = box.value; const m = playNow(box.value); found.textContent = !box.value.trim() ? T('Nothing leaves this device unless you copy it.') : m.facts >= 3 ? T('I found {n} facts I can ask about.', { n: m.facts }) : m.say; found.className = m.facts >= 3 ? 'small mint' : 'small dim'; };
  const count = () => { clearTimeout(timer); timer = setTimeout(look, 350) as unknown as number; };
  const file = h('input', { type: 'file', multiple: true, accept: '.pdf,.docx,.pptx,.txt,.md,.markdown,.json,image/*,text/plain,text/markdown,application/pdf', class: 'sr', tabindex: '-1', 'aria-label': T('Open a notes file'), onchange: async () => { const f = [...file.files ?? []]; file.value = ''; if (f.length === 1 && f[0].size < 2e6 && !f[0].type.startsWith('image/')) { const t = await f[0].text(); if (/^\s*\{/.test(t)) { const r = readDeck(t); if (r.deck) return deckPage(addDeck(r.deck), r); } } extraNotes.files?.(f); } });
  const level = h('select', { 'aria-label': T('Who is it for?'), onchange: () => { draft.level = level.value as typeof draft.level; } }, h('option', { value: '' }, T('Let the AI suggest a level')), LEARNERS.map((l) => h('option', { value: l.id }, T(l.name)))); level.value = draft.level;
  const need = () => { look(); if (tidy(box.value).trim().length >= 40) return true; toast(T('Paste a few lines of notes first.')); box.focus(); return false; };
  const now = () => { look(); const no = raceFrom(box.value); if (no) { fill(out, h('div', { class: 'panel row' }, img(crewPic(2, 3), 'pix', 42, 42), h('p', { class: 'grow' }, no), btn(T('See ready topics'), play, ''))); say(no); } };
  const way = (cls: string, title: string, text: string, ...acts: (Node | null | false)[]) => h('section', { class: `panel col way ${cls}` }, h('h2', null, title), h('p', { class: 'grow' }, text), h('div', { class: 'row' }, acts));
  const ai = aiNow(), el = h('main', { class: 'page notes' }, top(T('Add notes')),
    h('div', { class: 'grab' }, btn([img(placePic('scan'), 'pix', 65, 65), h('b', null, T('Scan with my camera')), h('span', null, T('Handwriting is fine'))], () => extraNotes.scan?.(), 'main'), btn([img(placePic('notes'), 'pix', 65, 65), h('b', null, T('Open a file')), h('span', null, T('PDF, Word, slides or photos'))], () => file.click(), ''), file),
    h('div', { class: 'panel col paper' }, box, h('div', { class: 'row' }, h('div', { class: 'grow' }, found), btn(T('Clear'), () => { box.value = ''; look(); box.focus(); }, 'small ghost'))), out,
    h('div', { class: 'ways' },
      way('first', T('Play now'), T('No AI. I ask only what your notes say, in their own words.'), btn(T('Play now'), now, 'main big')),
      way('', T('Make a real lesson'), ai ? T('{m} writes a lesson and questions on your own computer. It takes a few minutes, and code checks every question.', { m: nice(ai.model) }) : T('An AI on your own computer can write the lesson and questions. Free, and your notes stay with you.'), ai ? btn(T('Make my lesson'), () => { if (need()) making(ai, tidy(box.value), draft.level); }, 'big') : btn(T('Connect my AI'), connect, 'big')),
      way('', T('Use any AI chat'), T('Copy a request, paste it in the AI chat you already use, then bring the reply back.'), btn(T('Copy and paste'), () => { draft.text = box.value; paste(); }, 'big'))),
    extraNotes.more?.(() => tidy(box.value), () => draft.level),
    h('label', { class: 'panel row' }, h('span', null, T('Who is the AI lesson for?')), level));
  look(); show('notes', el, { scene: 'dock', tune: 'dock', title: T('Add notes') });
}
/** After any AI wrote a deck: keep it, or say plainly why not. */
export function finish(r: Report, notes: string) {
  if (r.deck) { r.deck.notesText ||= notes; if (r.deck.level) S.set.learner = r.deck.level as Learner; return deckPage(addDeck(r.deck), r); }
  const why = r.problem === 'nojson' ? T('I could not find a lesson in that reply. The AI may have answered with plain words.') : r.problem === 'nolesson' ? T('The reply came without a full lesson.') : T('None of its questions passed the checks.');
  show('notes', h('main', { class: 'page', style: 'max-width:760px' }, top(T('That one didn\'t work'), notes_), h('div', { class: 'panel col' }, h('p', null, why), r.dropped.length > 0 && h('p', { class: 'dim' }, T('Left out: {n}. Why: {w}.', { n: r.dropped.length, w: whyWords(r) })), h('p', null, T('Your notes are still here. Try once more, or play now without an AI.')), h('div', { class: 'row' }, btn(T('Back to my notes'), notes_, 'main'), btn(T('Copy and paste'), paste)))), { scene: 'dock', title: why });
}
const notes_ = () => notes();
function making(ai: AI, text: string, level: string) {
  const stop = new AbortController(), bar = h('i'), what = h('p', { class: 'qtext', role: 'status' }, T('Reading your notes')), t0 = Date.now(), left = h('p', { class: 'small dim' }), list = h('ol', { class: 'didsteps small dim' }); let last = '';
  const el = h('main', { class: 'page', style: 'max-width:760px' }, h('h1', null, T('Writing your lesson')), h('div', { class: 'panel col' }, h('div', { class: 'row', style: 'flex-wrap:nowrap' }, img(crewPic(4, 4), 'pix bob', 56, 56), h('div', { class: 'grow' }, what, left)), h('div', { class: 'meter', 'aria-hidden': 'true' }, bar), list, h('div', { class: 'row' }, btn(T('Cancel'), () => { stop.abort(); notes(); }, 'ghost'))));
  show('making', el, { scene: 'dock', tune: 'dock', title: T('Writing your lesson'), leave: () => stop.abort() });
  makeDeck(ai, text, { level: level || undefined, signal: stop.signal, onStep: (s) => { if (stop.signal.aborted) return; const f = Math.min(1, s.done / s.total), secs = (Date.now() - t0) / 1000; bar.style.width = `${Math.max(3, f * 100)}%`; if (s.say !== last) { if (last) list.append(h('li', null, T(last))); last = s.say; what.textContent = T(s.say); } left.textContent = f > 0.15 ? T('About {n} more minutes. Code checks every question.', { n: Math.max(1, Math.round((secs / f - secs) / 60)) }) : T('This takes a few minutes. Code checks every question.'); } })
    .then((r: Made) => { if (!stop.signal.aborted) { fx('level'); finish(r, text); } }, (e) => { if (!stop.signal.aborted) trouble(e, ai); });
}
/** A plain reason and other ways on, never a raw error. */
function trouble(e: unknown, ai: Pick<AI, 'url' | 'kind'>) {
  const code = e instanceof AiError ? e.code : 'busy', text = e instanceof AiError ? T(e.message) : T('Something stopped the AI part way.');
  show('trouble', h('main', { class: 'page', style: 'max-width:760px' }, top(T('The AI didn\'t answer'), notes_, T('Back')), h('div', { class: 'panel col' }, h('p', { class: 'qtext' }, text), fixes(code, ai), h('div', { class: 'row' }, btn(T('Try the connection again'), connect, 'main'), btn(T('Copy and paste'), paste), btn(T('Play now without AI'), notes_)))), { scene: 'dock', title: text });
}
const here = () => location.origin;
function fixes(code: string, ai: Pick<AI, 'url' | 'kind'>): HTMLElement {
  const li = (...k: (string | Node)[]) => h('li', null, k), local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (code === 'model') return h('ul', null, li(T('Open your AI app and check which models it has.')));
  if (code === 'busy') return h('ul', null, li(T('The model may be too big for this computer. A smaller one is fine.')), li(T('Close other heavy programs, then try again.')));
  return h('ul', { class: 'col', style: 'gap:.4rem;margin:0;padding-left:1.3rem' }, li(ai.kind === 'ollama' ? T('Check that Ollama is open.') : T('Check that the app is open and a local model is loaded in it.')),
    !local ? li(T('Your browser may ask if this page can reach apps on your device. Choose Allow. If you said no before, change it in the site settings beside the address.')) : '',
    !local && ai.kind === 'ollama' ? li(T('Ollama only answers pages it knows. Add this exact address as the Windows user variable OLLAMA_ORIGINS, then restart Ollama: '), h('code', null, here())) : '', !local ? li(T('Safari may block this completely. Chrome or Edge works best.')) : '');
}
export function connect() {
  const out = h('div', { class: 'col' }), own = h('input', { type: 'text', inputmode: 'url', placeholder: 'http://localhost:1234', 'aria-label': T('Address of my AI app'), autocomplete: 'off', spellcheck: 'false' });
  const go = async (kind: AI['kind'], raw: string, name: string) => {
    const url = goodUrl(raw.trim()); if (!url) return void fill(out, h('p', null, T('That address doesn\'t look right. It should start with http://localhost.'))); fill(out, h('p', { role: 'status' }, T('Looking for {n}...', { n: name })));
    try {
      const list = await models({ kind, url }, AbortSignal.timeout(20000)); if (!list.length) { const t = T('{n} answered, but it has no model I can use yet. Load one, like qwen3.5:9b, and try again.', { n: name }); fill(out, h('p', null, t)); return say(t); }
      const pick = h('select', { 'aria-label': T('Model') }, list.map((m) => h('option', { value: m }, nice(m)))); fx('level'); say(T('{n} answered.', { n: name }));
      fill(out, h('p', { class: 'mint' }, T('{n} answered.', { n: name })), h('label', null, T('Pick a model'), pick), h('div', { class: 'row' }, btn(T('Use this one'), () => { S.ai = { kind, url, model: pick.value }; keep(); toast(T('Connected to {m}.', { m: nice(pick.value) })); if (draft.text.trim()) notes(); else settings(); }, 'main'))); pick.focus();
    } catch (e) { const er = e instanceof AiError ? e : new AiError('off', 'Nothing answered. Is the AI app open on this computer?'); fill(out, h('p', { class: 'qtext' }, T(er.message)), fixes(er.code, { kind, url }), h('p', { class: 'dim' }, T('You can still play now without an AI, or copy and paste with any AI chat.')), h('div', { class: 'row' }, btn(T('Copy and paste'), paste, 'small'), btn(T('Use my notes'), notes, 'small'))); say(T(er.message)); }
  };
  show('connect', h('main', { class: 'page', style: 'max-width:820px' }, top(T('Connect my AI'), settings, T('Back')),
    h('div', { class: 'panel col' }, h('p', null, T('This uses an AI app that is already on this computer. It writes lessons and questions and explains wrong guesses. It never decides if you are right.')), h('p', { class: 'dim' }, T('When you press a button, your browser may ask if this page can reach apps on your device. That is only for this.')),
      h('div', { class: 'row' }, btn(T('Connect MoonlightC'), () => go('openai', HOSTS.moonlight.url, 'MoonlightC'), 'main big'), btn(T('Connect Ollama'), () => go('ollama', HOSTS.ollama.url, 'Ollama'), 'big')), h('p', { class: 'small dim' }, T('MoonlightC answers while a local model is loaded in it.')),
      h('details', null, h('summary', null, T('Another app on this computer')), h('div', { class: 'row', style: 'flex-wrap:nowrap' }, own, btn(T('Connect'), () => go('openai', own.value, T('Your app')), '')))), h('div', { class: 'panel col', 'aria-live': 'polite' }, out.childNodes.length ? out : (fill(out, h('p', { class: 'dim' }, S.ai ? T('Connected now: {m}.', { m: nice(S.ai.model) }) : T('Nothing connected yet.')), S.ai && btn(T('Disconnect'), () => { S.ai = null; keep(); connect(); }, 'small ghost')), out))), { scene: 'dock', title: T('Connect my AI') });
}
export function paste(had: string[] = [], old?: Deck) {
  const text = old?.notesText ?? tidy(draft.text), req = request(text, draft.level, had), area = h('textarea', { rows: '4', readonly: true, 'aria-label': T('The request') }), reply = h('textarea', { rows: '6', 'aria-label': T('The AI\'s reply'), placeholder: T('Paste the whole reply here. Extra words around it are fine.') }), out = h('p', { role: 'status', class: 'gold' }); area.value = req;
  const copy = btn(T('Copy the request'), async () => { try { await navigator.clipboard.writeText(req); } catch { area.select(); document.execCommand('copy'); } copy.replaceChildren(T('Copied')); say(T('Copied')); setTimeout(() => copy.replaceChildren(T('Copy the request')), 1800); }, 'main');
  const read = () => { const v = reply.value; if (v.trim().length < 20) { out.textContent = T('Paste the reply first.'); return reply.focus(); } const r = readDeck(v, text || undefined); if (r.deck && old) { r.deck.questions = [...old.questions, ...r.deck.questions.map((q, i) => ({ ...q, id: `m${old.questions.length + i}`, twinOf: undefined }))]; r.deck.lesson = old.lesson; r.deck.title = old.title; } if (r.deck && !text && r.deck.notesText) return readBack(r); finish(r, text); };
  show('paste', h('main', { class: 'page', style: 'max-width:820px' }, top(T('Use any AI chat'), notes_, T('Back')),
    h('section', { class: 'panel col' }, h('h2', null, T('1. Copy the request')), h('p', null, text ? T('It has your notes inside. Paste it into the AI chat you use.') : T('No notes yet, so attach a photo of them in the AI chat, next to this request.')), area, h('div', { class: 'row' }, copy)),
    h('section', { class: 'panel col' }, h('h2', null, T('2. Paste the reply back')), reply, h('div', { class: 'row' }, btn(T('Check it and build my race'), read, 'main'), out), h('p', { class: 'small dim' }, T('Code checks every question. Ones that fail are left out.')))), { scene: 'dock', title: T('Use any AI chat') });
}
/** For a photo read by an AI: the player confirms the words first. */
function readBack(r: Report) {
  const t = h('textarea', { rows: '10', 'aria-label': T('What the AI read') }); t.value = r.deck!.notesText ?? '';
  show('readback', h('main', { class: 'page', style: 'max-width:760px' }, top(T('Did it read your photo right?'), notes_, T('Back')), h('div', { class: 'panel col' }, h('p', null, T('This is what the AI read. Compare it with your page and fix any mistakes. Questions built on a line you change are left out.')), t, h('div', { class: 'row' }, btn(T('Looks right'), () => { const d = r.deck!; finish(readDeck(JSON.stringify({ ...d, notesText: t.value }), t.value), t.value); }, 'main')))), { scene: 'dock', title: T('Did it read your photo right?') });
}
/** What was made, what was left out, and the way into the lesson. */
export function deckPage(id: string, r?: Report) {
  const d = S.decks[id]; if (!d) return play(); const mains = d.questions.filter((q) => !q.twinOf), n = (l: string) => mains.filter((q) => q.level === l).length;
  show('deck', h('main', { class: 'page', style: 'max-width:820px' }, top(d.title, play, T('Topics')), h('div', { class: 'panel col' },
    h('p', { class: 'qtext' }, T('{n} questions are ready.', { n: mains.length })), h('p', { class: 'dim' }, [n('easy') && T('{n} gentle', { n: n('easy') }), n('medium') && T('{n} medium', { n: n('medium') }), n('hard') && T('{n} hard', { n: n('hard') }), n('wormhole') && T('{n} Wormhole', { n: n('wormhole') })].filter(Boolean).join(', ') + '. ' + T('Level: {l}.', { l: T(LEARNERS.find((l) => l.id === d.level)?.name ?? 'Middle school') })),
    r && r.dropped.length > 0 && h('p', null, T('I left out {n} that failed a check: {w}.', { n: r.dropped.length, w: [...new Set(r.dropped.map((x) => T(WHY_TEXT[x.why])))].slice(0, 3).join(', ') })), r?.cut && h('p', { class: 'gold' }, T('The reply was cut off, so I kept every complete question.')),
    !d.plain && h('p', { class: 'small dim' }, T('Made with an AI, so it can be wrong. The checks can\'t prove a question is right. Look it over before you share it.')),
    h('div', { class: 'row' }, btn(T('Learn it, then fly'), () => openTopic(id, d.title, d), 'main big'), btn(T('Look it over'), () => lookOver(id), 'big')),
    h('div', { class: 'row' }, !d.plain && (r?.cut || mains.length < 14) && btn(T('Copy a request for more'), () => paste(mains.map((q) => q.ask), d), 'small ghost'), btn(T('Save as a file'), () => download(`${d.title.replace(/[^\w -]/g, '').slice(0, 40) || 'deck'}.json`, JSON.stringify(d, null, 1)), 'small ghost'), btn(T('Remove it'), () => { dropDeck(id); keep(); toast(T('Removed.')); play(); }, 'small ghost')))), { scene: 'dock', tune: 'dock', title: d.title });
}
/** Every question with its note line. Answers stay folded, and friends are told how many were opened. */
export function lookOver(id: string) {
  const d = S.decks[id]; if (!d) return play(); const opened = new Set<string>(), tally = h('p', { class: 'small dim', role: 'status' }), qs = d.questions.filter((q) => !q.twinOf), draw = () => { tally.textContent = T('Answers opened: {a} of {b}. Friends will see this number.', { a: Math.max(d.looked ?? 0, opened.size), b: qs.length }); };
  const row = (q: Question, i: number) => { const li = h('li', { class: 'panel col', style: 'gap:.4rem' }, h('div', { class: 'row', style: 'justify-content:space-between' }, h('b', { class: 'cyan' }, `${i + 1}. ${T(q.level[0].toUpperCase() + q.level.slice(1))}`), btn(T('This question is wrong'), () => { d.questions = d.questions.filter((x) => x.id !== q.id && x.twinOf !== q.id); keep(); li.remove(); toast(T('Left out.')); }, 'small ghost')), h('p', null, ...rich(q.ask)), h('p', { class: 'small dim' }, T('From the notes: '), h('q', null, ...rich(q.source))),
    h('details', { ontoggle: (e: Event) => { if ((e.target as HTMLDetailsElement).open) { opened.add(q.id); d.looked = Math.max(d.looked ?? 0, opened.size); keep(); draw(); } } }, h('summary', null, T('Show the answer')), h('p', null, h('b', null, ...rich(q.kind === 'expression' ? `[[${q.answer}]]` : q.answer)), '. ', ...rich(q.why)), h('p', { class: 'small dim' }, T('Clues: '), ...rich(q.clues.join(' / '))), q.choices && h('p', { class: 'small dim' }, T('Choices: '), ...rich(q.choices.join(' / '))))); return li; };
  draw(); show('look', h('main', { class: 'page', style: 'max-width:820px' }, top(T('Look it over'), () => deckPage(id), T('Back')), h('div', { class: 'panel col', style: 'gap:.3rem' }, h('p', null, T('These checks catch many mistakes, but they cannot prove a question is right. Read each one next to its line from the notes.')), tally), h('ol', { class: 'col', style: 'list-style:none;margin:0;padding:0' }, qs.map(row))), { scene: 'dock', title: T('Look it over') });
}
/** Everything the game worked out about this player, in plain words, with a reset. */
export function learned() {
  const names: [string, Deck][] = [...TOPICS.map((t) => [t.id, t.deck] as [string, Deck]), ...Object.entries(S.decks)], word = { new: T('new'), shaky: T('shaky'), solid: T('solid') }, cls = { new: '', shaky: 'gold', solid: 'mint' };
  const seen = names.filter(([id, d]) => d.lesson.cards.some((_, i) => S.ideas[ideaKey(id, i)])), pace = Object.entries(S.pace), kinds: Record<string, string> = { number: T('typed numbers'), text: T('typed words'), choice: T('choices'), expression: T('typed math') }; let sure = false;
  const wipe = btn(T('Forget all of this'), () => { if (!sure) { sure = true; wipe.replaceChildren(T('Press again to forget it')); return; } S.ideas = {}; S.stars = {}; S.recall = { right: 0, tries: 0 }; S.pace = {}; S.review = []; S.retired = []; keep(); toast(T('Forgotten.')); learned(); }, 'small ghost');
  show('learned', h('main', { class: 'page', style: 'max-width:900px' }, top(T('What I\'ve learned about you'), settings, T('Back')),
    h('div', { class: 'panel col', style: 'gap:.4rem' }, h('p', null, T('This is a few clear rules, not a trained model. It stays on this device.')), h('p', { class: 'small dim' }, T('Solid means mostly right on the first try with little help. Your next race takes mostly shaky ideas, some new ones and a few solid ones.'))),
    seen.length ? h('div', { class: 'cards' }, seen.map(([id, d]) => h('section', { class: 'panel col', style: 'gap:.4rem' }, h('h2', null, d.title), h('ul', { class: 'col', style: 'gap:.35rem;list-style:none;margin:0;padding:0' }, d.lesson.cards.map((c, i) => { const st = ideaState(S.ideas[ideaKey(id, i)]); return h('li', { class: 'row', style: 'flex-wrap:nowrap;justify-content:space-between' }, h('span', { class: 'cap' }, c.name), h('span', { class: `tag ${cls[st]}` }, word[st])); }))))) : h('div', { class: 'panel row' }, img(crewPic(5, 3), 'pix', 42, 42), h('p', { class: 'grow' }, T('Nothing yet. Fly a race and come back.')), btn(T('Pick a topic'), play)),
    remembered(),
    h('div', { class: 'two' }, h('section', { class: 'panel col' }, h('h2', null, T('Your pace')), pace.length ? h('ul', { style: 'margin:0;padding-left:1.2rem' }, pace.map(([k, v]) => h('li', null, `${kinds[k] ?? k}: `, v < 0.8 ? T('quicker than the typical time I use') : v < 1.6 ? T('about the typical time I use') : T('you like time to think')))) : h('p', { class: 'dim' }, T('Not enough races yet.'))),
      h('section', { class: 'panel col' }, h('h2', null, T('Coming back later')), h('p', null, S.review.length ? T('Missed questions waiting to return: {n}. They come back after 1, 3, 7 and 14 days.', { n: S.review.length }) : T('No missed questions are waiting.')), S.retired.length > 0 && h('p', null, T('Marked wrong, so they stay away: {n}.', { n: S.retired.length })))),
    h('div', { class: 'row' }, wipe)), { scene: 'dock', title: T('What I\'ve learned about you') });
}
/** Plugs these screens into the menu, Settings and the race. */
export function plugNotes() {
  extra.notes = notes; extra.deck = (id) => deckPage(id); extraSettings.ai = connect; extraSettings.learned = learned;
  aiHook.explain = (ctl, guess) => { const ai = aiNow(); if (!ai) return null; const q = ctl.q, b = btn(T('Explain it another way'), async () => { b.disabled = true; b.replaceChildren(T('Thinking...')); ctl.hold('ai', true); let t = ''; try { t = await explain(ai, q, guess, ctl.s.learner, AbortSignal.timeout(30000)); } catch { /* said below */ } ctl.hold('ai', false); if (!t) { b.replaceChildren(T('Your AI didn\'t answer. The clue above still helps.')); return; } const box = h('span', { class: 'aisay' }, t, h('small', { class: 'dim' }, ' ' + T('AI explanation, can be wrong.'))); b.replaceWith(box); say(t); }, 'small ghost'); return b; };
  aiHook.flagged = (topic, q) => { const ai = aiNow(), d = S.decks[topic]; if (!ai || !d || d.plain) return; replace(ai, d, q, AbortSignal.timeout(90000)).then((n) => { if (!n || !S.decks[topic]) return; S.decks[topic].questions.push(n); keep(); if (screen !== 'race') toast(T('Your AI wrote a new question to replace the one you marked.')); }, () => { /* the race goes on without it */ }); };
  void looks;
}
