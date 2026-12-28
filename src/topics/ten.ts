import type { QLevel, Question } from '../types.ts';
import { card, ch, deck, nu, pairUp } from './make.ts';
const NOTES = `Make a ten
These pairs make 10: 9 and 1, 8 and 2, 7 and 3, 6 and 4, 5 and 5.
You can add in any order, so look for a pair that makes 10.
To add past ten, fill the ten first. Then add what is left.
A teen number is one ten and some more. 14 is 10 and 4.
To take away past ten, go down to ten first. Then take the rest.
Adding and taking away undo each other. 8 and 5 make 13, so 13 take away 5 is 8.`;
const L = NOTES.split('\n'), S = { pairs: L[1], any: L[2], fill: L[3], teen: L[4], down: L[5], undo: L[6] };
type M2 = [string, string][]; type C3 = [string, string, string];
/** pick: where the right one sits when it is a pick-one, or -1 to type it. Its other choices are the slips children really make. */
const num = (pick: number, c: number, lv: QLevel, ask: string, right: number, sum: string, slips: [number, string][], cl: C3, w: string, src: string, st?: string[]): Question => {
  const m = slips.filter(([v], i) => v !== right && v >= 0 && slips.findIndex((x) => x[0] === v) === i).slice(0, 3).map(([v, why]) => [String(v), why]) as M2;
  return pick < 0 ? nu('', c, lv, ask, String(right), sum, m, cl, w, src, st) : { ...ch('', c, lv, ask, String(right), m, cl, w, src, pick, st), check: { how: 'sum', of: sum } };
};
const pair = (pick: number, a: number, ask: string) => num(pick, 0, 'easy', ask, 10 - a, `10-${a}`, [[9 - a, `Close. ${a} and ${9 - a} make 9.`], [11 - a, `One too many. ${a} and ${11 - a} make 11.`], [a, `That is how many you have now. How many are missing?`]], ['Think of a box with ten spaces.', `Hold up ten fingers. Put ${a} down.`, 'Count the fingers that are still up.'], `${a} and ${10 - a} make 10.`, S.pairs);
const teen = (pick: number, k: number, ask: string) => num(pick, 2, 'easy', ask, 10 + k, `10+${k}`, [[100 + k, `That is one hundred ${k}. The 1 in a teen number already means ten.`], [k * 10 + 1, 'The ten goes first.'], [k, 'That is only the extra ones. Put the ten with them.']], ['It is a teen number.', 'The 1 in front means one ten.', `Write the 1, then the ${k}.`], `One ten and ${k} more is ${10 + k}.`, S.teen);
const add = (pick: number, lv: QLevel, a: number, b: number, ask: string) => { const need = 10 - a, left = b - need; return num(pick, 1, lv, ask, a + b, `${a}+${b}`, [[a + b - 1, `One short. Start counting after ${a}, not on ${a}.`], [10 + b, `${need} of the ${b} went into the ten. Only ${left} are left.`], [10, `That is the full ten. There are ${left} more.`]], ['Fill the ten first.', `${a} needs ${need} more to make 10.`, `Then ${left} are left over. Put them with the ten.`], `${a} and ${need} make 10. ${left} more makes ${a + b}.`, S.fill, [`${a} + ${need} = 10`, `10 + ${left} = ${a + b}`]); };
const sub = (pick: number, lv: QLevel, a: number, b: number, ask: string) => { const k = a - 10, rest = b - k; return num(pick, 3, lv, ask, a - b, `${a}-${b}`, [[a - b + 1, `One too many. Count the jumps, not the ${a} you start on.`], [10 + rest, `You can't flip it around. Take all ${b} away from ${a}.`], [10, `You took ${k} to get to ten. Now take ${rest} more.`]], ['Go down to ten first.', `Take ${k} and you are at ten.`, `Now take ${rest} more from ten.`], `${a} take away ${k} is 10. Take ${rest} more and ${a - b} are left.`, S.down, [`${a} - ${k} = 10`, `10 - ${rest} = ${a - b}`]); };
const gap = (pick: number, lv: QLevel, a: number, t: number, ask: string) => num(pick, 1, lv, ask, t - a, `${t}-${a}`, [[t - 10, `That is the jump from 10 to ${t}. Count the jump from ${a} to 10 too.`], [t + a, `That puts ${t} and ${a} together. ${t} is already all of them.`], [t - a + 1, `One too many. ${a} and ${t - a + 1} make ${t + 1}.`]], ['Jump to ten first.', `From ${a} to ten is ${10 - a}.`, `From ten to ${t} is ${t - 10}. Put the two jumps together.`], `${10 - a} gets you to ten and ${t - 10} more gets you to ${t}. ${10 - a} and ${t - 10} make ${t - a}.`, S.fill, [`${10 - a} + ${t - 10} = ${t - a}`]);
const undo = (pick: number, a: number, b: number, ask: string) => num(pick, 4, 'hard', ask, a, `${a}+${b}-${b}`, [[a + b + b, `That puts ${b} on again. You need to take it off.`], [b, 'That is the part you took away.'], [a + 1, 'One too many. Look at the first sum again.']], ['Adding and taking away undo each other.', `You put ${b} on. Now take the same ${b} off.`, 'You are back at the number you started with.'], `Putting ${b} on and taking ${b} off brings you back to ${a}.`, S.undo);
const three = (pick: number, a: number, b: number, c: number, ask: string) => num(pick, 0, 'hard', ask, 10 + b, `${a}+${b}+${c}`, [[10, `That leaves out the ${b}.`], [a + b, `That leaves out the ${c}.`], [9 + b, 'One short. Find the ten, then add the last number.']], ['You can add in any order.', 'Look for two numbers that make 10.', `${a} and ${c} make 10. Then add the one that is left.`], `${a} and ${c} make 10, and ${b} more is ${10 + b}.`, S.any, [`${a} + ${c} = 10`, `10 + ${b} = ${10 + b}`]);
const join = (a: number, b: number, c: number, ask: string) => num(-1, 3, 'wormhole', ask, a + b - c, `${a}+${b}-${c}`, [[a + b, `That is before ${c} went away.`], [a + b + c, `The last ${c} went away, so take them off.`], [a + b - c + 1, 'One too many. Count the jumps again.']], ['Do it one step at a time.', `First put ${a} and ${b} together.`, `That is ${a + b}. Now take ${c} away.`], `${a} and ${b} make ${a + b}. Take ${c} away and ${a + b - c} are left.`, S.down, [`${a} + ${b} = ${a + b}`, `${a + b} - ${c} = ${a + b - c}`]);
const back = (a: number, b: number, c: number, ask: string) => num(-1, 1, 'wormhole', ask, a - b + c, `${a}-${b}+${c}`, [[a - b, `That is before the ${c} more came.`], [a - b + c - 1, `One short. Start counting after ${a - b}.`], [a + c, `You forgot to take the ${b} away.`]], ['Do it one step at a time.', `First take ${b} away from ${a}.`, `That leaves ${a - b}. Now put ${c} more with it.`], `${a} take away ${b} is ${a - b}. ${c} more makes ${a - b + c}.`, S.fill, [`${a} - ${b} = ${a - b}`, `${a - b} + ${c} = ${a - b + c}`]);
const id = (list: Question[]) => list.map((q, i) => ({ ...q, id: `t${i + 1}` }));
const main = id([
  pair(1, 7, 'An egg box has 10 spaces. 7 eggs are in it. How many more fit?'),
  ch('', 0, 'easy', 'Which two numbers make 10?', '8 and 2', [['6 and 3', 'That makes 9. One more is needed.'], ['7 and 4', 'That makes 11. One too many.'], ['5 and 4', 'That makes 9. Try 5 and 5.']], ['Think of a box with ten spaces.', 'Check them one by one on your fingers.', 'One hand is full, and three more fingers are up. How many are down?'], '8 fills eight spaces and 2 fills the last two.', S.pairs, 1),
  teen(2, 4, '10 and 4 more. What number is that?'), teen(0, 7, 'Sam has a bag of 10 blocks and 7 more blocks. How many blocks?'),
  pair(-1, 6, '6 and how many more make 10?'), teen(-1, 9, 'What is 10 + 9?'), pair(-1, 1, 'What goes in the gap? 1 + ? = 10'), teen(-1, 2, 'What is one ten and 2 more?'),
  add(1, 'medium', 8, 5, 'Mia has 8 shells. She finds 5 more. How many now?'),
  ch('', 1, 'medium', 'Which is the same as 8 + 6?', '10 and 4 more', [['10 and 6 more', '2 of the 6 went into the ten. They can\'t be used again.'], ['10 and 2 more', 'The 2 fills the ten. How many of the 6 are left?']], ['Fill the ten first.', '8 needs 2 more. Take them from the 6.', 'How many of the 6 are still there?'], 'Give 2 to the 8 to make ten. 4 of the 6 are left.', S.fill, 2),
  sub(0, 'medium', 12, 5, '12 birds sit in a tree. 5 fly away. How many are left?'), add(2, 'medium', 7, 6, 'What is 7 + 6?'),
  add(-1, 'medium', 9, 6, '9 kids play. 6 more come. How many kids play now?'), sub(-1, 'medium', 15, 7, 'What is 15 - 7?'), gap(-1, 'medium', 9, 13, 'What goes in the gap? 9 + ? = 13'), sub(-1, 'medium', 13, 4, 'You have 13 grapes. You eat 4. How many are left?'),
  three(1, 7, 5, 3, 'What is 7 + 5 + 3?'),
  ch('', 1, 'hard', 'Ben says 9 + 4 = 14. What went wrong?', 'He made 10, then added all 4', [['He forgot the 4', 'Then he would say 9.'], ['Nothing. 14 is right', 'Try it. 9 and 1 make 10, and 3 are left.']], ['Fill the ten first.', '9 needs 1 more. It comes from the 4.', 'Only 3 of the 4 are left to add.'], '1 of the 4 fills the ten, so only 3 are left. That makes 13.', S.fill, 0),
  undo(2, 8, 6, '8 + 6 = 14. So what is 14 - 6?'),
  ch('', 3, 'hard', 'Which is the same as 14 - 6?', '10 take away 2', [['10 take away 6', '4 of the 6 are gone already. Only 2 are left to take.'], ['10 take away 4', 'The 4 gets you to ten. How many of the 6 are still to go?']], ['Go down to ten first.', 'Taking 4 gets you from 14 to ten.', 'You need to take 6. You took 4.'], '14 take away 4 is 10. Then 2 of the 6 are still to go.', S.down, 1),
  gap(-1, 'hard', 8, 14, 'Tia has 8 stickers. She needs 14. How many more does she need?'), three(-1, 6, 8, 4, 'You see 6 cats, 8 dogs and 4 cows. How many animals in all?'), sub(-1, 'hard', 16, 9, '16 balloons are up. 9 of them pop. How many are left?'), gap(-1, 'hard', 7, 12, 'There were 7 fish. Now there are 12. How many fish came?'),
  join(9, 6, 7, '9 birds sit on a roof. 6 more come. Then 7 fly away. How many are left?'), back(15, 8, 6, 'You have 15 beads. You use 8. Then you find 6 more. How many do you have now?'),
]);
const twins = [
  pair(2, 8, 'A toy shelf has 10 spaces. 8 toys are on it. How many more fit?'),
  ch('', 0, 'easy', 'Find the pair that makes 10.', '6 and 4', [['7 and 2', 'That makes 9. One more is needed.'], ['8 and 3', 'That makes 11. One too many.'], ['5 and 6', 'That makes 11. Try 5 and 5.']], ['Think of a box with ten spaces.', 'Check them one by one on your fingers.', 'One hand is full, and one more finger is up. How many are down?'], '6 fills six spaces and 4 fills the rest.', S.pairs, 2),
  teen(1, 6, '10 and 6 more. What number is that?'), teen(2, 3, 'Ana has a box of 10 pens and 3 more pens. How many pens?'),
  pair(-1, 3, '3 and how many more make 10?'), teen(-1, 8, 'What is 10 + 8?'), pair(-1, 2, 'What goes in the gap? 2 + ? = 10'), teen(-1, 5, 'What is one ten and 5 more?'),
  add(0, 'medium', 7, 4, 'Leo has 7 cars. He gets 4 more. How many now?'),
  ch('', 1, 'medium', 'Which is the same as 9 + 7?', '10 and 6 more', [['10 and 7 more', '1 of the 7 went into the ten. It can\'t be used again.'], ['10 and 1 more', 'The 1 fills the ten. How many of the 7 are left?']], ['Fill the ten first.', '9 needs 1 more. Take it from the 7.', 'How many of the 7 are still there?'], 'Give 1 to the 9 to make ten. 6 of the 7 are left.', S.fill, 0),
  sub(1, 'medium', 11, 3, '11 frogs sit on a log. 3 hop off. How many are left?'), add(1, 'medium', 8, 4, 'What is 8 + 4?'),
  add(-1, 'medium', 9, 8, '9 ants walk. 8 more join. How many ants walk now?'), sub(-1, 'medium', 14, 8, 'What is 14 - 8?'), gap(-1, 'medium', 8, 11, 'What goes in the gap? 8 + ? = 11'), sub(-1, 'medium', 12, 3, 'You have 12 nuts. A bird takes 3. How many are left?'),
  three(2, 8, 6, 2, 'What is 8 + 6 + 2?'),
  ch('', 1, 'hard', 'Kim says 8 + 5 = 15. What went wrong?', 'She made 10, then added all 5', [['She forgot the 5', 'Then she would say 8.'], ['Nothing. 15 is right', 'Try it. 8 and 2 make 10, and 3 are left.']], ['Fill the ten first.', '8 needs 2 more. They come from the 5.', 'Only 3 of the 5 are left to add.'], '2 of the 5 fill the ten, so only 3 are left. That makes 13.', S.fill, 2),
  undo(0, 9, 7, '9 + 7 = 16. So what is 16 - 7?'),
  ch('', 3, 'hard', 'Which is the same as 13 - 7?', '10 take away 4', [['10 take away 7', '3 of the 7 are gone already. Take only what is left.'], ['10 take away 3', 'The 3 gets you to ten. How many of the 7 are still to go?']], ['Go down to ten first.', 'Taking 3 gets you from 13 to ten.', 'You need to take 7. You took 3.'], '13 take away 3 is 10. Then 4 of the 7 are still to go.', S.down, 2),
  gap(-1, 'hard', 9, 17, 'Max has 9 points. He needs 17. How many more does he need?'), three(-1, 9, 7, 1, 'You see 9 ducks, 7 goats and 1 horse. How many animals in all?'), sub(-1, 'hard', 15, 9, '15 cups are on a table. 9 fall off. How many are still there?'), gap(-1, 'hard', 6, 13, 'There were 6 kids. Now there are 13. How many kids came?'),
  join(8, 7, 9, '8 kids are on a bus. 7 more get on. Then 9 get off. How many are left?'), back(14, 6, 5, 'You have 14 coins. You spend 6. Then you find 5 more. How many do you have now?'),
];
export const ten = deck({
  title: 'Make a ten', level: 'early', notesText: NOTES,
  before: ch('tb', 1, 'medium', 'You have 8 grapes. You get 5 more. How many now?', '13', [['12', 'That is one short. Start counting after 8.'], ['15', 'That puts all 5 on a ten. But you had 8, not 10.']], ['', '', ''], '8 and 2 make 10. Then 3 more makes 13.', S.fill, 1),
  after: ch('ta', 1, 'medium', '9 ducks swim. 5 more come. How many now?', '14', [['13', 'That is one short. Start counting after 9.'], ['15', 'That puts all 5 on a ten. But 1 of them fills the ten.']], ['', '', ''], '9 and 1 make 10. Then 4 more makes 14.', S.fill, 2),
  lesson: {
    bigIdea: 'Ten is a full box. To add past ten, fill the box first. Then count what is left.', comparison: 'It is like eggs. Fill the box of ten. The extra eggs sit next to it.',
    cards: [
      card('A box holds 10 eggs. 7 eggs are in it.', 'How many more fill the box?', ['2', '3', '4'], '3', ['7 and 2 make 9. One space is still empty.', '', '7 and 4 make 11. One egg won\'t fit.'], '7 and 3 make 10. Now the box is full.', 'Find the pair that makes 10, in any order.', 'number pairs for ten'),
      card('8 eggs are in the box. You get 5 more.', 'What do you do first?', ['Put all 5 next to the box', 'Put 2 in the box', 'Take 2 out'], 'Put 2 in the box', ['Then the box is not full. A full box is easy to count.', '', 'Then the box has fewer eggs.'], 'The box has 10 and 3 are left. 10 and 3 make 13.', 'Fill the ten. Then add what is left.', 'making a ten'),
      card('You have one full box and 4 more eggs.', 'What number is that?', ['14', '104', '5'], '14', ['', 'That is one hundred four.', 'The full box counts as 10, not 1.'], 'The 1 in 14 means one ten. The 4 means four more.', 'A teen number is ten and some more.', 'tens and ones'),
      card('You have 13 eggs. You need to use 5.', 'Which eggs go first?', ['Eggs from the full box', 'The 3 next to the box'], 'The 3 next to the box', ['You can, but then two parts are left to count.', ''], 'Now you are at 10. Take 2 more and 8 are left.', 'Go down to ten. Then take the rest.', 'taking away through ten'),
      card('8 and 5 make 13.', 'So what is 13 take away 5?', ['18', '5', '8'], '8', ['That puts 5 on again. Take it off.', 'That is the part you took away.', ''], 'You put 5 on. Take the same 5 off and you are back at 8.', 'Adding and taking away undo each other.', 'fact families'),
    ],
  },
  questions: pairUp(main, twins),
});
