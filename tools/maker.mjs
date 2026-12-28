// Makes decks from the 6 sample notes with the AI on this computer and prints how many questions pass every check.
// node --experimental-strip-types --no-warnings tools/maker.mjs [name…]   Results go to tmp/maker/
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { HOSTS, makeDeck, models } from '../src/ai.ts';
const pick = process.argv.slice(2), names = readdirSync('tests/notes').map((f) => f.replace('.txt', '')).filter((n) => !pick.length || pick.includes(n)); mkdirSync('tmp/maker', { recursive: true });
const ai = { ...HOSTS.ollama, model: 'qwen3.5:9b' }; if (!(await models(ai)).includes(ai.model)) throw Error('qwen3.5:9b is not here');
const t0 = Date.now(); let tried = 0, kept = 0; for (const n of names) { const log = [], notes = readFileSync(`tests/notes/${n}.txt`, 'utf8'), r = await makeDeck(ai, notes, { log: (s) => { log.push(s); console.log('   ' + s.slice(0, 330)); }, onStep: (s) => console.log(`   [${Math.round((Date.now() - t0) / 1000)} s] ${s.say}`), signal: AbortSignal.timeout(240000) }); const mains = r.deck?.questions.filter((q) => !q.twinOf).length ?? 0;
  tried += r.tried; kept += mains; console.log(`${n}: ${mains} of ${r.tried} questions passed, ${r.retried} needed a second try, ${r.kept - mains} twins, ${Math.round(r.seconds)} s${r.problem ? ' PROBLEM ' + r.problem : ''}`); writeFileSync(`tmp/maker/${n}.json`, JSON.stringify(r, null, 1)); }
console.log(`TOTAL ${kept} of ${tried} = ${Math.round(100 * kept / tried)}%`);
