import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/topics/index.ts';
import { grows } from '../src/check.ts';
import { playNow } from '../src/playnow.ts';
describe('every hint is bigger than the one before', () => {
  it('knows a repeat from a step forward', () => {
    expect(grows(['Do the same thing to the top number.', 'Do the same thing to the top.', 'Count by 2.'])).toBe(false); expect(grows(['One.', 'Two.'])).toBe(false);
    expect(grows(['The second cut comes off the new price.', 'After the first cut it costs $45.', '10% of $45 is $4.50. Take that off $45.'])).toBe(true);
  });
  it.each(TOPICS.map((t) => [t.id, t.deck] as const))('%s', (_, d) => { expect(d.questions.filter((q) => !grows(q.clues)).map((q) => [q.id, q.clues])).toEqual([]); });
  it('own notes with no AI', () => { const d = playNow('The Moon\nThe Moon is 384,400 km away from Earth.\nNeil Armstrong walked on it in 1969.\nThe Moon has no air, so there is no wind.\nIts craters were made by falling rocks.\nThe Sea of Tranquility is a flat plain of dark lava.\nTides on Earth are caused by the gravity of the Moon.').deck!; expect(d.questions.filter((q) => !grows(q.clues)).map((q) => q.clues)).toEqual([]); });
});
