import type { Deck } from '../types.ts';
import { percent } from './percent.ts';
import { cells } from './cells.ts';
import { ww1 } from './ww1.ts';
import { deriv } from './deriv.ts';
export type Topic = { id: string; icon: string; blurb: string; deck: Deck; about: string };
export const TOPICS: Topic[] = [
  { id: 'percent', icon: '%', deck: percent, blurb: 'Why 20% off twice is not 40% off.', about: 'Math' },
  { id: 'cells', icon: 'X', deck: cells, blurb: 'How one cell becomes two, with nothing missing.', about: 'Biology' },
  { id: 'ww1', icon: '!', deck: ww1, blurb: 'How one shooting pulled in half the world.', about: 'History' },
  { id: 'deriv', icon: 'd', deck: deriv, blurb: 'Big problems, fewer of them, more time.', about: 'Calculus' },
];
export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
