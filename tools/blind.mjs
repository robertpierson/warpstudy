// Compares answers worked out without seeing ours with the ones in the decks.
import { TOPICS } from '../src/topics/index.ts'; import { checkAnswer } from '../src/answers.ts'; import { readFileSync } from 'node:fs';
const got = JSON.parse(readFileSync(process.argv[2] ?? 'tmp/blind-answers.json', 'utf8')); let n = 0, bad = 0, miss = 0; const norm = (s) => String(s).replace(/\[\[|\]\]|\s/g, '').toLowerCase();
for (const t of TOPICS) for (const q of [t.deck.before, t.deck.after, ...t.deck.questions, ...t.deck.lesson.cards.map((c) => c.newWorld)]) { const a = got[t.id]?.[q.id]; if (a === undefined) { miss++; continue; } n++; const ok = q.kind === 'choice' ? [q.answer, ...q.accept].some((x) => norm(x) === norm(a)) : checkAnswer(q, String(a)).v === 'right'; if (!ok) { bad++; console.log(t.id, q.id, '| ours:', q.answer, '| theirs:', a, '|', q.ask); } }
console.log(`${n} compared, ${bad} differ, ${miss} not answered`);
