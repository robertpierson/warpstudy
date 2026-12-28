import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { checkAnswer, checkChoice, mistakeWhy, type Ctx } from '../src/answers.ts';
import type { Question } from '../src/types.ts';
const words = new Set(fs.readFileSync('public/words.txt', 'utf8').split('\n'));
const isWord = (w: string) => words.has(w);
const Q = (kind: Question['kind'], answer: string, o: Partial<Question> = {}): Question => ({ id: 'q', card: 0, level: 'easy', kind, ask: '', answer, accept: [], clues: ['', '', ''], steps: [], why: '', seconds: 30, mistakes: [], source: '', ...o });
type Row = [Question, string, 'right' | 'wrong' | 'again', string?];
const money = Q('number', '64', { ask: 'A $100 jacket is 20% off twice. What do you pay?', accept: ['$64'] });
const third = Q('number', '2/3'), half = Q('number', '1.5'), pct = Q('number', '36', { ask: 'What percent is it?' }), big = Q('number', '1000'), neg = Q('number', '-3');
const len = Q('number', '12', { ask: 'How many cm long is it?' });
const N: Row[] = [
  ...['64', '$64', '64.00', '64 dollars', '128/2', 'x = 64', 'sixty-four', 'Sixty four', '$ 64', '64.', ' 64 ', 'sixty-four dollars', '064', '$64.00', '320/5'].map((s): Row => [money, s, 'right']),
  ...['80 x 0.8', '6 4', '64%', '64 cats', '80*0.8', '32+32', '', '   ', 'jacket', '64/0', '6,4', '80 × 0.8', '(64)', '100-36', '$', '1,5'].map((s): Row => [money, s, 'again']),
  ...['60', '46', '64.01', '-64', '640', '6.4', 'sixty', '63.99', '128/3', '0.64'].map((s): Row => [money, s, 'wrong']),
  [third, '0.67', 'right'], [third, '0.6667', 'right'], [third, '4/6', 'right'], [third, '0.7', 'wrong'], [third, '0.66', 'wrong'], [third, '.667', 'right'],
  [half, '1 1/2', 'right'], [half, '3/2', 'right'], [half, '1,5', 'again'], [half, '1.50', 'right'], [half, '1.49', 'wrong'], [half, '1 5', 'again'],
  [pct, '36%', 'right'], [pct, '36 percent', 'right'], [pct, '$36', 'again'], [pct, '0.36', 'wrong'], [pct, 'thirty-six', 'right'],
  [big, '1,000', 'right'], [big, '1000', 'right'], [big, '10^3', 'again'], [big, 'one thousand', 'right'], [big, '1 x 10^3', 'right'], [big, '10,00', 'again'],
  [neg, '-3', 'right'], [neg, '−3', 'right'], [neg, '3', 'wrong'], [neg, 'y = -3', 'right'],
  [len, '12 cm', 'right'], [len, '12 centimeters', 'right'], [len, '12 kg', 'again'], [len, '12cm', 'right'],
];
const mito = Q('text', 'mitosis', { mistakes: [{ answer: 'meiosis', why: 'That makes sex cells.' }] }), sulf = Q('text', 'sulfate'), memb = Q('text', 'the cell membrane'), alli = Q('text', 'alliances'), cafe = Q('text', 'café');
const co = Q('text', 'Co'), h2o = Q('text', 'H2O'), code = Q('text', 'x == 1'), photo = Q('text', 'photosynthesis'), sph = Q('text', 'sister chromatids'), anaph = Q('text', 'anaphase', { mistakes: [{ answer: 'metaphase', why: 'lined up' }] });
const W: Row[] = [
  [mito, 'mitosis', 'right'], [mito, 'Mitosis.', 'right'], [mito, ' MITOSIS ', 'right'], [mito, 'the mitosis', 'right'], [mito, 'mitosys', 'again'], [mito, 'mtiosis', 'again'], [mito, 'meiosis', 'wrong'], [mito, 'mitossis', 'again'], [mito, 'osmosis', 'wrong'], [mito, 'mito', 'wrong'], [mito, 'cell', 'wrong'],
  [sulf, 'sulfate', 'right'], [sulf, 'sulfite', 'wrong'], [sulf, 'sulfates', 'right'], [sulf, 'sulfat', 'again'], [sulf, 'sulfide', 'wrong'],
  [memb, 'cell membrane', 'right'], [memb, 'Cell-Membrane', 'right'], [memb, 'cell membran', 'again'], [memb, 'cell wall', 'wrong'], [memb, 'a cell membrane', 'right'], [memb, 'membrane', 'wrong'],
  [alli, 'alliance', 'right'], [alli, 'aliances', 'again'], [alli, 'allies', 'wrong'], [alli, 'dalliance', 'wrong'],
  [cafe, 'cafe', 'right'], [cafe, 'CAFÉ', 'right'], [cafe, 'cave', 'wrong'],
  [co, 'Co', 'right'], [co, 'CO', 'again', 'capitals'], [co, 'co', 'again'], [co, 'Cu', 'wrong'],
  [h2o, 'H2O', 'right'], [h2o, 'H₂O', 'right'], [h2o, 'h2o', 'again'], [h2o, 'H2O2', 'wrong'],
  [code, 'x==1', 'right'], [code, 'x = 1', 'wrong'], [code, 'X == 1', 'again'],
  [photo, 'photo synthesis', 'right'], [photo, 'photosinthesis', 'again'], [photo, 'photosynthsis', 'again'], [photo, 'fotosinthesis', 'wrong'], [photo, 'respiration', 'wrong'],
  [sph, 'sister chromatid', 'right'], [sph, 'sister chromatics', 'again'], [sph, 'sister cromatids', 'again'], [sph, 'chromatids sister', 'wrong'],
  [anaph, 'anaphase', 'right'], [anaph, 'metaphase', 'wrong'], [anaph, 'anphase', 'again'],
  [mito, '???', 'again'], [mito, '<b>mitosis</b>', 'wrong'],
];
const poly = Q('expression', '3x^2 + 2x', { ask: 'Find the derivative of [[x^3 + x^2]].', check: { how: 'derivative', of: 'x^3+x^2' } });
const prod = Q('expression', 'e^(3x) + 3x*e^(3x)'), both = Q('expression', '2x*e^(3x) + 3x^2*e^(3x)');
const root = Q('expression', 'x^(1/2)'), inv = Q('expression', '1/(2x)'), e2 = Q('expression', 'e^(2x)'), frc = Q('expression', '(x+1)/(x-1)'), lnA = Q('expression', 'ln|x|'), sinx = Q('expression', '2sin(x)cos(x)');
const anti = Q('expression', 'x^3 + C', { ask: 'Find the antiderivative of [[3x^2]].', check: { how: 'antiderivative', of: '3x^2' } }), ex = Q('expression', 'e^x', { ask: 'Find the derivative of [[e^x]].', check: { how: 'derivative', of: 'e^x' } });
const simp = Q('expression', '5x', { ask: 'Write [[2x + 3x]] as one term.' }), two = Q('expression', '2x*y + y^2'), sq = Q('expression', 'sqrt(2)*x');
const E: Row[] = [
  ...['3x^2 + 2x', 'x(3x + 2)', '3x² + 2x', '2x+3x^2', '3*x*x+2*x', 'x*(2+3x)', '3 x^2 + 2 x', '(3x+2)x', '6x^2/2 + 2x', '3x**2+2x', '[3x+2]x', '--3x^2+2x'].map((s): Row => [poly, s, 'right']),
  ...['3x^2', '3x + 2', '3x^2 - 2x', 'x^2(3x+2)', '0', '3x^3+2x^2'].map((s): Row => [poly, s, 'wrong']),
  ...['x^3 + x^2', 'x2', '3x2+2x', 'y = 3x^2+2x', '3t^2+2t', '3x^2 + 2x + C', '3x^2+', '(3x^2', '3x^2+2x)', '3x^2 $ 2x', '3 3x', '3.01x^2+2.01x', '()', 'x'.repeat(201), '('.repeat(41) + 'x' + ')'.repeat(41)].map((s): Row => [poly, s, 'again']),
  [root, 'sqrt(x)', 'right'], [root, '√x', 'right'], [root, '√(x)', 'right'], [root, 'x^0.5', 'right'], [root, 'x^1/2', 'again', 'brackets'], [root, 'x/2', 'wrong'], [root, 'sqrt x', 'again'],
  [inv, '1/(2x)', 'right'], [inv, '1/2x', 'again', 'brackets'], [inv, '0.5/x', 'right'], [inv, 'x/2', 'wrong'], [inv, '(1/2)x', 'wrong'], [inv, 'x^-1/2', 'right'], [inv, '1/2/x', 'right'],
  [e2, 'e^(2x)', 'right'], [e2, 'exp(2x)', 'right'], [e2, 'e^2x', 'again', 'brackets'], [prod, 'e^3x+3xe^3x', 'again', 'brackets'], [prod, '3xe^3x + e^3x', 'again', 'brackets'], [prod, 'e^3*x+3x*e^3*x', 'again', 'brackets'], [prod, 'e^3x+xe^3x', 'wrong'], [prod, "f'(x)=e^(3x)+3xe^(3x)", 'again', 'equals'], [both, '2xe^3x+3x^2e^3x', 'again', 'brackets'], [both, '2xe^(3x)+3x^2e^(3x)', 'right'],
  [e2, '(e^x)^2', 'right'], [e2, 'e^x', 'wrong'], [e2, '2.718^(2x)', 'again'],
  [frc, '(x+1)/(x-1)', 'right'], [frc, 'x+1/x-1', 'again', 'brackets'], [frc, '1+2/(x-1)', 'right'], [frc, '(x-1)/(x+1)', 'wrong'],
  [lnA, 'ln|x|', 'right'], [lnA, 'ln(x)', 'again', 'some places'], [lnA, 'ln(abs(x))', 'right'], [lnA, 'log(x)', 'wrong'], [lnA, 'ln x', 'again'], [lnA, 'ln(x^2)/2', 'right'],
  [sinx, 'sin(2x)', 'right'], [sinx, 'sin x', 'again'], [sinx, '2sin(x)', 'wrong'], [sinx, '2 sin(x) cos(x)', 'right'], [sinx, 'sin^2(x)', 'again'],
  [anti, 'x^3 + C', 'right'], [anti, 'x^3 + 5 + C', 'right'], [anti, 'x^3 + k', 'right'], [anti, 'x^3', 'again', '+ C'], [anti, 'x^3 + Cx', 'wrong'], [anti, '3x^3 + C', 'wrong'], [anti, 'x^3 + c', 'right'], [anti, 'x^3 - 2C', 'right'], [anti, '3x^2', 'again'], [anti, 'x^3 + 7', 'again'],
  [ex, 'e^x', 'right'], [ex, 'x*e^(x-1)', 'wrong'], [simp, '2x+3x', 'again'], [simp, '5x', 'right'], [simp, '5x^2', 'wrong'], [simp, '6x', 'wrong'],
  [two, 'y(2x+y)', 'right'], [two, 'x(2y+x)', 'wrong'], [two, '2yx+yy', 'right'], [sq, '√2 x', 'right'], [sq, '√2x', 'right'], [sq, '1.414x', 'again', 'exact'], [sq, 'sqrt(2x)', 'wrong'], [sq, '1.4142135624x', 'right'],
];
const all = [...N, ...W, ...E];
describe('answers', () => {
  it('has 150 cases or more and half are not accepted', () => {
    expect(all.length).toBeGreaterThanOrEqual(150);
    expect(all.filter((r) => r[2] !== 'right').length / all.length).toBeGreaterThanOrEqual(0.5);
  });
  it.each(all.map((r, i) => [i, r[0].answer, r[1].slice(0, 30), r] as const))('%i: %s <- "%s"', (_i, _a, _t, [q, input, want, say]) => {
    const got = checkAnswer(q, input, { isWord });
    expect(got.v + (got.v === want ? '' : ` (${got.say ?? ''})`)).toBe(want);
    if (say) expect(got.say).toContain(say);
    if (got.v === 'again') expect(got.say).toBeTruthy();
  });
  it('spelling help runs out, repeats are free, deck words are wrong', () => {
    expect(checkAnswer(mito, 'mitosys', { isWord, nearLeft: 0 }).v).toBe('wrong');
    expect(checkAnswer(mito, '60', { tried: ['60'] }).v).toBe('again');
    expect(checkAnswer(Q('text', 'cation'), 'cations', {}).v).toBe('right');
    expect(checkAnswer(Q('text', 'prophase'), 'prophasa', { deckAnswers: ['prophasa'] } as Ctx).v).toBe('wrong');
  });
  it('choices and written reasons', () => {
    const c = Q('choice', '$64', { choices: ['$60', '$64', '$80'] });
    expect([0, 1, 2].map((i) => checkChoice(c, i))).toEqual([false, true, false]);
    expect(mistakeWhy({ ...money, mistakes: [{ answer: '60', why: 'both at once' }] }, '$60.00')).toBe('both at once');
    expect(mistakeWhy({ ...poly, mistakes: [{ answer: '3x + 2', why: 'power' }] }, '2+3x')).toBe('power');
  });
});
