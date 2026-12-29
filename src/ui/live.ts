// Flying at the same time. Off until someone turns it on, and the recorded ships always stay, so a blocked network costs nothing.
import { img, screen, shipPic } from '../app.ts';
import { btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep, type PastRace } from '../save.ts';
import { CHEERS, join, liveRunners, type Live } from '../live.ts';
import { newRoom, newSecret } from '../link.ts';
import { pickQuestions, type RaceCtl } from '../racectl.ts';
import { randomSeed } from '../rng.ts';
import { extraLobby, lobby } from './lobby.ts';
import { extraSettings } from './settings.ts';
import { extraResults } from './results.ts';
import { liveHook } from './raceview.ts';
import { extraFriends, sender } from './friends.ts';
import { tripFor } from './menu.ts';
import { TOPICS, topicById } from '../topics/index.ts';
import type { Trip } from '../learn.ts';

const HERE = new Set(['lobby', 'launch', 'race', 'after', 'results']); // leaving these pages leaves the room
let room: { code: string; live: Live | null; since: number } | null = null, watch = 0, changed: () => void = () => {}, recorded: RaceCtl['runners'] = [];
/** Live races started on this device, or joined with a tap. A link alone never connects anyone. */
const agreed = new Set<string>();
const drop = () => { room?.live?.leave(); room = null; clearInterval(watch); };
const mySlot = (ctl?: RaceCtl) => ({ name: S.name || T('Friend'), eq: S.eq, d: ctl ? ctl.runLine().map(Math.round) : [], done: !!ctl?.me.done });
function enter(code: string) {
  if (room?.code === code) return; drop(); const mine = (room = { code, live: null as Live | null, since: Date.now() }); clearInterval(watch); watch = setInterval(() => { if (!HERE.has(screen)) drop(); else if (!mine.live || mine.live.quiet) changed(); }, 2500) as unknown as number;
  join(code).then((l) => { if (room !== mine) return l.leave(); mine.live = l; l.send(mySlot()); l.onChange = () => changed(); changed(); }, () => { /* no network: recorded ships still fly */ });
}
/** The switch with its warning beside it. */
export function liveSwitch(then: () => void): HTMLElement {
  if (S.set.live) return h('div', { class: 'col' }, h('h3', null, T('Live races are on')), h('p', { class: 'small dim' }, T('Friends in the same race see your nickname, your ship and your network address.')), h('div', { class: 'row' }, btn(T('Turn live races off'), () => { S.set.live = false; drop(); keep(); then(); }, 'small ghost')));
  return h('div', { class: 'col' }, h('h3', null, T('Live races are off')), h('p', null, T('Live lets friends fly at the same time. Players\' devices connect directly, so they can see each other\'s network address. That can show roughly where you are. Only use it with people you know.')), h('p', { style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.')), h('div', { class: 'row' }, btn(T('Turn live races on'), () => { S.set.live = true; keep(); then(); }, 'small')));
}
/** Same questions for everyone, a link to share, and no one has flown yet. */
export function startLive(topic: string) {
  const deck = topicById(topic)?.deck ?? S.decks[topic]; if (!deck) return; const live = newSecret(), seed = randomSeed(), p = pickQuestions(deck, { diff: S.set.diff, learner: S.set.learner, quick: S.set.quick, seed });
  document.querySelector('dialog.invite')?.remove(); agreed.add(live); lobby({ ...tripFor(topic, deck.title, deck), friends: true, room: newRoom(), live, host: { clock: S.set.clock, diff: S.set.diff, learner: S.set.learner, order: p.order.map((q) => q.id), worm: p.worm?.id, seed } });
}
function lobbyBox(trip: Trip): HTMLElement | null {
  if (room && room.code !== trip.live) drop(); if (!trip.live || !trip.host) return null; const live = trip.live, box = h('div', { class: 'panel col' }); if (!S.set.live) { fill(box, h('details', null, h('summary', null, T('Fly at the same time as your friend')), liveSwitch(() => { box.replaceWith(lobbyBox(trip)!); }))); return box; }
  if (!agreed.has(live)) return fill(box, h('h2', null, T('Live race')), h('p', null, T('{n} started a live race. If you join, the players in it can see your network address.', { n: trip.from ?? T('Friend') })), h('p', { style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.')), h('div', { class: 'row' }, btn(T('Join the live race'), () => { agreed.add(live); box.replaceWith(lobbyBox(trip)!); }, 'small')), h('p', { class: 'small dim' }, T('Or launch without joining and race the recorded ships.'))), box;
  const t = trip.host, race = { id: trip.room, live, topic: trip.topic, title: trip.title, when: 0, n: t.order.length, ...t, quick: trip.quick, runs: trip.runs, mine: trip.runs.length, from: trip.from, looked: trip.looked } as PastRace; enter(live);
  const who = h('div', { class: 'col', style: 'gap:.4rem' }), state = h('p', { role: 'status' }); let was = '';
  extraLobby.crew = () => [...(room?.live?.pilots.values() ?? [])].filter((p) => !p.away);
  changed = () => { if (!box.isConnected && screen === 'lobby') return; extraLobby.redraw?.(); const ps = [...(room?.live?.pilots.values() ?? [])].filter((p) => !p.away), text = ps.length ? T('Here now: {n}. Press Launch when you\'re ready. Everyone flies at their own pace.', { n: ps.map((p) => p.name).join(', ') }) : Date.now() - (room?.since ?? 0) > 15e3 ? T('Nobody else is here yet. You can launch anyway, and they can join while you fly. Some school networks block this.') : T('Looking for your friends...'); if (text !== was) { was = text; state.textContent = text; }
    fill(who, ps.map((p) => h('div', { class: 'row' }, img(shipPic(p.eq, 66, 38), 'pix', 66, 38), h('b', null, p.name), h('span', { class: 'tag' }, T('live'))))); };
  changed(); return fill(box, h('h2', null, T('Live race')), state, who, !trip.from && h('div', { class: 'col' }, h('p', null, T('Send this link. Anyone with it can read these questions and join.')), sender(race))), box;
}
export function plugLive() {
  extraLobby.friends = lobbyBox; extraSettings.live = (then) => liveSwitch(then);
  extraFriends.live = (again, trip) => { if (!S.set.live) return h('details', null, h('summary', null, T('Fly at the same time (live)')), liveSwitch(again)); if (trip) return h('div', { class: 'col' }, h('h2', null, T('Fly at the same time (live)')), h('p', { class: 'small dim' }, T('You get a link. When friends open it and join, their ships land in your lobby.')), btn(T('Start a party'), () => startLive(trip.topic), 'main')); const pick = h('select', { 'aria-label': T('Topic') }, [...TOPICS.map((t) => [t.id, t.deck.title]), ...Object.entries(S.decks).map(([id, d]) => [id, d.title])].map(([v, t]) => h('option', { value: v }, t))); return h('div', { class: 'col' }, h('h3', null, T('Fly at the same time (live)')), h('div', { class: 'row', style: 'flex-wrap:nowrap' }, pick, btn(T('Start a live race'), () => startLive(pick.value), 'small'))); };
  liveHook.start = (ctl, trip, redraw, cheer) => {
    if (room && (room.code !== trip.live || trip.again)) drop(); const live = room?.live; if (!live) return; recorded = ctl.runners; const crew = () => { ctl.runners = [...recorded, ...liveRunners(live, ctl.total)].slice(0, 9); }, tell = () => live.send(mySlot(ctl)); crew(); tell(); redraw();
    const away = new Set<string>(); ctl.onEvent = tell; live.onCheer = (name, i) => { cheer(name, T(CHEERS[i])); say(`${name}: ${T(CHEERS[i])}`); };
    live.onChange = changed = () => { for (const [id, p] of live.pilots) if (p.away && !p.done && !away.has(id)) { away.add(id); if (screen === 'race') toast(T('{n} left. Their ship glides on.', { n: p.name })); } else if (!p.away) away.delete(id); crew(); redraw(); if (screen === 'results') extraResults.redraw?.(); };
  };
  liveHook.cheers = () => { const live = room?.live; if (!live || ![...live.pilots.values()].some((p) => !p.away)) return null; const row = h('div', { class: 'row', role: 'group', 'aria-label': T('Send a cheer') }, CHEERS.map((c, i) => btn(T(c), () => { live.cheer(i); fill(row, h('span', { class: 'mint small', role: 'status' }, T('Sent.'))); }, 'small ghost'))); return row; };
}
