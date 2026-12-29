// Flying at the same time. Off until someone turns it on, and the recorded ships always stay, so a blocked network costs nothing.
import { img, screen, shipPic, show } from '../app.ts';
import { btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, keep, type PastRace, blocked, meet } from '../save.ts';
import { CHEERS, join, liveRunners, type Live } from '../live.ts';
import { newRoom, newSecret, pack, partyLink, unpack, type Shared, newParty, partyCode, partyWords } from '../link.ts';
import { pickQuestions, type RaceCtl } from '../racectl.ts';
import { randomSeed } from '../rng.ts';
import { extraLobby, lobby } from './lobby.ts';
import { nameBox } from './settings.ts';
import { extraResults } from './results.ts';
import { liveHook } from './raceview.ts';
import { copyText, extraFriends, invited, sender } from './friends.ts';
import { extra, menu, tripFor } from './menu.ts';
import { topicById } from '../topics/index.ts';
import type { Trip } from '../learn.ts';
import { fx } from '../audio.ts';

const HERE = new Set(['lobby', 'launch', 'race', 'after', 'results']); // leaving these pages leaves the room
/** A party stays together on every page until you leave it. A single live race ends when you leave its pages. */
let room: { code: string; live: Live | null; since: number; party: boolean } | null = null, watch = 0, changed: () => void = () => {}, recorded: RaceCtl['runners'] = [];
/** Live races started on this device, or joined with a tap. A link alone never connects anyone. */
const agreed = new Set<string>();
const drop = () => { room?.live?.leave(); room = null; pick = null; clearInterval(watch); }, ready = (id: string) => topicById(id)?.deck, here = () => [...(room?.live?.pilots.values() ?? [])].filter((p) => !p.away);
/** The race someone in the party picked last. */
let pick: { from: string; race: Shared } | null = null, state: HTMLElement | undefined;
const mySlot = (ctl?: RaceCtl, at?: string) => ({ name: S.name || T('Friend'), eq: S.eq, d: ctl ? ctl.runLine().map(Math.round) : [], done: !!ctl?.me.done, ...(at ? { at } : {}) });
function enter(code: string, party = false) {
  if (room?.code === code) return; drop(); const mine = (room = { code, live: null as Live | null, since: Date.now(), party }); clearInterval(watch); watch = setInterval(() => { if (!party && !HERE.has(screen)) drop(); else if (!mine.live || mine.live.quiet) changed(); }, 2500) as unknown as number;
  join(code).then((l) => { if (room !== mine) return l.leave(); mine.live = l; l.send(mySlot()); l.onChange = () => changed(); l.onOffer = (id, text) => { void unpack(text, ready).then((r) => { if (room !== mine || !r.ok || r.race.live !== code) return; const who = l.pilots.get(id)?.name; if (who ? blocked(who) : S.pals.some((p) => p.no)) return; const from = who ?? T('Friend'); pick = { from, race: { ...r.race, from } }; if (!HERE.has(screen)) toast(T('{n} picked {t}. Fly it from the lobby.', { n: from, t: r.race.title })); extraLobby.redraw?.(); }); }; changed(); }, () => { /* no network: recorded ships still fly */ });
}
/** The switch with its warning beside it. */
export function liveSwitch(then: () => void): HTMLElement {
  if (S.set.live) return h('div', { class: 'col' }, h('h3', null, T('Live races are on')), h('p', { class: 'small dim' }, T('Friends in the same race see your nickname, your ship and your network address.')), h('div', { class: 'row' }, btn(T('Turn live races off'), () => { S.set.live = false; drop(); keep(); then(); }, 'small ghost')));
  return h('div', { class: 'col' }, h('h3', null, T('Live races are off')), h('p', null, T('Live lets friends fly at the same time. Players\' devices connect directly, so they can see each other\'s network address. That can show roughly where you are. Only use it with people you know.')), h('p', { style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.')), h('div', { class: 'row' }, btn(T('Turn live races on'), () => { S.set.live = true; keep(); then(); }, 'small')));
}
const words = () => { const n = here().map((p) => p.name).join(', '); return n ? T('In your party: {n}.', { n }) : Date.now() - (room?.since ?? 0) > 2e4 ? T('Nobody here yet. They need this link open. Some school networks block it.') : T('Waiting for friends...'); };
const home = () => { for (const p of here()) meet(p.name, p.eq); extraLobby.redraw?.(); if (state?.isConnected) { const w = words(); if (state.textContent !== w) state.textContent = w; } };
/** Friends first, notes later: the link only opens the party. */
function partyBox(again: () => void): HTMLElement {
  const start = () => { S.set.live = true; keep(); const code = newParty(); agreed.add(code); changed = home; enter(code, true); fx('cheer'); extraLobby.redraw?.(); again(); };
  if (!room?.party) return h('div', { class: 'col' }, h('p', null, T('Get everyone in first. Pick the notes after.')), S.set.live ? null : [h('p', { class: 'small' }, T('Players\' devices connect directly, so they can see each other\'s network address. That can show roughly where you are. Only use it with people you know.')), h('p', { class: 'small', style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.'))], btn(T('Start a party'), start, 'main'), S.set.live && h('details', null, h('summary', null, T('What friends can see')), liveSwitch(again)));
  const code = partyWords(room.code), box = h('input', { type: 'text', readonly: true, class: 'code', 'aria-label': T('Party code') }), link = partyLink(room.code); box.value = code; const copy = btn(T('Copy the link'), () => copyText(copy, link), 'main'), short = btn(T('Copy the code'), () => copyText(short, code, box), ''); state = h('p', { role: 'status', class: 'mint', style: 'font-weight:750' }, words());
  return h('div', { class: 'col' }, state, box, h('div', { class: 'row' }, copy, short), h('p', { class: 'small dim' }, T('When anyone picks notes and presses Play, everyone gets the same race.')), btn(T('Leave the party'), () => { drop(); extraLobby.redraw?.(); again(); }, 'small ghost'));
}
/** What a party link opens. Nothing connects until the button is pressed. */
export function joinParty(code: string) {
  const room = partyCode('#p=' + code); if (!room) return menu(); code = room;
  show('joinparty', h('main', { class: 'page', style: 'max-width:680px' }, h('div', { class: 'top' }, h('h1', null, T('Join the party?'))), h('div', { class: 'panel col' }, nameBox(), h('p', null, T('Players\' devices connect directly, so they can see each other\'s network address. That can show roughly where you are. Only use it with people you know.')), h('p', { style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.')),
    h('div', { class: 'row' }, btn(T('Join the party'), () => { S.set.live = true; keep(); agreed.add(code); changed = home; enter(code, true); menu(); }, 'main big'), btn(T('Not now'), () => menu(), 'ghost')))), { scene: 'dock', tune: 'dock', title: T('Join the party?') });
}
/** Someone in the party pressed Play: same questions for everyone, sent to the others. */
function hostRace(topic: string) {
  const deck = topicById(topic)?.deck ?? S.decks[topic]; if (!room?.party || !deck) return false; const live = room.code, seed = randomSeed(), p = pickQuestions(deck, { diff: S.set.diff, learner: S.set.learner, quick: S.set.quick, seed }), id = newRoom(), host = { clock: S.set.clock, diff: S.set.diff, learner: S.set.learner, order: p.order.map((q) => q.id), worm: p.worm?.id, seed };
  pick = null; void pack({ ...host, room: id, topic, title: deck.title, deck, quick: S.set.quick, runs: [], from: S.name || undefined, live }, ready).then((text) => room?.live?.offer(text)); lobby({ ...tripFor(topic, deck.title, deck), friends: true, room: id, live, host }); return true;
}
function lobbyBox(trip: Trip): HTMLElement | null {
  if (room && !room.party && room.code !== trip.live) drop(); if (!trip.live || !trip.host) return null; const live = trip.live, box = h('div', { class: 'panel col' }); if (!S.set.live) { fill(box, h('details', null, h('summary', null, T('Fly at the same time as your friend')), liveSwitch(() => { box.replaceWith(lobbyBox(trip)!); }))); return box; }
  if (!agreed.has(live)) return fill(box, h('h2', null, T('Live race')), h('p', null, T('{n} started a live race. If you join, the players in it can see your network address.', { n: trip.from ?? T('Friend') })), h('p', { style: 'font-weight:750' }, T('Ask a grown-up first if you\'re under 18.')), h('div', { class: 'row' }, btn(T('Join the live race'), () => { agreed.add(live); box.replaceWith(lobbyBox(trip)!); }, 'small')), h('p', { class: 'small dim' }, T('Or launch without joining and race the recorded ships.'))), box;
  const t = trip.host, race = { id: trip.room, live, topic: trip.topic, title: trip.title, when: 0, n: t.order.length, ...t, quick: trip.quick, runs: trip.runs, mine: trip.runs.length, from: trip.from, looked: trip.looked } as PastRace; enter(live);
  const who = h('div', { class: 'col', style: 'gap:.4rem' }), told = h('p', { role: 'status' }); let was = '';
  changed = () => { if (!box.isConnected && screen === 'lobby') return; extraLobby.redraw?.(); const ps = here(), text = ps.length ? T('Here now: {n}. Press Launch when you\'re ready. Everyone flies at their own pace.', { n: ps.map((p) => p.name).join(', ') }) : Date.now() - (room?.since ?? 0) > 15e3 ? T('Nobody else is here yet. You can launch anyway, and they can join while you fly. Some school networks block this.') : T('Looking for your friends...'); if (text !== was) { was = text; told.textContent = text; }
    fill(who, ps.map((p) => h('div', { class: 'row' }, img(shipPic(p.eq, 66, 38), 'pix', 66, 38), h('b', null, p.name), h('span', { class: 'tag' }, T('live'))))); };
  changed(); return fill(box, h('h2', null, T('Live race')), told, who, !room?.party && !trip.from && h('div', { class: 'col' }, h('p', null, T('Send this link. Anyone with it can read these questions and join.')), sender(race))), box;
}
export function plugLive() {
  extraLobby.friends = lobbyBox; extraLobby.crew = here; extraLobby.host = hostRace; extraFriends.live = partyBox; extra.join = joinParty; extraFriends.inParty = (name) => !!room?.party && here().some((p) => p.name === name); extraFriends.block = (name) => { for (const [id, p] of room?.live?.pilots ?? []) if (p.name === name) room!.live!.pilots.delete(id); if (pick?.from === name) pick = null; extraLobby.redraw?.(); };
  extraLobby.home = () => { changed = home; const l = room?.live; if (l) { l.onChange = () => changed(); if (!S.past.some((r) => r.live === room!.code)) l.send(mySlot()); } };
  extraLobby.offer = () => (!pick || S.past.some((r) => r.id === pick!.race.room) ? null : btn([h('b', null, T('{n} picked {t}', { n: pick.from, t: pick.race.title })), h('span', null, T('Fly it together'))], () => { fx('cheer'); invited(pick!.race); }, 'main'));
  liveHook.start = (ctl, trip, redraw, cheer) => {
    if (room && (room.code !== trip.live || trip.again)) { if (room.party) return; drop(); } const live = room?.live; if (!live) return; recorded = ctl.runners; const crew = () => { ctl.runners = [...recorded, ...liveRunners(live, ctl.total, trip.room)].slice(0, 9); }, tell = () => live.send(mySlot(ctl, trip.room)); crew(); tell(); redraw();
    const away = new Set<string>(); ctl.onEvent = tell; live.onCheer = (name, i) => { cheer(name, T(CHEERS[i])); say(`${name}: ${T(CHEERS[i])}`); };
    live.onChange = changed = () => { for (const [id, p] of live.pilots) if (p.away && !p.done && !away.has(id)) { away.add(id); if (screen === 'race') toast(T('{n} left. Their ship glides on.', { n: p.name })); } else if (!p.away) away.delete(id); crew(); redraw(); if (screen === 'results') extraResults.redraw?.(); };
  };
  liveHook.cheers = () => { const live = room?.live; if (!live || ![...live.pilots.values()].some((p) => !p.away)) return null; const row = h('div', { class: 'row', role: 'group', 'aria-label': T('Send a cheer') }, CHEERS.map((c, i) => btn(T(c), () => { live.cheer(i); fill(row, h('span', { class: 'mint small', role: 'status' }, T('Sent.'))); }, 'small ghost'))); return row; };
}
