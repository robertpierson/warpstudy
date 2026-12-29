// Every number that changes how the game plays lives here.
export const LEVELS = [
  { name: 'Hyperspeed', points: 100 },
  { name: 'Full burn', points: 80 },
  { name: 'Cruise', points: 60 },
  { name: 'Drift', points: 40 },
  { name: 'Fresh start', points: 30 }, // right after the example
] as const;
export const T = {
  maxClues: 3, shown: 20, // shown: the answer was shown
  callBonus: 20, callsPerRace: 3,
  cleanForReward: 2, fixedForScout: 2,
  wormSlot: 6, wormWin: 180, wormMiss: 30,
  lapMost: 3, lapBack: 0.5, whyMost: 2, // the fix-it lap: how many ideas, and how much of the lost distance a right answer wins back
  tailGap: 80, tailBoost: 1.5, tailMinPoints: 60,
  flagLift: 60,
  awayCap: 60,
  fullRace: 10, quickRace: 5,
};
export const CLOCK = {
  base: 3,
  wpm: { early: 60, elementary: 110, middle: 150, high: 190, college: 210 },
  answer: { choice: 2, number: 4, text: 5, expression: 12 },
  step: { easy: 3, medium: 8, hard: 15, wormhole: 15 }, bigStep: 45,
  min: 1.75, max: 5, fallback: 2.5, cap: 480, round: 5,
  topUp: 0.5, warnAt: 0.2,
};
export type Learner = keyof typeof CLOCK.wpm;
export const LEARNERS: { id: Learner; name: string; questions: number }[] = [
  { id: 'early', name: 'Early grades', questions: 6 },
  { id: 'elementary', name: 'Elementary', questions: 8 },
  { id: 'middle', name: 'Middle school', questions: 10 },
  { id: 'high', name: 'High school', questions: 10 },
  { id: 'college', name: 'College', questions: 10 },
];
/** School years, and the kind of question each one starts with. */
export const GRADES: { id: string; name: string; learner: Learner; diff: Difficulty }[] = [
  { id: 'k2', name: 'Kindergarten to grade 2', learner: 'early', diff: 'easy' }, { id: '35', name: 'Grades 3 to 5', learner: 'elementary', diff: 'medium' }, { id: '68', name: 'Grades 6 to 8', learner: 'middle', diff: 'medium' },
  { id: '910', name: 'Grades 9 and 10', learner: 'high', diff: 'medium' }, { id: '1112', name: 'Grades 11 and 12', learner: 'high', diff: 'hard' }, { id: 'uni', name: 'College or adult', learner: 'college', diff: 'medium' },
];
export type Difficulty = 'easy' | 'medium' | 'hard';
export const DIFFICULTY: Record<Difficulty, { name: string; mix: [number, number, number]; coins: number; nearMiss: number }> = {
  easy: { name: 'Gentle', mix: [0.7, 0.3, 0], coins: 1, nearMiss: 2 },
  medium: { name: 'Medium', mix: [0.2, 0.5, 0.3], coins: 1.5, nearMiss: 1 },
  hard: { name: 'Hard', mix: [0, 0.3, 0.7], coins: 2, nearMiss: 0 },
};
export const ZONES = [
  { at: 0, name: 'Earth', icon: '🌍' },
  { at: 100, name: 'Moon', icon: '🌙' },
  { at: 200, name: 'Mars', icon: '🔴' },
  { at: 300, name: 'Jupiter', icon: '🟠' },
  { at: 400, name: 'Saturn', icon: '🪐' },
  { at: 500, name: 'Pluto', icon: '❄️' },
  { at: 600, name: 'Nearest star', icon: '⭐' },
  { at: 700, name: 'Edge of the galaxy', icon: '🌀' },
  { at: 800, name: 'Next galaxy', icon: '🌌' },
  { at: 900, name: 'The great dark', icon: '⚫' },
  { at: 1000, name: 'Edge of the universe', icon: '✨' },
] as const;
export const zoneIndex = (d: number) => Math.min(10, Math.max(0, Math.floor(d / 100 + 1e-9)));
const SAID = ['still near Earth', 'past the Moon', 'past Mars', 'past Jupiter', 'past Saturn', 'past Pluto', 'past the nearest star', 'at the edge of the galaxy', 'in the next galaxy', 'in the great dark', 'at the edge of the universe'];
/** For sentences: "You're at 340, past Jupiter." */
export const zoneSaid = (d: number) => SAID[zoneIndex(d)];
export const zoneName = (d: number) => ZONES[zoneIndex(d)].name;
export const MONEY = {
  perDistance: 0.1, newBest: 10, fixedTwo: 10, maxPaidPerDay: 2,
  price: { common: 120, uncommon: 180, rare: 250, epic: 600, legendary: 1000, cosmic: 2000 },
  crate: 200, repeat: 80,
  odds: { common: 0.42, uncommon: 0.28, rare: 0.18, epic: 0.08, legendary: 0.03, cosmic: 0.01 },
  /** How many of each the shop puts out every day. */
  shelf: { common: 3, uncommon: 3, rare: 3, epic: 2, legendary: 1, cosmic: 1 },
};
export type Rarity = keyof typeof MONEY.price;
export const XP = { race: 100, lesson: 50, fixed: 15, returned: 10, perSeason: 250, seasonLevels: 40, perPilot: 300 };
/** For one "Still know it?" flight a day. The same for any score, so there is nothing to farm. */
export const RECALL_PAY = { coins: 25, xp: 40 };
export const REVIEW_DAYS = [1, 3, 7, 14];
/** Every language the menus speak, by its own name. */
export const LANGS: Record<string, string> = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português', de: 'Deutsch', it: 'Italiano', vi: 'Tiếng Việt', tl: 'Filipino', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', zh: '中文', ja: '日本語', ko: '한국어' };
