// What the game remembers after a lesson or a race. A few clear rules, no page code.
import { DIFFICULTY, LEARNERS, LEVELS, MONEY, REVIEW_DAYS, T, XP, type Difficulty, type Learner } from './tuning.ts';
import { S, keep, today, type Idea, type PastRace, type Resume, type Run } from './save.ts';
import { limit, typical, type ClockSetting } from './clock.ts';
import { rng } from './rng.ts';
import type { Deck, Question } from './types.ts';
import type { RaceCtl } from './racectl.ts';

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
export type Trip = { topic: string; title: string; deck: Deck; before?: boolean; after?: boolean; quick: boolean; runs: Run[]; friends: boolean; again?: string[]; link?: string; host?: Resume['host']; from?: string; looked?: number; room?: string; live?: string; study?: import('./study.ts').Study };
export type Settled = { coins: number; newBest: boolean; had: number | null; xp: number; level: { from: number; to: number }; brought: number; run: Run; suggest?: { diff: Difficulty; why: string }; pace?: { clock: ClockSetting; why: string }; fixed?: { q: Question; why: string } };
const words = (n: number) => (n === 1 ? 'one' : String(n));
export const bestKey = (t: Trip | { topic: string }, n: number) => `${t.topic}|${n}`;
/** Runs once when a race ends. */
export function settle(ctl: RaceCtl, trip: Trip, now = Date.now()): Settled {
  const p = ctl.me, n = ctl.total, day = today(new Date(now)); if (S.paidDay !== day) { S.paidDay = day; S.paid = {}; }
  let paidDist = 0, brought = 0, helpedFix = 0;
  p.log.forEach((l, i) => {
    const q = ctl.questionAt(i), id = `${trip.topic}/${q.id}`, times = S.paid[id] ?? 0; if (times < MONEY.maxPaidPerDay) paidDist += l.score; S.paid[id] = times + 1;
    const k = ideaKey(trip.topic, q.card), I = (S.ideas[k] ??= { seen: 0, first: 0, clues: 0, slow: 0, last: 0 }); I.seen++; if (l.first) I.first++; I.clues += l.clues; if ((ctl.times[i] ?? 0) > typical(q, ctl.s.learner, !!ctl.s.deck.big) * 1.6) I.slow++; I.last = now;
    if (I.seen > 12) { I.seen *= 0.7; I.first *= 0.7; I.clues *= 0.7; I.slow *= 0.7; }
    const was = S.review.find((r) => r.topic === trip.topic && r.q === q.id);
    if (was) { if (l.right && l.base >= 60) { brought++; was.step++; if (was.step >= REVIEW_DAYS.length) S.review = S.review.filter((r) => r !== was); else was.due = now + REVIEW_DAYS[was.step] * DAY; } else { was.step = 0; was.due = now + REVIEW_DAYS[0] * DAY; } }
    else if (!l.flagged && (l.wrong || l.timeouts || l.base < 80)) S.review.push({ topic: trip.topic, q: q.id, step: 0, due: now + REVIEW_DAYS[0] * DAY });
    if (l.flagged && !S.retired.includes(id)) S.retired.push(id); if (l.right && l.wrong) helpedFix++; if (l.right && l.clues) S.helped[id] = q.clues[Math.min(3, l.clues) - 1];
    const ratio = (ctl.times[i] ?? 0) / typical(q, ctl.s.learner, !!ctl.s.deck.big); if (ctl.times[i]) S.pace[q.kind] = (S.pace[q.kind] ?? ratio) * 0.8 + ratio * 0.2;
    if (l.right && l.clues) mission('cluewin'); if (l.right && q.level === 'hard') mission('hard'); if (l.callHit) mission('call'); if (l.first) mission('first');
  });
  S.review = S.review.slice(-400); S.helped = Object.fromEntries(Object.entries(S.helped).slice(-300));
  const run: Run = { name: S.name || 'You', eq: { ...S.eq }, d: ctl.runLine(), own: ctl.ownClock || undefined, first: p.log.filter((l) => l.first).length, fixed: helpedFix };
  const key = bestKey(trip, n), old = S.best[key], newBest = !trip.again && p.dist > 0 && (!old || p.dist > old.dist); if (newBest) S.best[key] = { dist: p.dist, run };
  const coins = Math.round((paidDist * MONEY.perDistance) * DIFFICULTY[ctl.s.diff].coins) + (newBest ? MONEY.newBest : 0) + Math.floor(helpedFix / 2) * MONEY.fixedTwo; S.coins += coins;
  const xp = XP.race + helpedFix * XP.fixed + brought * XP.returned, from = pilotLevel(); gainXp(xp); mission('race'); mission('fixed', helpedFix); mission('back', brought); if (!S.past.some((x) => x.topic === trip.topic && today(new Date(x.when)) === day)) mission('topic');
  S.neighbors = Math.min(12, S.neighbors + 1); S.races++; S.resume = null; keep();
  const firsts = run.first!, noClue = p.log.filter((l) => l.right && !l.clues).length, d = ctl.s.diff; let suggest: Settled['suggest'], pace: Settled['pace'];
  if (d !== 'hard' && noClue >= n * 0.8) suggest = { diff: d === 'easy' ? 'medium' : 'hard', why: `You got ${noClue} of ${n} with no clues.` }; else if (d !== 'easy' && p.log.filter((l) => l.base <= LEVELS[3].points).length > n / 2) suggest = { diff: d === 'hard' ? 'medium' : 'easy', why: 'A few of these were steep.' };
  const vals = Object.values(S.pace), avg = vals.reduce((a, b) => a + b, 0) / (vals.length || 1); if (S.races >= 2 && S.set.clock === 'normal' && (avg > 2 || p.log.filter((l) => l.timeouts).length >= 2)) pace = { clock: avg > 3 ? '2' : '1.5', why: 'You like time to think.' };
  const f = p.log.findIndex((l) => l.right && l.wrong); void firsts; void words;
  return { coins, newBest, had: old ? old.dist : null, xp, level: { from, to: pilotLevel() }, brought, run, suggest, pace, fixed: f >= 0 ? { q: ctl.questionAt(f), why: ctl.questionAt(f).why } : undefined };
}
export function remember(r: PastRace) { S.past = [r, ...S.past.filter((x) => x.id !== r.id)].slice(0, 20); keep(); }
/** One true thing about a run, worked out only from its numbers. */
export function highlight(r: Run, n: number): string {
  const steps = r.d.map((v, i) => v - (i ? r.d[i - 1] : 0)), top = Math.max(0, ...steps), at = steps.indexOf(top); let row = 0, best = 0; for (const s of steps) { row = s >= 100 ? row + 1 : 0; best = Math.max(best, row); }
  if (top >= T.wormWin) return 'Came through the Wormhole'; if (r.fixed && r.fixed >= 2) return `Fixed ${r.fixed} mistakes mid-flight`; if (best >= 3) return `${best} Hyperspeed answers in a row`;
  if (r.first && r.first >= n * 0.6) return `Got ${r.first} of ${n} on the first try`; if (steps.length > 3 && steps.at(-1)! >= 80) return 'Finished with a big surge'; if (r.fixed) return 'Turned a wrong guess into a right answer'; return top > 0 ? `Best jump: ${top} on question ${at + 1}` : 'Flew the whole way';
}
/** The clue that got you there last time comes first. Never in a friends race, where everyone gets the same order. */
export const helpfulFirst = (topic: string, q: Question): Question => { const i = q.clues.indexOf(S.helped[`${topic}/${q.id}`]); return i < 1 ? q : { ...q, clues: [q.clues[i], ...q.clues.filter((_, k) => k !== i)] as Question['clues'] }; };
/** Honest rough minutes: typical answer time with a bit of slack, plus reading the feedback. */
export const raceMinutes = (qs: Question[], learner: keyof typeof import('./tuning.ts').CLOCK.wpm, big: boolean) => Math.max(1, Math.round(qs.reduce((a, q) => a + Math.min(limit(q, learner, big), typical(q, learner, big) * 1.4) + 12, 0) / 60));
export const topicMinutes = (d: Deck, quick: boolean) => { const n = d.big ? (quick ? 4 : 6) : quick ? T.quickRace : LEARNERS.find((l) => l.id === S.set.learner)!.questions; return 3 + d.lesson.cards.length * 0.5 + raceMinutes(d.questions.filter((q) => !q.twinOf && q.level === 'medium').slice(0, n), S.set.learner, !!d.big); };
