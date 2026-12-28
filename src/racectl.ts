// One race for one player: which question is up, the clock, and what each answer does. No page code here.
import { type Ev, type Player, type Race, canCall, canClue, canScout, distAt, inLap, lapBack, newPlayer, oneTry, scale, step, wormOffered, worth } from './engine.ts';
import { type Clock, type ClockSetting, go, limit, newClock, ready, start, stop, tick, topUp } from './clock.ts';
import { checkAnswer, checkChoice, evaluate, mistakeWhy, sameGuess } from './answers.ts';
import { DIFFICULTY, LEARNERS, LEVELS, T, type Difficulty, type Learner } from './tuning.ts';
import { rng, shuffle } from './rng.ts';
import { exampleFor, exampleProblem } from './example.ts';
import { SLIPS } from './topics/slips.ts';
import type { Deck, Question } from './types.ts';
import type { Equip, Resume, Run } from './save.ts';

export type Setup = { topic: string; deck: Deck; diff: Difficulty; learner: Learner; quick: boolean; clock: ClockSetting; hostClock?: ClockSetting; ready?: boolean; seed: number; order: Question[]; worm?: Question; friends: boolean; note?: string };
export type Runner = { id: string; name: string; kind: 'recorded' | 'live' | 'away' | 'best'; eq: Equip; run?: Run; dist?: (q: number) => number; now?: (q: number) => number };

/** Picks the questions: the right mix, not too many choices, retired ones left out, wanted ones first. */
export function pickQuestions(deck: Deck, o: { diff: Difficulty; learner: Learner; quick: boolean; seed: number; first?: boolean; skip?: string[]; want?: string[] }): { order: Question[]; worm?: Question; note?: string } {
  const r = rng(o.seed), ok = (q: Question) => !q.twinOf && !o.skip?.includes(q.id) && !o.skip?.includes(q.ask), all = deck.questions.filter((q) => ok(q) && q.level !== 'wormhole');
  const size = deck.big ? (o.quick ? 4 : 6) : o.quick ? T.quickRace : LEARNERS.find((l) => l.id === o.learner)!.questions, n = Math.min(size, all.length), mix = DIFFICULTY[o.diff].mix;
  const want = [Math.round(mix[0] * n), Math.round(mix[1] * n), 0]; want[2] = n - want[0] - want[1]; if (want[2] < 0) { want[1] += want[2]; want[2] = 0; }
  const levels = ['easy', 'medium', 'hard'] as const, out: Question[] = [], maxChoice = o.learner === 'early' ? n : Math.floor(n / 2); let short = false;
  const pool = levels.map((l) => { const s = shuffle(all.filter((q) => q.level === l), r); return s.sort((a, b) => Number(o.want?.includes(b.id) ?? false) - Number(o.want?.includes(a.id) ?? false)); });
  const choices = () => out.filter((q) => q.kind === 'choice').length;
  const take = (li: number, strict: boolean): boolean => { const p = pool[li]; let i = p.findIndex((q) => (o.learner === 'early' ? q.kind === 'choice' : q.kind !== 'choice' || choices() < maxChoice)); if (i < 0 && !strict) i = p.length ? 0 : -1; if (i < 0) return false; out.push(p.splice(i, 1)[0]); return true; };
  if (o.first && ok(deck.questions[0]) && deck.questions[0].level !== 'wormhole') { const li = levels.indexOf(deck.questions[0].level as 'easy'); pool[li] = pool[li].filter((q) => q !== deck.questions[0]); out.push(deck.questions[0]); want[want[li] ? li : want.indexOf(Math.max(...want))]--; }
  want.forEach((w, li) => { for (let k = 0; k < w; k++) if (!take(li, true)) { const near = [li, ...(li === 0 ? [1, 2] : li === 1 ? [0, 2] : [1, 0])]; if (near.some((x) => take(x, true)) || near.some((x) => take(x, false))) short ||= pool[li].length === 0; } });
  const rank = { easy: 0, medium: 1, hard: 2, wormhole: 3 }, head = o.first ? out.slice(0, 1) : [], rest = out.slice(head.length).map((q, i) => ({ q, k: rank[q.level] + r() * 1.1 + i * 1e-6 })).sort((a, b) => a.k - b.k).map((x) => x.q);
  const worms = deck.questions.filter((q) => ok(q) && q.level === 'wormhole' && q.kind !== 'choice');
  // questions made from the same line of notes stay at least 3 apart when they can
  const order = [...head]; while (rest.length) { const i = deck.plain ? rest.findIndex((q) => !order.slice(-2).some((o) => o.source === q.source)) : 0; order.push(...rest.splice(Math.max(0, i), 1)); }
  return { order, worm: n === T.fullRace && worms.length ? worms[Math.floor(r() * worms.length)] : undefined, note: short ? `This set is short on ${DIFFICULTY[o.diff].name.toLowerCase()} questions, so the nearest ones fill in.` : undefined };
}
export const twinOf = (deck: Deck, q: Question): Question => deck.questions.find((x) => x.twinOf === q.id) ?? q;

/** The question that brings an idea back: its twin, or another question on the same idea that isn't in this race. Never the facts of its solved example. */
/** Which idea a question is on. In plain notes one lesson card stands for several lines, so there each line is its own idea, known by its first question. */
export const ideaOf = (deck: Deck, q: Question) => (deck.plain ? deck.questions.findIndex((x) => x.source === q.source) : q.card);
/** What to call that idea on the results. */
export const ideaName = (deck: Deck, idea: number) => (deck.plain ? deck.questions[idea]?.source : deck.lesson.cards[idea]?.name) ?? '';
export function fixFor(deck: Deck, q: Question, used: string[]): Question | undefined {
  const e = exampleFor(deck, q), fits = (x: Question) => !used.includes(x.id) && x.id !== q.id && ideaOf(deck, x) === ideaOf(deck, q) && (!e || exampleProblem(e, x) !== 'same facts');
  return deck.questions.find((x) => x.twinOf === q.id && fits(x)) ?? deck.questions.find((x) => !x.twinOf && x.level !== 'wormhole' && x.id !== q.twinOf && fits(x)) ?? deck.questions.find((x) => x.id === q.twinOf && fits(x));
}
/** The wrong answer a slip leads to. Sums are worked out, as a fraction when they don't come out whole. */
export function slipGuess(q: Question, g: string): string {
  if (q.kind === 'text' || q.kind === 'expression' || q.choices?.includes(g)) return g; const v = evaluate(g); let d = 1; while (d < 2000 && Math.abs(v * d - Math.round(v * d)) > 1e-9) d++;
  return d > 1 ? `${Math.round(v * d)}/${d}` : String(Math.round(v));
}
/** Three short reasons for a known wrong answer, the real one first. Nothing when there is no clean set. */
export function slipFor(topic: string, q: Question, input: string): string[] | undefined {
  const list = SLIPS[topic]?.[q.id]; if (!list || !mistakeWhy(q, input)) return; const i = list.findIndex(([g]) => sameGuess(q, slipGuess(q, g), input));
  return i < 0 ? undefined : [list[i][1], ...list.filter((_, k) => k !== i).slice(0, 2).map((x) => x[1])];
}
export type Result = { v: 'right' | 'wrong' | 'again' | 'help' | 'time'; say: string; reveal: boolean; gained: number; log?: Player['log'][number]; near?: boolean; example?: boolean };
export class RaceCtl {
  race: Race; me: Player = newPlayer(); events: Ev[] = []; clock!: Clock; tried: string[] = []; firstGuess: Record<number, string> = {}; reveal: Result | null = null; private near = 0; runners: Runner[] = []; private seq = 0; perm: number[] = []; spent = 0; times: number[] = []; ownClock: boolean; onEvent?: (e: Ev) => void; isWord?: (w: string) => boolean; extraSpelling = false; lastSlot = -1; example = false; fixes: (Question | undefined)[]; lapSaid: Record<number, string> = {}; private whys: number[] = [];
  constructor(public s: Setup, public id = 'me') { const ids = s.order.map((q) => q.id); this.fixes = s.order.map((q) => fixFor(s.deck, q, ids)); this.race = { slots: s.order.map((q, i) => ({ choices: q.choices?.length ?? 0, worm: i === T.wormSlot && !!s.worm, card: ideaOf(s.deck, q), ...(this.fixes[i] ? { fix: this.fixes[i]!.choices?.length ?? 0 } : {}) })) }; this.ownClock = !!s.hostClock && s.hostClock !== s.clock; this.arm(); }
  get slot() { return this.reveal ? this.lastSlot : this.me.q; }
  get offered() { return !this.reveal && wormOffered(this.race, this.me); }
  /** The question the fix-it lap brings back now, or -1. */
  get lapAt() { return inLap(this.race, this.me) ? this.me.lap[this.me.q - this.total] : -1; }
  /** The question on screen now. */
  get q(): Question { if (this.reveal) return this.shown; const m = this.me; if (this.lapAt >= 0) return this.fixes[this.lapAt]!; return m.worm && this.s.worm ? this.s.worm : this.s.order[Math.min(m.q, this.s.order.length - 1)]; }
  private shown!: Question;
  questionAt(i: number): Question { return this.me.log[i]?.worm && this.s.worm ? this.s.worm : this.s.order[i]; }
  get total() { return this.s.order.length; }
  get dist() { return Math.round(this.me.dist * scale(this.race)); }
  get points() { return Math.round((this.me.worm ? T.wormWin : this.lapAt >= 0 ? lapBack(this.me.log[this.lapAt]) : worth(this.me)) * scale(this.race)); }
  get can() { const o = !this.reveal && !this.offered; return { call: o && canCall(this.race, this.me), clue: o && canClue(this.race, this.me), scout: o && canScout(this.race, this.me) }; }
  get single() { return oneTry(this.race, this.me); }
  private arm() { const q = this.q; this.shown = q; this.clock = newClock(limit(q, this.s.learner, !!this.s.deck.big), this.s.clock, !!this.s.ready); this.example = this.me.ex; if (this.example) this.clock = stop(this.clock, 'example'); this.tried = []; this.near = 0; this.spent = 0; const n = q.choices?.length ?? 0; this.perm = shuffle([...Array(n).keys()], rng(`${this.s.seed}|${q.id}`)); }
  /** Farthest plain distance any other player had at this question. */
  lead() { return Math.max(0, ...this.runners.filter((r) => r.kind !== 'best').map((r) => this.runnerAt(r, this.me.q))); }
  runnerAt(r: Runner, q: number): number { if (r.dist) return r.dist(q); const d = r.run?.d ?? []; if (!d.length || q <= 0) return 0; return this.me.done ? d[d.length - 1] : d[Math.min(q, d.length) - 1]; }
  shownAt(r: Runner, q = this.me.q) { return Math.round((r.now ? r.now(q) : this.runnerAt(r, q)) * scale(this.race)); }
  send(e: Omit<Ev, 'p' | 's' | 'q'> & { q?: number }): Player { const ev: Ev = { p: this.id, q: this.me.q, s: this.seq++, ...e }, was = this.me; this.me = step(this.race, was, ev); if (this.me !== was) { this.events.push(ev); this.onEvent?.(ev); } return was; }
  private finishIf(was: Player, v: Result['v'], say: string): Result {
    const lap = inLap(this.race, was); if (this.me.log.length > was.log.length || (lap && this.me.q > was.q)) { this.lastSlot = was.q; this.times.push(this.spent); this.reveal = { v, say, reveal: true, gained: Math.round((this.me.dist - was.dist) * scale(this.race)), log: this.me.log[lap ? was.lap[was.q - this.total] : this.me.log.length - 1] }; this.clock = stop(this.clock, 'feedback'); return this.reveal; }
    this.clock = topUp(this.clock); if (this.me.ex && !was.ex) { this.openExample(); return { v, say, reveal: false, gained: 0, example: true }; } return { v, say, reveal: false, gained: 0 };
  }
  /** A solved problem like this one. The clock waits. */
  openExample() { this.example = true; this.hold('example', true); }
  closeExample() { this.example = false; this.hold('example', false); }
  /** "What went wrong?" after a known mistake: two a race at most, once a question, and never when there is an example. It changes nothing else. */
  askWhy(r: Result, guess: string): { real: string; picks: string[] } | null {
    if (r.v !== 'wrong' || r.reveal || r.example || this.me.ex || this.single || this.whys.length >= T.whyMost || this.whys.includes(this.me.q)) return null;
    const list = slipFor(this.s.topic, this.q, guess); if (!list) return null; this.whys.push(this.me.q); this.hold('why', true); return { real: list[0], picks: shuffle(list, rng(`${this.s.seed}|why|${this.q.id}`)) };
  }
  private wrongSay(input: string) { return mistakeWhy(this.q, input) ?? (this.me.clues < T.maxClues && !this.single && !this.me.ex ? 'Not that one. Here\'s a clue.' : 'Not that one.'); }
  answer(input: string): Result {
    if (this.reveal || this.offered || this.me.done) return { v: 'again', say: '', reveal: false, gained: 0 };
    if (this.lapAt >= 0) this.lapSaid[ideaOf(this.s.deck, this.q)] = input;
    const q = this.q, free = this.extraSpelling ? 99 : DIFFICULTY[this.s.diff].nearMiss, j = checkAnswer(q, input, { nearLeft: free - this.near, isWord: this.isWord, tried: this.tried, deckAnswers: this.s.deck.questions.filter((x) => x.kind === 'text' && x.answer !== q.answer && !q.accept.includes(x.answer)).map((x) => x.answer) });
    if (j.v === 'again') { if (j.near) this.near++; return { v: 'again', say: j.say ?? 'Try that again.', reveal: false, gained: 0, near: j.near }; }
    if (j.v === 'right') return this.finishIf(this.send({ t: 'right', lead: this.lead() }), 'right', q.why);
    this.tried.push(input); this.firstGuess[this.me.q] ??= input; const why = mistakeWhy(q, input) ?? j.say ?? this.wrongSay(input); return this.finishIf(this.send({ t: 'wrong', lead: this.lead() }), 'wrong', why);
  }
  choose(i: number): Result {
    if (this.reveal || this.offered || this.me.done || this.me.crossed.includes(i)) return { v: 'again', say: 'That one is crossed out.', reveal: false, gained: 0 };
    if (this.lapAt >= 0) this.lapSaid[ideaOf(this.s.deck, this.q)] = this.q.choices![i];
    const q = this.q; if (checkChoice(q, i)) return this.finishIf(this.send({ t: 'right', lead: this.lead() }), 'right', q.why);
    this.firstGuess[this.me.q] ??= q.choices![i]; const why = this.wrongSay(q.choices![i]); return this.finishIf(this.send({ t: 'wrong', v: i, lead: this.lead() }), 'wrong', why);
  }
  clue(): Result { return this.finishIf(this.send({ t: 'clue' }), 'help', ''); }
  scout(): Result { return this.finishIf(this.send({ t: 'scout' }), 'help', ''); }
  call() { this.send({ t: 'call' }); }
  worm(yes: boolean) { this.send({ t: 'worm', v: yes ? 1 : 0 }); this.arm(); }
  pick(p: 'shield' | 'scout') { this.send({ t: 'pick', pick: p }); }
  timeout(): Result { return this.finishIf(this.send({ t: 'timeout', lead: this.lead() }), 'time', this.single ? 'Time is up, and you can still answer.' : 'Here\'s some help.'); }
  /** "Show me how": help, or the worked answer when there is only one try. */
  giveUp(): Result { if (this.single && !this.me.timeouts) this.send({ t: 'timeout' }); return this.timeout(); }
  /** "This question is wrong": lifts it to 60 once a race and retires it. */
  flag(): number { const was = this.me.dist; this.send({ t: 'flag', v: this.lastSlot >= this.total ? this.me.lap[this.lastSlot - this.total] : this.lastSlot }); return Math.round((this.me.dist - was) * scale(this.race)); }
  next() { if (!this.reveal) return; this.reveal = null; if (!this.me.done) this.arm(); }
  startClock() { this.clock = start(this.clock); }
  readyClock() { this.clock = ready(this.clock); }
  hold(why: string, on: boolean) { this.clock = on ? stop(this.clock, why) : go(this.clock, why); }
  tick(ms: number) { if (!this.reveal && !this.clock.stops.length) this.spent += ms / 1000; const r = tick(this.clock, ms); this.clock = r.clock; return r.event; }
  /** Cumulative plain distance after each question, then one more number after a fix-it lap. */
  runLine(): number[] { const d = [...Array(this.me.log.length).keys()].map((i) => distAt(this.me, i + 1)); return this.me.q > this.total ? [...d, this.me.dist] : d; }
  resume(): Resume { return { topic: this.s.topic, diff: this.s.diff, learner: this.s.learner, quick: this.s.quick, clock: this.s.clock, seed: this.s.seed, order: this.s.order.map((q) => q.id), worm: this.s.worm?.id, events: this.events, when: Date.now(), friends: this.s.friends, others: this.runners.filter((r) => r.run && r.kind === 'recorded').map((r) => r.run!) }; }
  restore(events: unknown[]) { if (events.length) this.whys = Array(T.whyMost).fill(-1); // ponytail: a reopened race asks no more, so two is never passed
    for (const e of events.slice(0, 500)) { const x = e as Ev; if (x && typeof x === 'object' && typeof x.t === 'string' && Number.isInteger(x.q)) { this.me = step(this.race, this.me, { ...x, p: this.id }); this.events.push({ ...x, p: this.id }); this.seq = Math.max(this.seq, (x.s | 0) + 1); } } this.arm(); }
}
export const levelName = (p: Player) => LEVELS[p.level].name;
