// What the game remembers after a lesson or a race. A few clear rules, no page code.
import { DIFFICULTY, LEARNERS, LEVELS, MONEY, REVIEW_DAYS, T, XP, type Difficulty, type Learner } from './tuning.ts';
import { S, keep, today, type Idea, type PastRace, type Resume, type Run } from './save.ts';
import { limit, typical, type ClockSetting } from './clock.ts';
import { rng } from './rng.ts';
import type { Deck, Question } from './types.ts';
import { ideaOf, type RaceCtl, type Runner } from './racectl.ts';
import { missed, type Player } from './engine.ts';
import { flown } from './sky.ts';
import { topicById } from './topics/index.ts';

const DAY = 86400000;
export const ideaKey = (topic: string, card: number) => `${topic}#${card}`;
export type State = 'new' | 'shaky' | 'solid';
/** Solid: mostly right first try with little help. New: seen fewer than two times. */
export function ideaState(i?: Idea): State { if (!i || i.seen < 2) return 'new'; return i.first / i.seen >= 0.7 && i.clues / i.seen < 0.6 ? 'solid' : 'shaky'; }
/** Questions to put first: due reviews, then mostly shaky ideas, some new, a little solid. */
export function wants(topic: string, deck: Deck, seed: number, now = Date.now()): string[] {
  const due = S.review.filter((r) => r.topic === topic && r.due <= now).map((r) => r.q), r = rng(seed), p = { shaky: 0.65, new: 0.3, solid: 0.08 };
  if (!deck.lesson.cards.some((_, i) => S.ideas[ideaKey(topic, i)])) return due;
  return [...due, ...deck.questions.filter((q) => !q.twinOf && !due.includes(q.id) && r() < p[ideaState(S.ideas[ideaKey(topic, q.card)])]).map((q) => q.id)];
}
export const pilotLevel = (xp = S.xp) => Math.floor(xp / XP.perPilot) + 1;
export const seasonLevel = (xp = S.xp) => Math.min(XP.seasonLevels, Math.floor(xp / XP.perSeason));
/** XP only ever goes up. */
export function gainXp(n: number): { from: number; to: number } { const from = pilotLevel(); S.xp += Math.max(0, Math.round(n)); return { from, to: pilotLevel() }; }
export function lessonDone(topic: string): number { if (S.lessons.includes(topic)) return 0; S.lessons.push(topic); S.lessons = S.lessons.slice(-300); gainXp(XP.lesson); mission('lesson'); keep(); return XP.lesson; }
export const MISSIONS: { id: string; text: string; need: number; on: string }[] = [
  { id: 'fix3', text: 'Fix 3 mistakes', need: 3, on: 'fixed' }, { id: 'lesson1', text: 'Finish one lesson', need: 1, on: 'lesson' }, { id: 'race1', text: 'Finish a race', need: 1, on: 'race' },
  { id: 'first5', text: 'Get 5 right on the first try', need: 5, on: 'first' }, { id: 'back2', text: 'Bring back 2 missed questions', need: 2, on: 'back' }, { id: 'clue2', text: 'Take a clue, then get it right, 2 times', need: 2, on: 'cluewin' },
  { id: 'hard3', text: 'Get 3 hard questions right', need: 3, on: 'hard' }, { id: 'call1', text: 'Call one and land it', need: 1, on: 'call' }, { id: 'after1', text: 'Get an "after" question right', need: 1, on: 'after' }, { id: 'topics2', text: 'Race 2 different topics', need: 2, on: 'topic' },
];
export const MISSION_PAY = { coins: 30, xp: 40 };
/** Three a day. Old ones simply change, and nothing is lost. */
export function missionsToday(day = today()) {
  const m = S.missions; if (m.day === day && m.list.length === 3) return m;
  const r = rng('m' + day), all = MISSIONS.map((x) => x.id), list: string[] = []; while (list.length < 3) { const x = all.splice(Math.floor(r() * all.length), 1)[0]; list.push(x); }
  S.missions = { day, list, got: {}, swapped: false, done: [] }; keep(); return S.missions;
}
export const swapMission = (id: string) => { const m = missionsToday(); if (m.swapped || m.done.includes(id)) return; const free = MISSIONS.filter((x) => !m.list.includes(x.id)), r = rng(m.day + id); m.list = m.list.map((x) => (x === id ? free[Math.floor(r() * free.length)].id : x)); m.swapped = true; keep(); };
export const missionNews: string[] = [];
export function mission(on: string, n = 1) {
  if (n <= 0) return; const m = missionsToday();
  for (const id of m.list) { const x = MISSIONS.find((y) => y.id === id); if (!x || x.on !== on || m.done.includes(id)) continue; m.got[id] = Math.min(x.need, (m.got[id] ?? 0) + n); if (m.got[id] >= x.need) { m.done.push(id); S.coins += MISSION_PAY.coins; gainXp(MISSION_PAY.xp); missionNews.push(x.text); } }
  keep();
}
export type Understood = { card: number; state: 'knew' | 'fixed' | 'shaky'; why: string; n: number; m: number };
/** What this race showed about each idea, and nothing more. Knew: right with no miss and at most one small clue. Fixed: needed help, then got new facts right alone. Everything else is still shaky. The last question, when it was asked, counts as one more new question on its idea. */
export function understood(ctl: RaceCtl, end?: { card: number; right: boolean; fresh?: boolean }): Understood[] {
  const by = new Map<number, Player['log']>(); ctl.me.log.forEach((l, i) => { if (!l.flagged) { const c = ideaOf(ctl.s.deck, ctl.questionAt(i)); by.set(c, [...(by.get(c) ?? []), l]); } });
  return [...by].map(([card, ls]) => {
    const missed = (l: Player['log'][number]) => !l.right || !!l.wrong || !!l.timeouts || !!l.ex || l.clues > 1, n = ls.filter((l) => l.first).length, m = ls.length, last = ls.findLastIndex(missed), miss = ls[last], asked = end?.card === card && (end.right || !end.fresh) ? end.right : undefined; // a miss in a new place takes nothing away from what this race showed
    if (asked === false) return { card, state: 'shaky' as const, n, m, why: 'You missed the last question on it. Now try a new one.' };
    const lap = ls.find((l) => l.lap !== undefined)?.lap; if (lap === false) return { card, state: 'shaky' as const, n, m, why: 'It came back with new facts, and it needs one more go.' };
    if (last < 0 && n) return { card, state: 'knew' as const, n, m, why: n < m ? 'Right every time, with one small clue.' : m === 1 ? 'Right on the first try.' : 'Right on the first try, {n} of {m}.' };
    if (last >= 0 && (asked || lap || ls.slice(last + 1).some((l) => l.first))) return { card, state: 'fixed' as const, n, m, why: 'You missed it, then got a new one right on your own.' };
    return { card, state: 'shaky' as const, n, m, why: last < 0 ? 'You got it with a clue. Try one without.' : miss.ex && miss.right ? 'You got it after the example. Now try one from the start.' : miss.right ? 'You found the way with clues. Now try one without.' : 'You saw every step. Now try a new one.' };
  });
}
/** What someone said, ready for a sentence. */
export const quoted = (q: Question, s: string) => (q.kind === 'expression' ? `[[${s}]]` : `"${s}"`);
/** Up to three questions on one idea, with facts this race didn't use. */
export function practice(ctl: RaceCtl, card: number): Question[] {
  const seen = new Set([...ctl.s.order, ...ctl.me.lap.map((i) => ctl.fixes[i]!)].map((q) => q.id)), all = ctl.s.deck.questions.filter((q) => ideaOf(ctl.s.deck, q) === card && q.level !== 'wormhole' && !S.retired.includes(`${ctl.s.topic}/${q.id}`)), fresh = all.filter((q) => !seen.has(q.id)), got = new Set<string>();
  return [...fresh.filter((q) => !seen.has(q.twinOf ?? '')), ...fresh, ...all].filter((q) => { const k = q.twinOf ?? q.id; if (got.has(k)) return false; got.add(k); return true; }).slice(0, 3);
}
export type Ask = { card: number; q: Question; who: string | null };
/** For each idea you missed, a friend who got that same question, read from how far they flew on it. A different friend each time when there is one. Only the main questions count, never the lap or the Wormhole. */
export function askWho(ctl: RaceCtl, runners: Runner[] = ctl.runners): Ask[] {
  const others = runners.filter((r) => r.id !== 'maker' && r.kind !== 'best' && r.run), used = new Map<Runner, number>(), out: Ask[] = []; if (!others.length) return out;
  const jump = (r: Runner, i: number) => r.run!.d[i] - (i ? r.run!.d[i - 1] : 0), got = (r: Runner, i: number) => i < r.run!.d.length && jump(r, i) >= 80 && !(ctl.s.worm && i === T.wormSlot && jump(r, i) >= T.wormWin);
  const mine = ctl.me.log.map((l, i) => ({ l, i, q: ctl.questionAt(i) })).filter(({ l }) => !l.worm && missed(l));
  for (const card of new Set(mine.map((x) => ideaOf(ctl.s.deck, x.q)))) {
    const here = mine.filter((x) => ideaOf(ctl.s.deck, x.q) === card), can = here.flatMap((x) => others.filter((r) => got(r, x.i)).map((r) => ({ r, x }))).sort((a, b) => (used.get(a.r) ?? 0) - (used.get(b.r) ?? 0))[0];
    if (can) { used.set(can.r, (used.get(can.r) ?? 0) + 1); out.push({ card, q: can.x.q, who: can.r.name }); } else if (others.every((r) => r.run!.d.length >= ctl.total)) out.push({ card, q: here[0].q, who: null }); // someone still flying might get it
  }
  return out;
}
export type Trip = { guess?: number; /** no clock for this one */ calm?: boolean; fresh?: boolean; said?: { before?: string; after?: string }; topic: string; title: string; deck: Deck; before?: boolean; after?: boolean; quick: boolean; runs: Run[]; friends: boolean; again?: string[]; link?: string; host?: Resume['host']; from?: string; looked?: number; room?: string; live?: string; study?: import('./study.ts').Study };
export type Settled = { coins: number; newBest: boolean; had: number | null; xp: number; level: { from: number; to: number }; brought: number; run: Run; suggest?: { diff: Difficulty; why: string }; pace?: { clock: ClockSetting; why: string } };
const words = (n: number) => (n === 1 ? 'one' : String(n));
export const bestKey = (t: Trip | { topic: string }, n: number) => `${t.topic}|${n}`;
/** Runs once when a race ends. */
export function settle(ctl: RaceCtl, trip: Trip, now = Date.now()): Settled {
  const p = ctl.me, n = ctl.total, day = today(new Date(now)); if (S.paidDay !== day) { S.paidDay = day; S.paid = {}; }
  let paidDist = 0, brought = 0, helpedFix = 0;
  p.log.forEach((l, i) => {
    const q = ctl.questionAt(i), id = `${trip.topic}/${q.id}`, times = S.paid[id] ?? 0; if (times < MONEY.maxPaidPerDay) paidDist += l.score + (l.back ?? 0); S.paid[id] = times + 1;
    const k = ideaKey(trip.topic, q.card), I = (S.ideas[k] ??= { seen: 0, first: 0, clues: 0, slow: 0, last: 0 }); I.seen++; if (l.first) I.first++; I.clues += l.clues; if ((ctl.times[i] ?? 0) > typical(q, ctl.s.learner, !!ctl.s.deck.big) * 1.6) I.slow++; I.last = now;
    if (I.seen > 12) { I.seen *= 0.7; I.first *= 0.7; I.clues *= 0.7; I.slow *= 0.7; }
    const was = S.review.find((r) => r.topic === trip.topic && r.q === q.id);
    if (was) { if (l.right && l.base >= 60) { brought++; was.step++; if (was.step >= REVIEW_DAYS.length) S.review = S.review.filter((r) => r !== was); else was.due = now + REVIEW_DAYS[was.step] * DAY; } else { was.step = 0; was.due = now + REVIEW_DAYS[0] * DAY; } }
    else if (!l.flagged && (l.wrong || l.timeouts || l.base < 80)) S.review.push({ topic: trip.topic, q: q.id, step: 0, due: now + REVIEW_DAYS[0] * DAY });
    if (l.flagged && !S.retired.includes(id)) S.retired.push(id); if (l.lap || (l.right && l.wrong)) helpedFix++;
    const ratio = (ctl.times[i] ?? 0) / typical(q, ctl.s.learner, !!ctl.s.deck.big); if (ctl.times[i]) S.pace[q.kind] = (S.pace[q.kind] ?? ratio) * 0.8 + ratio * 0.2;
    if (l.right && l.clues) mission('cluewin'); if (l.right && q.level === 'hard') mission('hard'); if (l.callHit) mission('call'); if (l.first) mission('first');
  });
  S.review = S.review.slice(-400);
  if (topicById(trip.topic) || S.decks[trip.topic]) flown(S, trip.topic, ctl.s.deck, p.log.map((l, i) => ({ l, q: ctl.questionAt(i), also: l.lap === undefined ? undefined : ctl.fixes[i] })), now);
  const run: Run = { name: S.name || 'You', eq: { ...S.eq }, d: ctl.runLine(), own: ctl.ownClock || undefined, first: p.log.filter((l) => l.first).length, fixed: helpedFix };
  const key = bestKey(trip, n), old = S.best[key], newBest = !trip.again && p.dist > 0 && (!old || p.dist > old.dist); if (newBest) S.best[key] = { dist: p.dist, run };
  const coins = Math.round((paidDist * MONEY.perDistance) * DIFFICULTY[ctl.s.diff].coins) + (newBest ? MONEY.newBest : 0) + Math.floor(helpedFix / 2) * MONEY.fixedTwo; S.coins += coins;
  const xp = XP.race + helpedFix * XP.fixed + brought * XP.returned, from = pilotLevel(); gainXp(xp); mission('race'); mission('fixed', helpedFix); mission('back', brought); if (!S.past.some((x) => x.topic === trip.topic && today(new Date(x.when)) === day)) mission('topic');
  S.races++; S.resume = null; keep();
  const firsts = run.first!, noClue = p.log.filter((l) => l.right && !l.clues).length, d = ctl.s.diff; let suggest: Settled['suggest'], pace: Settled['pace'];
  if (d !== 'hard' && noClue >= n * 0.8) suggest = { diff: d === 'easy' ? 'medium' : 'hard', why: `You got ${noClue} of ${n} with no clues.` }; else if (d !== 'easy' && p.log.filter((l) => l.base <= LEVELS[3].points).length > n / 2) suggest = { diff: d === 'hard' ? 'medium' : 'easy', why: 'A few of these were steep.' };
  const vals = Object.values(S.pace), avg = vals.reduce((a, b) => a + b, 0) / (vals.length || 1); if (S.races >= 2 && S.set.clock === 'normal' && (avg > 2 || p.log.filter((l) => l.timeouts).length >= 2)) pace = { clock: avg > 3 ? '2' : '1.5', why: 'You like time to think.' };
  void firsts; void words;
  return { coins, newBest, had: old ? old.dist : null, xp, level: { from, to: pilotLevel() }, brought, run, suggest, pace };
}
export function remember(r: PastRace) { S.past = [r, ...S.past.filter((x) => x.id !== r.id)].slice(0, 20); keep(); }
/** One true thing about a run, worked out only from its numbers. */
export function highlight(r: Run, n: number): string {
  if (r.d.length > n && r.d[n] > r.d[n - 1]) return 'Won distance back in the fix-it lap';
  const steps = r.d.slice(0, n).map((v, i) => v - (i ? r.d[i - 1] : 0)), top = Math.max(0, ...steps), at = steps.indexOf(top); let row = 0, best = 0; for (const s of steps) { row = s >= 100 ? row + 1 : 0; best = Math.max(best, row); }
  if (top >= T.wormWin) return 'Came through the Wormhole'; if (r.fixed && r.fixed >= 2) return `Fixed ${r.fixed} mistakes mid-flight`; if (best >= 3) return `${best} Hyperspeed answers in a row`;
  if (r.first && r.first >= n * 0.6) return `Got ${r.first} of ${n} on the first try`; if (steps.length > 3 && steps.at(-1)! >= 80) return 'Finished with a big surge'; if (r.fixed) return 'Turned a wrong guess into a right answer'; return top > 0 ? `Best jump: ${top} on question ${at + 1}` : 'Flew the whole way';
}
/** Honest rough minutes: typical answer time with a bit of slack, plus reading the feedback. */
export const raceMinutes = (qs: Question[], learner: keyof typeof import('./tuning.ts').CLOCK.wpm, big: boolean) => Math.max(1, Math.round(qs.reduce((a, q) => a + Math.min(limit(q, learner, big), typical(q, learner, big) * 1.4) + 12, 0) / 60));
export const topicMinutes = (d: Deck, quick: boolean) => { const n = d.big ? (quick ? 4 : 6) : quick ? T.quickRace : LEARNERS.find((l) => l.id === S.set.learner)!.questions; return 3 + d.lesson.cards.length * 0.5 + raceMinutes(d.questions.filter((q) => !q.twinOf && q.level === 'medium').slice(0, n), S.set.learner, !!d.big); };
