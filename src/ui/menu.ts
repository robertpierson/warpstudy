import { img, shipPic, show, stage } from '../app.ts';
import { APP_NAME } from '../app-name.ts';
import { S, keep, type Equip, type Save } from '../save.ts';
import { btn, fill, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { SHELF, TOPICS, type Topic } from '../topics/index.ts';
import { lesson } from './lesson.ts';
import { extraLobby, flyThese, prep, resumeRace } from './lobby.ts';
import { settings } from './settings.ts';
import { DIFFICULTY, LEARNERS, type Difficulty, type Learner } from '../tuning.ts';
import { MISSIONS, MISSION_LOOT, MISSION_PAY, ideaKey, missionsToday, pilotLevel, topicMinutes, type Trip } from '../learn.ts';
import { fx } from '../audio.ts';
import { placePic, topicPic } from './pics.ts';
import { coins, soundButton } from './pieces.ts';
import { art } from './glow.ts';
import type { Deck } from '../types.ts';
import { eaten, mySky, skyPage, starsOf, stillKnow, takeBack } from './sky.ts';

export const tripFor = (id: string, title: string, deck: Deck): Trip => ({ topic: id, title, deck, quick: S.set.quick, runs: [], friends: false });
/** A topic you have not studied opens on its lesson. After that it opens on the launch pad. */
export function openTopic(id: string, title: string, deck: Deck) { S.pick = id; keep(); const t = tripFor(id, title, deck); if (S.lessons.includes(id)) menu(); else lesson(t); }
/** What the lobby has loaded: the notes picked last, or the newest ones. Nothing until there are notes or a sample. */
function picked(): Trip | null { const id = S.pick, deck = TOPICS.find((t) => t.id === id)?.deck ?? S.decks[id]; if (deck) return tripFor(id, deck.title, deck); const last = Object.keys(S.decks).at(-1); return last ? tripFor(last, S.decks[last].title, S.decks[last]) : null; }
export const extra: { play?: () => void; notes?: () => void; deck?: (id: string) => void; hangar?: () => void; shop?: () => void; badge?: () => Node | null; scan?: () => Node; party?: (trip: Trip | null) => void; join?: (code: string) => void; friends?: () => void } = {};
const bubbles = h('div', { style: 'position:absolute;inset:0;pointer-events:none;overflow:hidden' });
function pokeables(): HTMLElement[] {
  const k = stage.px.k, out: HTMLElement[] = [], bubble = (x: number, y: number, t: string) => { const b = h('div', { class: 'bubble' }, t); b.style.left = `${Math.min(innerWidth - 100, Math.max(100, x))}px`; b.style.top = `${y}px`; bubbles.append(b); setTimeout(() => b.remove(), 1700); say(t); };
  const hot = (x: number, y: number, w: number, hh: number, label: string, go: () => void) => h('button', { type: 'button', class: 'hot', 'aria-label': label, style: `left:${x}px;top:${y}px;width:${w}px;height:${hh}px`, onclick: go });
  const p = stage.dock.pad, sz = p.size * k; out.push(hot(p.x * k - sz * 0.42, p.y * k - sz * 0.26, sz * 0.84, sz * 0.5, T('Your ship. Poke it.'), () => { stage.pokeShip(); bubble(p.x * k, p.y * k - sz * 0.3, T('Vroom! Ready when you are.')); }));
  const r = stage.over; if (r && stage.heaven.length && r.h > 40) out.push(hot(r.x, r.y, r.w, r.h, T('Your sky'), () => skyPage()));
  return out;
}
type Tab = 'lobby' | 'hangar' | 'shop' | 'settings';
/** The bar across the top of every main page. On a phone the places sit at the bottom, under your thumb. */
export function tabs(now: Tab, purse?: HTMLElement) {
  const one = (id: Tab, name: string, f: () => void, more?: Node | null) => btn([img(art(id), '', 48, 48), h('span', null, name), more ?? null], () => { fx('tap'); f(); }, 'place', { 'data-tab': id, 'aria-current': now === id ? 'page' : undefined });
  return h('header', { class: 'bar' }, h('img', { class: 'brand', src: './logo.svg', alt: APP_NAME, width: '264', height: '30' }),
    h('nav', { class: 'dock', 'aria-label': T('Main menu') }, one('lobby', T('Lobby'), menu), one('hangar', T('Hangar'), () => extra.hangar?.()), one('shop', T('Shop'), () => extra.shop?.(), extra.badge?.()), one('settings', T('Settings'), () => settings())),
    h('div', { class: 'row purse' }, purse ?? h('span', { class: 'wallet' }, coins(S.coins)), soundButton()));
}
type Mode = { id: Save['set']['mode']; name: string; say: string };
const MODES: Mode[] = [{ id: 'quick', name: 'Quick flight', say: 'A short race' }, { id: 'full', name: 'Full race', say: 'All the way out' }, { id: 'zen', name: 'Zen flight', say: 'No clock at all' }, { id: 'fix', name: 'Black hole run', say: 'Take back what it ate' }];
/** Questions on ideas you missed and have not shown yet. */
const missed = (t: Trip) => t.deck.questions.filter((q) => !q.twinOf && S.stars[ideaKey(t.topic, q.card)]?.missed).slice(0, 6);
function modes(trip: Trip, redraw: () => void) {
  const fix = missed(trip).length, now = S.set.mode === 'fix' && !fix ? 'quick' : S.set.mode;
  const row = <A extends string>(label: string, list: [A, string][], on: A, set: (a: A) => void) => h('div', { class: 'pills', role: 'group', 'aria-label': label }, list.map(([v, n]) => btn(n, () => { fx('tap'); set(v); keep(); redraw(); document.querySelector<HTMLElement>(`[data-v="${v}"]`)?.focus(); }, 'small', { 'aria-pressed': v === on ? 'true' : 'false', 'data-v': v })));
  return { now, el: [h('div', { class: 'modes', role: 'group', 'aria-label': T('Game mode') }, MODES.map((m) => btn([img(placePic(m.id), 'pix', 39, 39), h('span', null, h('b', null, T(m.name)), h('small', null, m.id === 'fix' && !fix ? T('It has nothing of yours') : T(m.say)))], () => { fx('tap'); S.set.mode = m.id; S.set.quick = m.id === 'quick'; keep(); redraw(); document.querySelector<HTMLElement>(`[data-v="${m.id}"]`)?.focus(); }, `mode ${m.id}`, { 'aria-pressed': m.id === now ? 'true' : 'false', 'data-v': m.id, disabled: m.id === 'fix' && !fix }))),
    row(T('Difficulty'), (Object.keys(DIFFICULTY) as Difficulty[]).map((d) => [d, T(DIFFICULTY[d].name)]), S.set.diff, (d) => { S.set.diff = d; })] };
}
/** Today's missions, small, beside the ship. They pay coins for the shop. */
function quests() {
  const m = missionsToday();
  return h('section', { class: 'today', 'aria-label': T('Today\'s missions') }, h('h2', { class: 'h3' }, T('Today\'s missions')), m.list.map((id) => { const x = MISSIONS.find((y) => y.id === id)!, done = m.done.includes(id), got = done ? x.need : Math.min(x.need, m.got[id] ?? 0), [name, ...say] = T(x.text).split(/: ?|：/); return h('div', { class: `quest ${done ? 'done' : ''}` }, h('span', { class: 'grow' }, h('b', null, name), ' ', h('span', { class: 'small' }, say.join(': '), ' ', h('span', { class: 'num dim' }, done ? T('Done') : `${got}/${x.need}`))), coins(MISSION_PAY, '+'), h('i', { style: `width:${(got / x.need) * 100}%` })); }),
    h('div', { class: `quest all3 ${m.done.length === 3 ? 'done' : ''}` }, img(art(m.done.length === 3 ? 'chest-open' : 'chest'), '', 52, 52), h('span', { class: 'grow' }, h('b', null, T('Do all three')), ' ', h('span', { class: 'small' }, T('Enough for a crate'), ' ', h('span', { class: 'num dim' }, `${m.done.length}/3`))), coins(MISSION_LOOT, '+'), h('i', { style: `width:${(m.done.length / 3) * 100}%` })));
}
/** The black hole keeps what you forget until you come and get it. */
function hole(trip: Trip | null) {
  const n = stage.hole = eaten(), fly = takeBack(), fix = trip ? missed(trip) : []; if (!n) return null; const go = fly ?? (fix.length ? () => flyThese(trip!, fix) : null);
  return h('section', { class: 'holebox', 'aria-label': T('The black hole') }, h('b', null, n === 1 ? T('The black hole ate one of your ideas.') : T('The black hole ate {n} of your ideas.', { n })), go ? btn(T('Take them back'), () => { fx('tap'); go(); }, 'small') : h('span', { class: 'small' }, T('Pick that topic, or come back tomorrow.')));
}
/** You, and three places for friends. */
function party(trip: Trip | null, joined: () => { name: string; eq: Equip }[]) {
  const row = h('div', { class: 'party', role: 'group', 'aria-label': T('Your party') }), draw = () => {
    const crew = joined().slice(0, 3); fill(row, btn([img(shipPic(S.eq, 66, 44), 'pix', 99, 66), h('b', null, S.name || T('You')), h('small', null, T('Pilot level {n}', { n: pilotLevel() })), h('span', { class: 'sr' }, T('Customize my ship'))], () => { fx('tap'); extra.hangar?.(); }, 'slot me'),
      crew.map((c) => btn([img(shipPic(c.eq, 66, 44), 'pix', 99, 66), h('b', null, c.name)], () => { fx('tap'); extra.party?.(trip); }, 'slot in')),
      Array.from({ length: 3 - crew.length }, () => btn([h('span', { class: 'plus', 'aria-hidden': 'true' }), h('b', null, T('Invite'))], () => { fx('tap'); extra.party?.(trip); }, 'slot empty', { 'aria-label': T('Invite a friend') })));
  }; draw(); return { row, draw };
}
/** The lobby. With no trip it is home. With one it is the last stop before a race with friends or a race someone sent. */
export function menu(shared?: Trip) {
  const trip = shared ?? picked(), side = h('div', { class: 'mplay' }), hots = h('div', { style: 'position:absolute;inset:0;pointer-events:none' }), go = (f?: () => void) => () => { fx('tap'); (f ?? play)(); };
  const crew = party(trip, () => [...(shared?.runs ?? []), ...(extraLobby.crew?.() ?? [])]), box = shared && extraLobby.friends?.(shared); const friend = h('div', { class: 'offer' }); extraLobby.redraw = () => { crew.draw(); fill(friend, !shared && extraLobby.offer?.()); }; if (!shared) extraLobby.home?.(); extraLobby.redraw();
  const draw = () => {
    const resume = !shared && S.resume && btn(T('Keep flying: {t}', { t: TOPICS.find((t) => t.id === S.resume!.topic)?.deck.title ?? S.resume.deck?.title ?? T('your race') }), go(resumeRace), 'big');
    if (!trip) return fill(side, friend, resume, h('h1', null, T('Drop in your notes')), h('p', null, T('I turn them into a lesson and a space race.')), btn([img(placePic('notes'), 'pix', 52, 52), T('Upload my notes')], go(extra.notes), 'main'), extra.scan?.(), h('p', { class: 'small dim' }, T('PDF, Word, slides, a photo or plain text. They stay on this device.')), btn(T('No notes with you? Try a sample'), go(play), 'small ghost pickt'));
    const known = S.lessons.includes(trip.topic), m = shared ? null : modes(trip, () => { draw(); placeAll(); }); if (m) { trip.quick = m.now === 'quick'; trip.calm = m.now === 'zen'; }
    const p = prep(trip), start = () => (m?.now === 'fix' ? flyThese(trip, missed(trip)) : p.start());
    fill(side, friend, resume, shared && h('div', { class: 'row' }, btn(T('Menu'), go(() => menu()), 'small ghost'), h('span', { class: 'tag' }, trip.live ? T('Party race') : trip.from ? T('From {n}', { n: trip.from }) : T(DIFFICULTY[trip.host?.diff ?? S.set.diff].name))),
      h(shared ? 'div' : 'section', { class: 'setup' }, shared ? h('div', { class: 'pickt' }, img(topicPic(trip.topic), 'pix', 64, 48), h('span', { class: 'grow' }, h('h1', { class: 'h2' }, trip.title), p.info, p.best)) : btn([img(topicPic(trip.topic), 'pix', 64, 48), h('span', { class: 'grow' }, h('b', null, trip.title), known ? p.info : h('span', { class: 'dim' }, T('About {n} minutes with the lesson', { n: Math.round(topicMinutes(trip.deck, trip.quick)) }))), h('span', { class: 'cyan' }, T('Change'))], go(play), 'pickt')),
      m?.el, shared && p.opts, btn(shared ? T('Launch') : T('Play'), go(() => { if (!shared && m?.now !== 'fix' && extraLobby.host?.(trip.topic)) return; if (shared || known) start(); else lesson(trip); }), 'main'), h('div', { class: 'row' }, !shared && btn(T('Add notes'), go(extra.notes), 'small ghost'), (known || shared) && btn(known ? T('See the lesson again') : T('See the lesson'), go(() => lesson(trip)), 'small ghost'), !shared && stillKnow(true)));
    if (shared) say(`${p.info.textContent} ${p.best.textContent}`);
  };
  draw(); const el = h('main', { class: `menu${shared ? ' shared' : ''}` }, hots, tabs('lobby'), box ? h('section', { class: 'quests' }, box) : h('div', { class: 'quests' }, hole(trip), quests()), side, h('div', { class: 'under' }, crew.row), bubbles);
  if (shared) stage.hole = 0; bubbles.replaceChildren(); show(shared ? 'lobby' : 'menu', el, { scene: 'dock', tune: 'dock', focus: '.mplay .main', title: shared?.title }); stage.heaven = mySky();
  const placeAll = () => {
    const box = (s: string) => el.querySelector(s)!.getBoundingClientRect(), narrow = innerWidth <= 760, k = stage.px.k, top = box('.bar').bottom, low = box('.under').top + scrollY;
    stage.setView(narrow ? { x: 0, y: low - innerWidth * 0.96 + 34, w: innerWidth, h: innerWidth * 0.96 } : { x: 0, y: 0, w: innerWidth, h: innerHeight }); const p = stage.dock.pad, q = box('.quests'), head = (p.y - p.size * 0.26) * k;
    if (!narrow) el.style.setProperty('--mid', `${p.x * k}px`); stage.over = narrow ? { x: 12, y: top + 4, w: innerWidth - 24, h: head - top - 4 } : q.width ? { x: q.left, y: top + 14, w: q.width, h: q.top - top - 28 } : { x: 20, y: top + 14, w: p.x * k - 40, h: head - top - 20 }; hots.replaceChildren(...pokeables());
  }; placeAll(); const on = () => { if (document.contains(el)) placeAll(); else removeEventListener('resize', on); }; addEventListener('resize', on);
}
const choose = (id: string) => { fx('tap'); S.pick = id; keep(); menu(); };
extra.play = () => play();
export function play() {
  const tile = (t: Topic, i: number) => btn([h('span', { class: 'row', style: 'justify-content:space-between;width:100%' }, img(topicPic(t.id), 'pix', 64, 48), i === 0 && !S.lessons.includes(t.id) ? h('span', { class: 'tag gold' }, T('Start here')) : S.lessons.includes(t.id) ? h('span', { class: 'tag mint' }, starsOf(t.id, t.deck) || T('Lesson done')) : h('span', { class: 'tag' }, T(t.about))), h('h2', null, t.deck.title), h('span', null, t.blurb), h('span', { class: 'small dim' }, T('About {n} minutes with the lesson', { n: Math.round(topicMinutes(t.deck, true)) }))], () => choose(t.id), `topic ${i === 0 ? 'first' : ''}`);
  const pickLevel = h('select', { onchange: () => { S.set.learner = pickLevel.value as Learner; keep(); play(); document.querySelector<HTMLElement>('.pickl select')?.focus(); } }, LEARNERS.map((l) => h('option', { value: l.id, selected: l.id === S.set.learner }, T(l.name)))) as HTMLSelectElement;
  const mine = Object.entries(S.decks), early = S.set.learner === 'early', kid = (t: Topic) => Number(t.deck.level === 'early'), list = [...SHELF].sort((a, b) => (early ? kid(b) - kid(a) : kid(a) - kid(b)));
  const own = [btn([img(topicPic('notes'), 'pix', 64, 48), h('h2', null, T('Add notes')), h('span', null, T('Scan them, open a file or paste them.'))], () => (extra.notes ?? play)(), 'topic own'), mine.reverse().map(([id, d]) => h('div', { class: 'mine' }, btn([img(topicPic('notes'), 'pix', 64, 48), h('h3', null, d.title), h('span', { class: 'small dim' }, d.plain ? T('Straight from your notes') : T('Made with an AI, can be wrong'))], () => choose(id), 'topic'), extra.deck && btn(T('Look it over'), () => extra.deck!(id), 'small ghost')))];
  show('play', h('main', { class: 'page' }, h('div', { class: 'top' }, btn(T('Menu'), () => menu(), 'ghost'), h('h1', null, T('What are we flying?')), Object.keys(S.stars).length > 0 && btn(T('Your sky'), () => skyPage(), 'ghost'), h('label', { class: 'pickl' }, T('My level'), pickLevel)),
    h('section', { class: 'col' }, h('h2', { class: 'onsky' }, T('My notes')), h('div', { class: 'cards' }, own)), h('section', { class: 'col samples' }, h('h2', { class: 'onsky' }, T('Samples to try')), h('div', { class: 'cards' }, stillKnow(), list.map(tile)))), { scene: 'dock', tune: 'dock', title: T('What are we flying?') });
}
