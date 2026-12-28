export type QLevel = 'easy' | 'medium' | 'hard' | 'wormhole';
export type Kind = 'number' | 'text' | 'expression' | 'choice';
export type Check = { how: 'sum' | 'equals' | 'derivative' | 'antiderivative' | 'integral' | 'solves'; of: string; from?: number; to?: number };
export type Question = {
  id: string; twinOf?: string; card: number; level: QLevel; kind: Kind;
  ask: string; answer: string; accept: string[]; choices?: string[];
  clues: [string, string, string]; steps: string[]; why: string; seconds: number;
  mistakes: { answer: string; why: string }[]; check?: Check; source: string;
};
/** A solved problem on the same idea with other facts. for: the questions it helps with, or card: every question on that card. */
export type Example = { for?: string[]; card?: number; ask: string; steps: string[]; answer: string; pic?: string; check?: Check; source?: string };
export type Card = { example: string; ask: string; choices: string[]; right: string; why: string; rule: string; name: string; whyTrue?: string; wrongWhy?: string[] };
export type Deck = {
  v: 1; title: string; lang: string; level: string; notesText?: string;
  before: Question; after: Question;
  lesson: { bigIdea: string; comparison: string; worked?: string[]; cards: Card[] };
  questions: Question[];
  examples?: Example[];
  big?: boolean;      // big multi-step problems: longer clocks, fewer questions
  plain?: boolean;    // made by PLAY NOW, straight from the notes
  looked?: number;    // how many answers the maker opened in Look it over
};
