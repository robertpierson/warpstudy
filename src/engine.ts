// Pure rules. A race is a list of slots; each player's state is a fold over that player's own events.
import { LEVELS, T } from './tuning.ts';

export type Slot = { choices: number; worm: boolean; big?: boolean; card?: number; fix?: number }; // choices = 0 when typed. fix: choices in the question that brings this idea back, if there is one
export type EvType = 'worm' | 'call' | 'clue' | 'right' | 'wrong' | 'timeout' | 'scout' | 'pick' | 'flag' | 'cheer';
export type Ev = {
  p: string; q: number; s: number; t: EvType;
  v?: number;          // choice index crossed out, worm 1 or 0, cheer number
  lead?: number;       // farthest plain distance seen at this question, for Tailwind
  pick?: 'shield' | 'scout';
};
export type Log = {
  score: number; base: number; clues: number; wrong: number; timeouts: number;
  called: boolean; callHit: boolean; tail: boolean; worm: boolean; clean: boolean; first: boolean; sure?: boolean; // sure: they used "Call it" here and missed
  power: ('shield' | 'scout')[]; flagged: boolean; right: boolean;
  lap?: boolean;        // this idea came back in the fix-it lap: true when it was right
  back?: number;        // plain distance won back there
  ex?: boolean;         // opened the example first
};
export type Player = {
  q: number;            // slot now being played
  level: number; clues: number; crossed: number[]; wrong: number; timeouts: number;
  called: boolean; staked?: boolean; worm: boolean; wormAsked: boolean; power: ('shield' | 'scout')[];
  calls: number; shield: boolean; scout: boolean; clean: number; fixed: number; offer: boolean;
  dist: number; log: Log[]; flagUsed: boolean; done: boolean; seq: number;
  lap: number[];        // which questions come back after the last one
  ex: boolean;          // help ran out and the example was opened: one more try
};
export type Race = { slots: Slot[] };

export const newPlayer = (): Player => ({
  q: 0, level: 0, clues: 0, crossed: [], wrong: 0, timeouts: 0, called: false, worm: false, wormAsked: false, power: [],
  calls: T.callsPerRace, shield: false, scout: false, clean: 0, fixed: 0, offer: false,
  dist: 0, log: [], flagUsed: false, done: false, lap: [], seq: 0, ex: false,
});

/** Shown distance: short races reach as far as long ones. */
export const scale = (race: Race) => Math.max(1, T.fullRace / race.slots.length);
export const shown = (race: Race, plain: number) => Math.round(plain * scale(race));
/** After the last question, while missed ideas come back. */
export const inLap = (race: Race, p: Player) => !p.done && p.q >= race.slots.length;
export const wormOffered = (race: Race, p: Player) => !!race.slots[p.q]?.worm && !p.wormAsked;
export const oneTry = (race: Race, p: Player) => p.worm || inLap(race, p);
export const canCall = (race: Race, p: Player) =>
  !p.done && !oneTry(race, p) && !wormOffered(race, p) && p.calls > 0 && !p.called && !p.clues && !p.wrong && !p.timeouts;
export const canClue = (race: Race, p: Player) => !p.done && !oneTry(race, p) && !wormOffered(race, p) && !p.ex && p.clues < T.maxClues;
export const canScout = (race: Race, p: Player) => canClue(race, p) && p.scout;
export const worth = (p: Player) => LEVELS[p.level].points;

/** Plain distance after n finished questions. */
export const distAt = (p: Player, n: number) => p.log.slice(0, n).reduce((a, l) => a + l.score, 0);

export const missed = (l: Log) => !l.flagged && (!l.right || l.wrong > 0 || l.timeouts > 0 || !!l.ex);
/** What a right answer in the lap wins back: part of what was lost, never all of it. */
export const lapBack = (l: Log) => Math.round(Math.max(0, LEVELS[0].points - l.score) * T.lapBack);
/** The fix-it lap: each missed idea once, the biggest loss first. One you were sure about opens it. The same rule for every racer, and the order pays nothing. */
export function lapFor(race: Race, log: Log[]): number[] {
  const best = new Map<number, number>(); log.forEach((l, i) => { const s = race.slots[i]; if (l.worm || !missed(l) || s?.fix === undefined || s.card === undefined) return; const was = best.get(s.card); if (was === undefined || l.score < log[was].score) best.set(s.card, i); });
  const sure = new Set(log.flatMap((l, i) => (l.sure ? [race.slots[i]?.card] : []))), on = (i: number) => Number(sure.has(race.slots[i].card));
  return [...best.values()].sort((a, b) => log[a].score - log[b].score || a - b).slice(0, T.lapMost).sort((a, b) => on(b) - on(a));
}

function finish(race: Race, p: Player, base: number, right: boolean, lead: number | undefined): Player {
  if (inLap(race, p)) {
    const k = p.q - race.slots.length, i = p.lap[k], back = right ? lapBack(p.log[i]) : 0;
    return { ...p, q: p.q + 1, timeouts: 0, log: p.log.map((l, n) => (n === i ? { ...l, lap: right, back } : l)), dist: p.dist + back, done: k + 1 >= p.lap.length };
  }
  const callHit = right && p.called && !p.wrong;
  const tail = right && !p.worm && base >= T.tailMinPoints && lead !== undefined && lead - p.dist >= T.tailGap;
  const score = Math.round(base * (tail ? T.tailBoost : 1)) + (callHit ? T.callBonus : 0);
  const clean = right && !p.worm && p.level === 0 && !p.clues && !p.wrong && !p.timeouts && !p.power.length;
  const fixedNow = right && p.wrong > 0;
  const fixed = p.fixed + (fixedNow ? 1 : 0);
  let cleanRow = clean ? p.clean + 1 : 0, offer = p.offer;
  if (cleanRow >= T.cleanForReward) { cleanRow = 0; offer = !p.shield || !p.scout; }
  const log = [...p.log, {
    score, base, clues: p.clues, wrong: p.wrong, timeouts: p.timeouts, called: p.called, callHit, tail, worm: p.worm, clean,
    first: right && !p.wrong && !p.timeouts && !p.clues, power: p.power, flagged: false, right, ...(p.ex ? { ex: true } : {}), ...(p.staked && (!right || p.wrong || p.timeouts) ? { sure: true } : {}),
  }];
  const q = p.q + 1;
  const next: Player = {
    ...p, q, log, dist: p.dist + score, clean: cleanRow, offer, fixed,
    scout: p.scout || (fixedNow && fixed % T.fixedForScout === 0),
    level: 0, clues: 0, crossed: [], wrong: 0, timeouts: 0, called: false, staked: false, worm: false, wormAsked: false, power: [], ex: false,
  };
  if (q === race.slots.length) {
    next.lap = lapFor(race, log);
    next.done = !next.lap.length;
  }
  return next;
}

/** Down some levels with one more clue. When the clues run out the example opens, with every choice back for one more try. After that comes the worked answer. */
function help(race: Race, p: Player, drop: number, lead?: number): Player {
  const left = race.slots[p.q].choices ? race.slots[p.q].choices - p.crossed.length : 9;
  if (p.ex) return finish(race, p, T.shown, false, lead);
  if (p.clues >= T.maxClues || left <= 1) return { ...p, ex: true, level: 4, crossed: [] };
  return { ...p, clues: p.clues + 1, level: Math.min(3, p.level + drop) };
}

/** Apply one event. Anything that doesn't fit the moment is ignored, so bad or late events do no harm. */
export function step(race: Race, p: Player, e: Ev): Player {
  if (e.t === 'pick') {
    if (!p.offer || !e.pick || p[e.pick]) return p;
    return { ...p, offer: false, [e.pick]: true };
  }
  if (e.t === 'flag') {
    const i = e.v ?? p.log.length - 1, l = p.log[i];
    if (p.flagUsed || !l || l.flagged) return p;
    const score = Math.max(l.score + (l.back ?? 0), T.flagLift), log = p.log.map((x, k) => (k === i ? { ...x, score, back: 0, flagged: true } : x));
    const lap = p.q === race.slots.length ? lapFor(race, log) : p.lap; // before the lap starts, a question that was wrong drops out of it
    return { ...p, flagUsed: true, lap, done: p.done || (p.q === race.slots.length && !lap.length), dist: p.dist + score - l.score - (l.back ?? 0), log };
  }
  if (p.done || e.q !== p.q || e.t === 'cheer') return p;
  if (wormOffered(race, p)) return e.t === 'worm' ? { ...p, wormAsked: true, worm: e.v === 1 } : p;
  const single = oneTry(race, p);
  switch (e.t) {
    case 'call': return canCall(race, p) ? { ...p, called: true, staked: true, calls: p.calls - 1 } : p;
    case 'clue': return canClue(race, p) ? { ...help(race, p, 1), called: false } : p;
    case 'scout': return canScout(race, p) ? { ...help(race, p, 0), called: false, scout: false, power: [...p.power, 'scout'] } : p;
    case 'right': return finish(race, p, p.worm ? T.wormWin : worth(p), true, e.lead);
    case 'timeout': {
      if (single) return p.timeouts ? finish(race, p, T.wormMiss, false, e.lead) : { ...p, timeouts: 1 };
      const t = { ...p, called: false, timeouts: p.timeouts + 1 };
      if (p.shield && !p.ex && p.clues < T.maxClues) return help(race, { ...t, shield: false, power: [...p.power, 'shield'] }, 0, e.lead);
      return help(race, t, 1, e.lead);
    }
    case 'wrong': {
      if (single) return finish(race, p, T.wormMiss, false, e.lead);
      const n = race.slots[p.q].choices;
      if (n && (e.v === undefined || p.crossed.includes(e.v) || e.v < 0 || e.v >= n)) return p;
      const w = { ...p, called: false, wrong: p.wrong + 1, crossed: n ? [...p.crossed, e.v!] : p.crossed };
      if (p.shield && !p.ex && p.clues < T.maxClues) return help(race, { ...w, shield: false, power: [...p.power, 'shield'] }, 0, e.lead);
      return help(race, w, (n ? 2 : 1) + (p.called ? 1 : 0), e.lead);
    }
    default: return p;
  }
}

export const eventKey = (e: Ev) => `${e.p}|${String(e.q).padStart(3, '0')}|${String(e.s).padStart(4, '0')}`;
/** Any order, any repeats: the same set of events always gives the same result. */
export function fold(race: Race, events: readonly Ev[]): Record<string, Player> {
  const seen = new Map<string, Ev>();
  for (const e of events) { const k = eventKey(e), old = seen.get(k); if (!old || JSON.stringify(e) < JSON.stringify(old)) seen.set(k, e); }
  const out: Record<string, Player> = {};
  for (const e of [...seen.values()].sort((a, b) => a.s - b.s || (eventKey(a) < eventKey(b) ? -1 : 1))) out[e.p] = step(race, out[e.p] ?? newPlayer(), e);
  return out;
}
/** Someone who left glides at their own average, never above the cap. */
export function glide(p: Player, toQuestion: number): number {
  const avg = p.log.length ? Math.min(T.awayCap, p.dist / p.log.length) : T.awayCap / 2;
  return p.dist + Math.max(0, toQuestion - p.log.length) * avg;
}
