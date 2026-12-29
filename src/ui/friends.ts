// Friends: a race travels inside a link. Runs come back as short codes. No server, no accounts, no waiting.
import { crewPic, img, shipPic, show } from '../app.ts';
import { add, btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep, meet, type Pal, type PastRace, type Run } from '../save.ts';
import { DISCORD, partyCode, fileFor, linkFor, pack, readRun, runCode, unpack, type Shared } from '../link.ts';
import { DIFFICULTY, zoneSaid } from '../tuning.ts';
import { TOPICS, topicById } from '../topics/index.ts';
import { highlight, type Trip } from '../learn.ts';
import { extra, menu, tripFor } from './menu.ts';
import { extraResults } from './results.ts';
import { lobby, shownBest } from './lobby.ts';
import { lesson } from './lesson.ts';
import { addDeck } from './notes.ts';
import { download } from './settings.ts';
import { fx } from '../audio.ts';
const ready = (id: string) => topicById(id)?.deck, top = (t: string, back = menu, l = T('Menu')) => h('div', { class: 'top' }, btn(l, back, 'ghost'), h('h1', null, t));
const sharedOf = (r: PastRace): Shared => ({ room: r.id, topic: r.topic, title: r.title, deck: r.deck ?? S.decks[r.topic], diff: r.diff, learner: r.learner, clock: r.clock, quick: r.quick, seed: r.seed, order: r.order, worm: r.worm, runs: [...r.runs.slice(0, r.mine), ...r.runs.slice(r.mine + 1), ...r.runs.slice(r.mine, r.mine + 1)], looked: r.looked, from: S.name || undefined, live: r.live });
export async function copyText(b: HTMLButtonElement, text: string, box?: HTMLTextAreaElement | HTMLInputElement) { const was = b.textContent!; try { await navigator.clipboard.writeText(text); } catch { box?.select(); document.execCommand('copy'); } b.textContent = T('Copied'); say(T('Copied')); fx('coin'); setTimeout(() => { b.textContent = was; }, 1800); }
/** The link, then a smaller link, then a file: always one that works. */
export const extraFriends: { live?: (again: () => void) => HTMLElement; inParty?: (name: string) => boolean; block?: (name: string) => void } = {};
export function sender(r: PastRace): HTMLElement {
  const el = h('div', { class: 'col' }), draw = async () => {
    try {
      const s = sharedOf(r); let link = linkFor(await pack(s, ready)), small = false; if (link.length > DISCORD) { const t = linkFor(await pack(s, ready, true)); small = t.length < link.length; if (small) link = t; } const long = link.length > DISCORD;
      const box = h('input', { type: 'text', readonly: true, 'aria-label': T('The link'), value: link }); box.value = link; const copy = btn(T('Copy the link'), () => copyText(copy, link, box), long ? '' : 'main'), file = btn(T('Save a race file'), () => download(`${r.title.replace(/[^\w -]/g, '').slice(0, 30) || 'race'}.txt`, fileFor(r.title, link), 'text/plain'), long ? 'main' : 'ghost');
      fill(el, box, h('div', { class: 'row' }, copy, long && file, 'share' in navigator && !long && btn(T('Share'), () => { navigator.share({ title: 'WarpStudy', text: T('Race me on {t}', { t: r.title }), url: link }).catch(() => {}); }, '')), long ? h('p', { class: 'small' }, T('This race has a lot of words, so the link is {n} characters. Some chat apps cut links that long. The file always works.', { n: link.length })) : small ? h('p', { class: 'small dim' }, T('Made shorter: only this race\'s questions.')) : null, h('p', { class: 'small dim' }, !ready(r.topic) && !small ? T('Anyone with this link can read these questions and the notes they came from.') : T('Anyone with this link can read these questions.')));
    } catch { fill(el, h('p', null, T('I could not make a link for this race. The questions it used are gone.'))); }
  }; void draw(); return el;
}
const nick = (then: () => void) => S.name ? null : h('label', null, T('Put a nickname on your ship. Don\'t use your real name.'), h('input', { type: 'text', maxlength: '16', autocomplete: 'off', placeholder: T('Silly is good, like Captain Noodle'), onchange: (e: Event) => { S.name = (e.target as HTMLInputElement).value.trim().slice(0, 16); const r = S.past[0]; if (r && S.name) r.runs[r.mine].name = S.name; keep(); then(); } }));
const addRun = (r: PastRace, run: Run) => { meet(run.name, run.eq); const i = r.runs.findIndex((x, k) => k !== r.mine && x.name === run.name); if (i >= 0) r.runs[i] = run; else r.runs.push(run); if (r.runs.length > 9) { const cut = r.mine === 0 ? 1 : 0; r.runs.splice(cut, 1); if (cut < r.mine) r.mine--; } keep(); };
/** Finds the race a run code belongs to and puts the ship on it. */
function takeCode(text: string): string | PastRace { const c = readRun(text); if (!c.ok) return T(c.say); const r = S.past.find((x) => x.id === c.room); if (!r) return T('That run is from a race that isn\'t on this device. Open it where you sent the race from.'); if (c.run.d.length !== r.n && c.run.d.length !== r.n + 1) return T('That run doesn\'t match this race.'); addRun(r, c.run); fx('cheer'); return r; }
function board(r: PastRace): HTMLElement {
  const rows = r.runs.map((x, i) => ({ x, i, d: shownBest(x.d.at(-1) ?? 0, r.n) })).sort((a, b) => b.d - a.d);
  return h('table', { class: 'table' }, h('tbody', null, rows.map(({ x, i, d }) => h('tr', null, h('td', null, img(shipPic(x.eq, 66, 40), 'pix')), h('td', null, h('b', null, x.name), ' ', h('span', { class: 'tag' }, i === r.mine ? T('you') : T('recorded')), x.own && h('span', { class: 'tag' }, T('own clock')), h('div', { class: 'small dim' }, T(highlight(x, r.n)))), h('td', { class: 'num' }, h('b', { class: 'gold' }, String(d)), h('div', { class: 'small dim' }, T(zoneSaid(d))))))));
}
export function tripOf(s: Shared, topic: string): Trip { return { ...tripFor(topic, s.title, s.deck!), quick: s.quick, runs: s.runs, friends: true, host: { clock: s.clock, diff: s.diff, learner: s.learner, order: s.order, worm: s.worm, seed: s.seed }, from: s.from ?? s.runs.at(-1)?.name, looked: s.looked, room: s.room, live: s.live }; }
/** Hands this same race to the next person on this device. */
function passOn(r: PastRace) {
  const s = sharedOf(r); s.deck ??= ready(r.topic); if (!s.deck) return toast(T('The questions from that race are gone.')); const name = h('input', { type: 'text', maxlength: '16', autocomplete: 'off', placeholder: T('Silly is good, like Captain Noodle'), 'aria-label': T('Nickname for the next player') });
  const go = () => { S.name = name.value.trim().slice(0, 16) || T('Next pilot'); keep(); const t = tripOf(s, r.topic); t.runs = r.runs.slice(-6); t.from = undefined; lesson(t); };
  show('pass', h('main', { class: 'page', style: 'max-width:680px' }, top(T('Pass it on')), h('div', { class: 'panel col' }, h('p', { class: 'qtext' }, T('Hand the device over. Who\'s flying next?')), name, h('p', { class: 'small dim' }, T('Don\'t use your real name. They get the same questions and race every ship so far.')), h('div', { class: 'row' }, btn(T('Start their lesson'), go, 'main big')))), { scene: 'dock', tune: 'dock', focus: 'input', title: T('Pass it on') });
}
/** One line for whatever a friend sent: a party code, a link or a run code. Or a race file. */
function pasteBox(): HTMLElement {
  const box = h('input', { type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': T('Paste a race or a run code'), placeholder: T('Code or link'), onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter') void open(); } }), out = h('p', { role: 'status', class: 'gold small' }), file = h('input', { type: 'file', accept: '.txt,text/plain', class: 'sr', 'aria-label': T('Open a race file'), onchange: async () => { const f = file.files?.[0]; file.value = ''; if (f && f.size < 6e5) void open(await f.text()); else if (f) out.textContent = T('That is too big to be a race.'); } });
  const open = async (v = box.value) => { const p = partyCode(v); if (p) { close(); return extra.join?.(p); } if (/F1[0-9a-z]{7}/.test(v) && !/R1[0-9a-z]{7}/.test(v)) { const r = takeCode(v); if (typeof r === 'string') { out.textContent = r; return; } toast(T('{n} joined the race.', { n: r.runs.at(-1)!.name })); return friends(); } const r = await unpack(v, ready); if (!r.ok) { out.textContent = T(r.say); return; } close(); invited(r.race); };
  return h('section', { class: 'col' }, h('h2', null, T('Join with a code')), h('div', { class: 'row', style: 'flex-wrap:nowrap' }, box, btn(T('Join'), () => open(), 'main')), out, h('div', { class: 'row' }, btn(T('Open a race file'), () => file.click(), 'small ghost'), file));
}
/** People you flew with, kept on this device. There is no server, so it only knows who is here when they are in your party. */
function pals(again: () => void) {
  const here = (n: string) => !!extraFriends.inParty?.(n), set = (p: Pal, no: boolean) => { if (no) p.no = true; else delete p.no; keep(); extraFriends.block?.(p.name); fx('tap'); again(); }, list = S.pals.filter((p) => !p.no).sort((a, b) => Number(here(b.name)) - Number(here(a.name)) || b.when - a.when), out = S.pals.filter((p) => p.no);
  const row = (p: Pal, ...bs: HTMLElement[]) => h('li', { class: `pal ${here(p.name) ? 'on' : ''}` }, img(shipPic(p.eq, 66, 44), 'pix', 66, 44), h('span', { class: 'grow' }, h('b', null, p.name), h('small', null, p.no ? T('Blocked') : here(p.name) ? T('In your party') : T('Flew together {d}', { d: new Date(p.when).toLocaleDateString(S.set.lang) }))), bs);
  return h('section', { class: 'col' }, h('h2', null, T('Friends'), ' ', h('span', { class: 'dim' }, String(list.length))), list.length ? h('ul', { class: 'pals' }, list.map((p) => row(p, btn(T('Remove'), () => { S.pals = S.pals.filter((x) => x !== p); keep(); again(); }, 'small ghost', { 'aria-label': `${T('Remove')} ${p.name}` }), btn(T('Block'), () => set(p, true), 'small ghost', { 'aria-label': `${T('Block')} ${p.name}` })))) : h('p', { class: 'small dim' }, T('Fly with someone and they show up here.')),
    out.length > 0 && h('details', null, h('summary', null, T('Blocked'), ' ', String(out.length)), h('p', { class: 'small dim' }, T('You won\'t see anyone with these names, their cheers or the races they pick. Leave a party if you don\'t want them to see you.')), h('ul', { class: 'pals' }, out.map((p) => row(p, btn(T('Unblock'), () => set(p, false), 'small ghost', { 'aria-label': `${T('Unblock')} ${p.name}` }))))));
}
const pastRaces = () => [h('h2', null, T('Your last races')), ...(S.past.length ? [] : [h('p', { class: 'dim' }, T('None yet. Press Invite in the lobby to race someone.'))]), ...S.past.map((r, i) => h('details', { open: i === 0 }, h('summary', null, h('span', { class: 'grow' }, r.title), h('span', { class: 'small dim' }, T(DIFFICULTY[r.diff].name) + ', ' + new Date(r.when).toLocaleDateString(S.set.lang)), h('span', { class: 'tag' }, r.runs.length === 1 ? T('1 ship') : T('{n} ships', { n: r.runs.length }))), h('div', { class: 'col' }, board(r), sender(r), h('div', { class: 'row' }, btn(T('Pass it on'), () => passOn(r), 'small')))))];
/** The friends panel, over the lobby. */
export function friends() { menu(); party(null); }
const close = () => document.querySelector<HTMLDialogElement>('dialog.social')?.remove();
/** Slides in from the side: your party, the people you flew with, a code to join, and ways to race later. */
export function party(trip: Trip | null) {
  const old = document.querySelector('dialog.social'), top = old?.scrollTop ?? 0; old?.remove(); const past = trip && S.past.find((r) => r.topic === trip.topic), again = () => party(trip), box = h('dialog', { class: `social ${old ? 'still' : ''}`, 'aria-label': T('Friends'), onclose: () => box.remove(), onclick: (e: Event) => { if (e.target === box) box.close(); } });
  add(box, [h('div', { class: 'inside' }, h('header', null, img(shipPic(S.eq, 66, 44), 'pix', 84, 56), h('span', { class: 'grow' }, h('h1', { class: 'h2' }, T('Friends')), h('small', null, S.name || T('You'))), btn(T('Close'), () => box.close(), 'small ghost')),
    h('section', { class: 'col' }, h('h2', null, T('Your party')), extraFriends.live?.(again)), pasteBox(), pals(again),
    trip && h('section', { class: 'col' }, h('h2', null, T('Race any time')), past ? [h('p', null, T('They get the lesson, the same questions, and your ship to chase.')), sender(past), h('div', { class: 'row' }, btn(T('Pass it on'), () => { box.close(); passOn(past); }, 'small ghost'))] : h('p', { class: 'small dim' }, T('Fly {t} once. Then you get a link with your ship in it to chase.', { t: trip.title }))),
    h('section', { class: 'col' }, pastRaces()))]);
  document.body.append(box); box.showModal(); box.scrollTop = top; addEventListener('popstate', close, { once: true });
}
/** What a friend sees first: who sent it, what it is, and one button into the lesson. */
export function invited(s: Shared) {
  const by = s.runs.at(-1); if (by) meet(by.name, by.eq);
  const go = (f: (t: Trip) => void) => () => f(tripOf(s, s.topic || addDeck(s.deck!, true))), who = s.runs.at(-1)?.name ?? s.from;
  show('invited', h('main', { class: 'page', style: 'max-width:760px' }, top(who ? T('{n} wants to race you', { n: who }) : T('A race for you')), h('div', { class: 'panel col' }, h('p', { class: 'qtext' }, s.title), h('p', { class: 'dim' }, T('{n} questions, {d}. The lesson comes first, so you both know the same things.', { n: s.order.length, d: T(DIFFICULTY[s.diff].name) })),
    h('div', { class: 'row' }, s.runs.map((r) => h('div', { class: 'row stat' }, img(shipPic(r.eq, 66, 38), 'pix', 66, 38), h('b', null, r.name), h('span', { class: 'tag' }, T('recorded'))))),
    !s.topic && !s.deck!.plain && h('p', { class: 'small dim' }, T('Made with an AI, so it can be wrong. {a} of {b} answers were looked over before sending.', { a: Math.min(s.looked ?? 0, s.deck!.questions.filter((q) => !q.twinOf).length), b: s.deck!.questions.filter((q) => !q.twinOf).length })),
    h('div', { class: 'row' }, btn(T('Learn it, then race'), go(lesson), 'main big'), btn(T('I know this. Go to the race'), go(lobby), 'ghost')))), { scene: 'dock', tune: 'dock', title: who ? T('{n} wants to race you', { n: who }) : T('A race for you') });
}
export async function openLink(code: string) { const r = await unpack(code, ready); if (r.ok) return invited(r.race); show('badlink', h('main', { class: 'page', style: 'max-width:680px' }, top(T('That link didn\'t open')), h('div', { class: 'panel col' }, h('p', { class: 'qtext' }, T(r.say)), h('div', { class: 'row' }, btn(T('Pick a topic instead'), () => extra.play?.(), 'main'), btn(T('Paste a race'), friends)))), { scene: 'dock', title: T(r.say) }); }
export function plugFriends() {
  extra.friends = friends; extra.party = party;
  extraResults.share = (_, trip, out) => {
    const el = h('div', { class: 'col' }), draw = () => { const r = S.past.find((x) => x.id === trip.room); if (!r) return; const code = runCode(r.id, r.runs[r.mine] ?? out.run), box = h('input', { type: 'text', readonly: true, 'aria-label': T('Your run code') }); box.value = code; const cb = btn(T('Copy my run'), () => copyText(cb, code, box), 'main');
      const got = h('input', { type: 'text', 'aria-label': T('A friend\'s run code'), placeholder: 'F1...', autocomplete: 'off', spellcheck: 'false' }), msg = h('p', { role: 'status', class: 'gold small' }), add = () => { const x = takeCode(got.value); if (typeof x === 'string') { msg.textContent = x; return; } if (x.id === r.id) { draw(); extraResults.redraw?.(); say(T('{n} joined the race.', { n: x.runs.at(-1)!.name })); } else { toast(T('Added to {t}.', { t: x.title })); got.value = ''; } };
      fill(el, trip.from ? h('div', { class: 'col' }, h('h2', null, T('Send your run back')), h('p', null, T('Copy this short code and send it to {n}. It puts your ship in their race.', { n: trip.from })), nick(draw), box, h('div', { class: 'row' }, cb)) : h('h2', null, T('Challenge a friend')), !trip.from && h('p', null, T('They get this lesson, the same questions, and your ship to chase.')), !trip.from && nick(draw),
        trip.from ? h('details', null, h('summary', null, T('Send this race on to someone else')), sender(r)) : sender(r), r.runs.length > 1 && !trip.from && board(r),
        h('div', { class: 'row' }, btn(T('Pass it on: next player on this device'), () => passOn(r), '')), h('details', { open: r.runs.length > trip.runs.length + 1 }, h('summary', null, T('Got a run back? Add their ship')), h('div', { class: 'row', style: 'flex-wrap:nowrap' }, got, btn(T('Add'), add, '')), msg)); };
    draw(); return el;
  };
}
/** Hidden page at #record: Shawn flies each ready topic once and saves the runs for the "recorded" ship. */
export function record() {
  const runs = Object.fromEntries(TOPICS.map((t) => [t.id, S.past.filter((r) => r.topic === t.id && !r.from).map((r) => r.runs[r.mine]).filter(Boolean)])), text = JSON.stringify(Object.fromEntries(Object.entries(runs).filter(([, r]) => r.length).map(([k, r]) => [k, [5, 10, 4, 6].map((n) => r.filter((x) => x.d.length === n || x.d.length === n + 1).sort((a, b) => b.d.at(-1)! - a.d.at(-1)!)[0]).filter(Boolean).map((x) => ({ ...x, name: 'Shawn' }))])), null, 1);
  show('record', h('main', { class: 'page', style: 'max-width:820px' }, top('Beat the maker', () => { location.hash = ''; menu(); }), h('div', { class: 'panel col' }, h('p', null, 'Fly each topic for real, once as a Quick flight and once as a Full race. Your best run on this device is kept for each. Then save the file and give it to Claude Code to put in src/topics/recorded.ts.'), h('ul', { class: 'col', style: 'list-style:none;margin:0;padding:0' }, TOPICS.map((t) => h('li', { class: 'row', style: 'justify-content:space-between' }, h('span', null, `${t.deck.title}: ${runs[t.id].length} flown`), btn('Fly it', () => lobby(tripFor(t.id, t.deck.title, t.deck)), 'small')))), h('div', { class: 'row' }, btn('Save my runs', () => download('shawn-runs.json', text), 'main')), h('p', { class: 'small dim' }, 'Turn on "Save my progress" first, or the runs are gone when you close the page.'))), { scene: 'dock', title: 'Beat the maker' });
}
