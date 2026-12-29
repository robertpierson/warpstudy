import { img, looks, show, stage, toolPic } from '../app.ts';
import { APP_NAME } from '../app-name.ts';
import { S, keep } from '../save.ts';
import { btn, h, say } from './dom.ts';
import { T } from '../i18n.ts';
import { TOPICS, type Topic } from '../topics/index.ts';
import { lesson } from './lesson.ts';
import { lobby, prep, resumeRace } from './lobby.ts';
import { settings } from './settings.ts';
import { LEARNERS, type Learner } from '../tuning.ts';
import { pilotLevel, topicMinutes, type Trip } from '../learn.ts';
import { fx } from '../audio.ts';
import { placePic, topicPic } from './pics.ts';
import { muteButton } from './pieces.ts';
import type { Deck } from '../types.ts';
import { mySky, skyPage, starsOf, stillKnow } from './sky.ts';

export const tripFor = (id: string, title: string, deck: Deck): Trip => ({ topic: id, title, deck, quick: S.set.quick, runs: [], friends: false });
/** A topic you have not studied opens on its lesson. After that it opens on the launch pad. */
export function openTopic(id: string, title: string, deck: Deck) { S.pick = id; keep(); const t = tripFor(id, title, deck); if (S.lessons.includes(id)) lobby(t); else lesson(t); }
/** The topic on the menu: the last one picked, or the next one not studied yet. */
function picked(): Trip { const id = S.pick, deck = TOPICS.find((t) => t.id === id)?.deck ?? S.decks[id], fresh = TOPICS.filter((x) => !S.lessons.includes(x.id)), t = (S.set.learner === 'early' && fresh.find((x) => x.deck.level === 'early')) || fresh[0] || TOPICS[0]; return deck ? tripFor(id, deck.title, deck) : tripFor(t.id, t.deck.title, t.deck); }
export const extra: { play?: () => void; notes?: () => void; deck?: (id: string) => void; friends?: () => void; hangar?: () => void; season?: () => void; badge?: () => Node | null; scan?: () => Node } = {};
const bubbles = h('div', { style: 'position:absolute;inset:0;pointer-events:none;overflow:hidden' });
function pokeables(): HTMLElement[] {
  const k = stage.px.k, out: HTMLElement[] = [], bubble = (x: number, y: number, t: string) => { const b = h('div', { class: 'bubble' }, t); b.style.left = `${Math.min(innerWidth - 100, Math.max(100, x))}px`; b.style.top = `${y}px`; bubbles.append(b); setTimeout(() => b.remove(), 1700); say(t); };
  const hot = (x: number, y: number, w: number, hh: number, label: string, go: () => void) => h('button', { type: 'button', class: 'hot', 'aria-label': label, style: `left:${x}px;top:${y}px;width:${w}px;height:${hh}px`, onclick: go });
  const p = stage.dock.pad, sz = p.size * k; out.push(hot(p.x * k - sz * 0.42, p.y * k - sz * 0.26, sz * 0.84, sz * 0.5, T('Your ship. Poke it.'), () => { stage.pokeShip(); bubble(p.x * k, p.y * k - sz * 0.3, T('Vroom! Ready when you are.')); }));
  const r = stage.over; if (r && stage.heaven.length && r.h > 40) out.push(hot(r.x, r.y, r.w, r.h, T('Your sky'), () => skyPage()));
  return out;
}
export function menu() {
  const word = () => { still.replaceChildren(img(toolPic('pause'), 'pix', 22, 22), h('span', { class: 'tl' }, S.set.still ? T('Move the lights') : T('Still the lights'))); still.setAttribute('aria-label', S.set.still ? T('Move the lights') : T('Still the lights')); }, still: HTMLButtonElement = btn('', () => { S.set.still = !S.set.still; keep(); word(); }, 'small ghost'); word();
  const trip = picked(), { opts, said, info, start } = prep(trip), known = S.lessons.includes(trip.topic);
  const go = (f?: () => void) => () => { fx('tap'); (f ?? soon)(); }, hots = h('div', { style: 'position:absolute;inset:0;pointer-events:none' });
  const place_ = (pic: string, name: string, f?: () => void, extraBit?: Node | null) => btn([img(placePic(pic), 'pix', 52, 52), h('span', null, name), extraBit ?? null], go(f), 'place');
  const el = h('main', { class: 'menu' }, hots,
    h('div', { class: 'mhead' }, h('h1', { class: 'logo' }, h('img', { src: './logo.svg', alt: APP_NAME, width: '954', height: '100' })), h('p', { class: 'tagline' }, T('Learn it, then fly it to the edge of the universe.'))),
    h('div', { class: 'mplay' }, S.resume && btn(T('Keep flying: {t}', { t: TOPICS.find((t) => t.id === S.resume!.topic)?.deck.title ?? S.resume.deck?.title ?? T('your race') }), go(resumeRace), 'big'),
      h('div', { class: 'setup' }, btn([img(topicPic(trip.topic), 'pix', 64, 48), h('span', { class: 'grow' }, h('b', null, trip.title), known ? info : h('span', { class: 'dim' }, T('About {n} minutes with the lesson', { n: Math.round(topicMinutes(trip.deck, trip.quick)) }))), h('span', { class: 'cyan' }, T('Change'))], go(play), 'pickt'), h('details', { open: innerWidth > 760 }, said, opts)),
      btn(T('Play'), go(() => (known ? start() : lesson(trip))), 'main'),
      h('div', { class: 'row' }, extra.scan?.(), known && btn(T('See the lesson again'), go(() => lesson(trip)), 'small ghost'), stillKnow(true))),
    h('nav', { class: 'dock', 'aria-label': T('Main menu') }, place_('notes', T('Use my notes'), extra.notes), place_('friends', T('Friends'), extra.friends), place_('hangar', T('Hangar'), extra.hangar), place_('season', T('Season'), extra.season, extra.badge?.()), place_('settings', T('Settings'), settings)),
    h('div', { class: 'stillbtn row' }, S.races > 0 && h('div', { class: 'stats' }, h('span', { class: 'stat gold num' }, T('{n} coins', { n: S.coins })), h('span', { class: 'stat num' }, T('Pilot level {n}', { n: pilotLevel() }))),
      btn(h('span', { lang: S.set.lang === 'es' ? 'en' : 'es' }, S.set.lang === 'es' ? 'English' : 'Español'), go(() => { S.set.lang = S.set.lang === 'es' ? 'en' : 'es'; keep(); looks(); menu(); }), 'small ghost'), still, muteButton()), bubbles);
  bubbles.replaceChildren(); show('menu', el, { scene: 'dock', tune: 'dock', focus: '.mplay .main', title: undefined });
  stage.heaven = mySky();
  const place = () => { const narrow = innerWidth <= 760; const top = innerHeight * 0.08, end = el.querySelector('.mplay')!.getBoundingClientRect().top + scrollY, tall = Math.max(innerWidth * 1.06, Math.min(innerHeight * 0.56, end - top)); stage.setView({ x: 0, y: narrow ? Math.min(top, end - tall) : 0, w: innerWidth, h: narrow ? tall : innerHeight }); const low = el.querySelector('.mplay')!.getBoundingClientRect(), k = stage.px.k, p = stage.dock.pad, tag = el.querySelector('.tagline')!.getBoundingClientRect(), nav = el.querySelector('.dock')!.getBoundingClientRect(); stage.over = narrow ? { x: 12, y: tag.bottom + 6, w: innerWidth - 24, h: (p.y - p.size * 0.26) * k - tag.bottom - 6 } : nav.top - low.bottom < 150 ? { x: low.right + 20, y: tag.bottom + 8, w: p.x * k - p.size * k * 0.4 - low.right - 20, h: (p.y - p.size * 0.26) * k - tag.bottom - 8 } : { x: low.left, y: low.bottom + 14, w: Math.max(low.width, stage.dock.r.w * k * 0.42 - low.left), h: nav.top - low.bottom - 34 }; hots.replaceChildren(...pokeables()); }; place(); const on = () => { if (document.contains(el)) place(); else removeEventListener('resize', on); }; addEventListener('resize', on);
}
const choose = (id: string) => { fx('tap'); S.pick = id; keep(); menu(); };
const soon = () => play(); extra.play = () => play();
export function play() {
  const tile = (t: Topic, i: number) => btn([h('span', { class: 'row', style: 'justify-content:space-between;width:100%' }, img(topicPic(t.id), 'pix', 64, 48), i === 0 && !S.lessons.includes(t.id) ? h('span', { class: 'tag gold' }, T('Start here')) : S.lessons.includes(t.id) ? h('span', { class: 'tag mint' }, starsOf(t.id, t.deck) || T('Lesson done')) : h('span', { class: 'tag' }, T(t.about))), h('h2', null, t.deck.title), h('span', null, t.blurb), h('span', { class: 'small dim' }, T('About {n} minutes with the lesson', { n: Math.round(topicMinutes(t.deck, true)) }))], () => choose(t.id), `topic ${i === 0 ? 'first' : ''}`);
  const pickLevel = h('select', { onchange: () => { S.set.learner = pickLevel.value as Learner; keep(); play(); document.querySelector<HTMLElement>('.pickl select')?.focus(); } }, LEARNERS.map((l) => h('option', { value: l.id, selected: l.id === S.set.learner }, T(l.name)))) as HTMLSelectElement;
  const mine = Object.entries(S.decks), early = S.set.learner === 'early', list = early ? [...TOPICS].sort((a, b) => Number(b.deck.level === 'early') - Number(a.deck.level === 'early')) : TOPICS;
  show('play', h('main', { class: 'page' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost'), h('h1', null, T('Pick a topic')), Object.keys(S.stars).length > 0 && btn(T('Your sky'), () => skyPage(), 'ghost'), h('label', { class: 'pickl' }, T('My level'), pickLevel)), h('div', { class: 'cards' }, stillKnow(), list.map(tile), btn([img(topicPic('notes'), 'pix', 64, 48), h('h2', null, T('Use my notes')), h('span', null, T('Got a test coming up? Paste your notes and fly those instead.'))], () => (extra.notes ?? play)(), 'topic own')),
    mine.length > 0 && h('section', { class: 'col' }, h('h2', { class: 'onsky' }, T('From your notes')), h('div', { class: 'cards' }, mine.map(([id, d]) => h('div', { class: 'mine' }, btn([img(topicPic('notes'), 'pix', 64, 48), h('h3', null, d.title), h('span', { class: 'small dim' }, d.plain ? T('Straight from your notes') : T('Made with an AI, can be wrong'))], () => choose(id), 'topic'), extra.deck && btn(T('Look it over'), () => extra.deck!(id), 'small ghost')))))), { scene: 'dock', tune: 'dock', title: T('Pick a topic') });
}
