import type { Deck } from '../types.ts';
import { percent } from './percent.ts';
import { cells } from './cells.ts';
import { ww1 } from './ww1.ts';
import { deriv } from './deriv.ts';
import { fractions } from './fractions.ts';
import { photo } from './photo.ts';
import { supply } from './supply.ts';
import { llm } from './llm.ts';
import { ten } from './ten.ts';
import { EXAMPLES } from './examples.ts';
import { ALIKE, newWorlds } from './newworld.ts';
export type Topic = { id: string; icon: string; blurb: string; deck: Deck; about: string };
export const TOPICS: Topic[] = [
  { id: 'percent', icon: '%', deck: percent, blurb: 'Why 20% off twice is not 40% off.', about: 'Math' },
  { id: 'cells', icon: 'X', deck: cells, blurb: 'How one cell becomes two, with nothing missing.', about: 'Biology' },
  { id: 'ww1', icon: '!', deck: ww1, blurb: 'How one shooting pulled in half the world.', about: 'History' },
  { id: 'deriv', icon: 'd', deck: deriv, blurb: 'Big problems, fewer of them, more time.', about: 'Calculus' },
  { id: 'fractions', icon: '½', deck: fractions, blurb: 'Why a half plus a quarter is not two sixths.', about: 'Math' },
  { id: 'photo', icon: 'Y', deck: photo, blurb: 'A tree is built mostly out of air.', about: 'Biology' },
  { id: 'supply', icon: '$', deck: supply, blurb: 'Why a late frost makes peaches cost more.', about: 'Economics' },
  { id: 'llm', icon: '~', deck: llm, blurb: 'How a chatbot writes, and why it can be wrong.', about: 'Computers' },
  { id: 'ten', icon: '+', deck: ten, blurb: 'Fill the box of ten. Then count the rest.', about: 'Early grades' },
];
for (const { id, deck } of TOPICS) { deck.examples = EXAMPLES[id]; deck.alike = ALIKE[id]; newWorlds(id, deck.notesText!).forEach((n, i) => Object.assign(deck.lesson.cards[i], { newWorld: n.q, same: n.same })); }
/** The order the samples are shown in: by subject, easy to hard. */
export const SHELF = ['ten', 'fractions', 'percent', 'deriv', 'photo', 'cells', 'ww1', 'supply', 'llm'].map((id) => TOPICS.find((t) => t.id === id)!);
export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
