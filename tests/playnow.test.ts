import { describe, expect, it, test } from 'vitest';
import { runOn, playNow, readNotes, readMath, sentences, tidy } from '../src/playnow.ts';
import { checkQuestion, gives } from '../src/check.ts';
import { checkChoice } from '../src/answers.ts';
/** 20 kinds of notes: tidy, messy, empty, wrong math, code, accents, HTML and more. */
export const NOTES: Record<string, string> = {
  tidy: 'Photosynthesis\n- Plants make sugar from sunlight, water and carbon dioxide.\n- It happens in the chloroplast, which holds a green pigment.\n- The pigment is called chlorophyll and it absorbs red light.\n- Oxygen leaves the leaf through tiny holes called stomata.\n- A large tree can release about 118 kilograms of oxygen in a year.',
  pairs: 'Cell parts:\nNucleus: holds the DNA of the cell\nRibosome - builds proteins from instructions\nMitochondria: release energy from sugar\nCell wall = keeps a plant cell stiff\nVacuole: stores water and waste',
  messy: 'ok so ww1 started in 1914!!! the archduke Franz Ferdinand was shot in Sarajevo... \n\n\n*** Austria-Hungary blamed Serbia for it ***\n   then Germany promised to back Austria no matter what\nRussia started moving its army to help Serbia\nbritain joined after Germany marched into Belgium\nlol dont forget homework due friday p. 212',
  empty: '', spaces: '   \n\t\n  ', two: 'The Moon is 384,400 km from Earth on average.\nMars has two small moons called Phobos and Deimos.',
  wrongMath: '12 x 4 = 49\n7 + 8 = 16\n20% of 50 = 11\n2x + 3 = 11, x = 5', goodMath: 'Percent practice\n20% of 50 = 10\n12 x 4 = 48\n2x + 3 = 11, x = 4\n3 + 4 x 2 = 11\n15% of 200 = 30\n100 - 37 = 63',
  code: 'function add(a, b) {\n  return a + b;\n}\nconst x = () => 5;\nfor (let i = 0; i < 3; i++) { console.log(i); }\n<div class="x">hello</div>',
  accents: 'La Révolution française\nLa Révolution française a commencé en 1789 à Paris.\nLe roi Louis XVI a été exécuté en janvier 1793.\nNapoléon Bonaparte est devenu empereur en 1804.\nLa Bastille était une prison détestée par les Parisiens.\nLa Déclaration des droits de l’homme fut écrite en 1789.',
  html: '<h1>Volcanoes</h1><script>alert("hi")</script><ul><li>Magma is melted rock <b>under</b> the ground.</li><li>Lava is melted rock that reaches the surface.</li><li>Mount Vesuvius buried Pompeii in the year 79.</li><li>Shield volcanoes have gentle slopes made by runny lava.</li></ul><img src=x onerror=alert(1)>',
  abbreviations: 'Dr. Jenner tested a vaccine in 1796, e.g. on James Phipps. The U.S. ended smallpox shots in 1972. The last natural case was in Somalia in 1977. A dose costs about 3.5 dollars vs. 90 for treatment. Vaccines train white blood cells to remember a germ.',
  questions: 'What is gravity?\nWho was Newton?\nSee https://example.com for more.\nQuiz on Friday, pages 40 to 52.\nHomework: read chapter 3.',
  longline: 'word '.repeat(4000), repeats: Array(60).fill('The Nile is the longest river in Africa.').join('\n'),
  emoji: '🌋 Geology 🌋\n🔥 Igneous rock forms when magma cools down slowly.\n💧 Sedimentary rock forms from layers of pressed sand.\n🪨 Metamorphic rock forms under heat and great pressure.\n⏳ The rock cycle takes millions of years to finish.',
  it: 'The Heart\nThe human heart has four chambers inside it.\nIt pumps about 7,500 liters of blood every day.\nIt beats close to 100,000 times in one day.\nThey carry oxygen to every part of the body.\nArteries carry blood away from the heart under pressure.',
  numbers: 'Planet facts\nMercury takes 88 days to orbit the Sun.\nVenus takes 225 days to orbit the Sun.\nMars takes 687 days to orbit the Sun.\nEarth takes 365 days to orbit the Sun.\nJupiter takes 4,333 days to orbit the Sun.',
  formula: 'Chemistry\nWater is written H2O and has 3 atoms.\nTable salt is written NaCl and forms cube crystals.\nCobalt has the symbol Co and is a blue metal.\nCarbon monoxide is written CO and is poisonous.',
  spanish: 'El ciclo del agua\nEl agua se evapora cuando el Sol calienta los océanos.\nEl vapor sube y se condensa formando nubes blancas.\nLa precipitación cae como lluvia, nieve o granizo.\nCerca del 97% del agua del planeta es salada.\nLos glaciares guardan casi toda el agua dulce.',
};
const flat = (s: string) => s.replace(/\s+/g, '').toLowerCase();
test('20 kinds of notes: no crash, and every rule holds for each question', () => {
  expect(Object.keys(NOTES).length).toBeGreaterThanOrEqual(20); let total = 0;
  for (const [name, text] of Object.entries(NOTES)) for (const seed of [1, 2, 3]) {
    const m = playNow(text, seed), body = flat(tidy(text)); if (!m.deck) { expect(m.say.length, name).toBeGreaterThan(10); continue; }
    expect(m.deck.lesson.cards.length).toBeGreaterThanOrEqual(1); expect(m.deck.lesson.cards.length).toBeLessThanOrEqual(5);
    for (const c of m.deck.lesson.cards) { expect(c.choices, name).toContain(c.right); expect(new Set(c.choices).size).toBe(c.choices.length); expect(c.choices.length).toBeGreaterThan(1); expect(body, name).toContain(flat(c.rule)); }
    for (const q of m.deck.questions) {
      total++; const at = `${name}: ${q.ask}`; expect(checkQuestion(q, m.deck.lesson.cards.length, m.deck.notesText), at).toBeNull(); for (const c of q.clues) expect(gives(c, q), `${at} | ${c}`).toBe(false);
      expect(body, at).toContain(flat(q.source)); if (q.kind === 'choice') expect(q.choices!.filter((_, i) => checkChoice(q, i)).length, at).toBe(1); expect(q.ask).not.toMatch(/<\/?[a-z]/i);
    }
  }
  expect(total).toBeGreaterThan(150);
});
test('which notes are enough', () => {
  const n = (k: string) => playNow(NOTES[k]); for (const k of ['empty', 'spaces', 'two', 'wrongMath', 'code', 'questions', 'longline', 'repeats']) expect(n(k).deck, k).toBeNull();
  expect(n('two').say).toBe('I only found 2 facts. Add a few more lines, or fly a ready topic.'); for (const k of ['tidy', 'pairs', 'messy', 'goodMath', 'accents', 'html', 'abbreviations', 'emoji', 'it', 'numbers', 'spanish']) expect(n(k).deck, k).not.toBeNull();
  expect(n('html').quick).toBe(true); expect(n('html').deck!.questions.length).toBeGreaterThanOrEqual(3);
});
test('reading rules', () => {
  expect(sentences('Dr. Lee found 3.5 grams in the U.S. Army lab. It was gold, e.g. a coin. Done now.')).toEqual(['Dr. Lee found 3.5 grams in the U.S. Army lab.', 'It was gold, e.g. a coin.', 'Done now.']);
  expect(readMath('12 x 4 = 49')).toBeNull(); expect(readMath('20% of 50 = 10')).toMatchObject({ how: 'percent' }); expect(readMath('2x + 3 = 11, x = 4')).toMatchObject({ how: 'line' }); expect(readMath('Water = life')).toBe('none');
  expect(readNotes(NOTES.messy).facts.some((f) => /homework|212/.test(f.line))).toBe(false); expect(tidy(NOTES.html)).not.toMatch(/alert|<|script/);
  expect(playNow(NOTES.tidy, 5)).toEqual(playNow(NOTES.tidy, 5));
});
describe('notes typed in a hurry', () => {
  const blob = 'water boils at 100 degrees celsius and freezes at 0 and when it boils it turns to gas called water vapor and evaporation is when liquid turns to gas slowly at the surface and condensation is when gas turns to liquid like on a cold glass and precipitation is rain snow sleet or hail and the sun powers the whole water cycle';
  it('finds the facts in one long breath, word for word', () => { const m = playNow(blob, 1); expect(m.deck!.questions.length).toBeGreaterThanOrEqual(5); for (const q of m.deck!.questions) expect(blob).toContain(q.source); });
  it('names notes without giving an answer away, and never asks lesson card 1 twice', () => { for (const t of [blob, 'Lysosome: breaks waste down\nRibosome: makes the protein\nNucleus: holds the DNA']) { const d = playNow(t, 1).deck!; for (const q of d.questions) expect(d.title.toLowerCase()).not.toContain(q.source.slice(0, 12).toLowerCase()); expect(d.before.ask).not.toContain(d.lesson.cards[0].ask); } });
  it('knows Spanish notes from English ones', () => { expect(playNow('El núcleo: guarda el ADN\nLa mitocondria: produce energía\nEl ribosoma: fabrica proteínas', 1).deck!.lang).toBe('es'); expect(playNow(blob, 1).deck!.lang).toBe('en'); });
  it('takes a very short line with a verb as a fact, not a heading', () => { const r = readNotes('Cell Biology\nMitochondria release energy\nRibosomes build proteins\nTypes of cells\n- plant cells have a wall'); expect(r.facts.map((f) => f.line)).toEqual(['Mitochondria release energy', 'Ribosomes build proteins', 'plant cells have a wall']); expect(r.heads).toEqual(['Cell Biology', 'Types of cells']); });
  it('leaves an ordinary "and" alone', () => { expect(runOn('The heart and the lungs work together all day.')).toHaveLength(1); });
  it('stays quick on a huge junk line', () => { const t = performance.now(); for (const w of [',so ', ' and then', 'is and ', 'a -> ']) playNow(w.repeat(15000), 1); expect(performance.now() - t).toBeLessThan(1500); });
  it('reads arrows as pairs', () => { const m = playNow('golgi --> packages and ships proteins\nribosome -> makes protein\nnucleus → holds the DNA safely', 1); expect(m.deck!.questions.some((q) => q.kind === 'choice' && q.ask.includes('golgi'))).toBe(true); });
  it('never cuts a range of years in half or offers "doesnt" as an answer', () => { const m = playNow('Reign of Terror (Robespierre) 1793–94\nThe Civil War lasted 1861-1865 in America\nNapoleon takes power in France 1799\nsmooth ER doesnt have ribosomes\nThe Bastille was stormed in 1789', 1); for (const q of m.deck!.questions) { expect(['94', '1861', '1865', 'doesnt']).not.toContain(q.answer); expect(q.choices ?? []).not.toContain('doesnt'); } });
});
