import type { Deck } from '../types.ts';
import { percent } from './percent.ts';
export type Topic = { id: string; icon: string; blurb: string; deck: Deck; about: string };
export const TOPICS: Topic[] = [
  { id: 'percent', icon: '%', deck: percent, blurb: 'Why 20% off twice is not 40% off.', about: 'Math' },
];
export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
