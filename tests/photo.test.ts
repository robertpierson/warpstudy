import { expect, it } from 'vitest';
import { goesOn, inkOnly, unwrap } from '../src/photo.ts';
it('keeps ink and drops shadows and specks', () => {
  const w = 120, h = 80, p = new Uint8ClampedArray(w * h * 4).fill(255);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const light = 240 - x * 1.4, ink = y > 30 && y < 36 && x > 20 && x < 100; const v = ink ? light * 0.4 : light; p.set([v, v, v, 255], (y * w + x) * 4); }
  p.set([0, 0, 0, 255], (10 * w + 60) * 4); // one speck
  const out = inkOnly(p, w, h), at = (x: number, y: number) => out[(y * w + x) * 4];
  expect(at(30, 33)).toBe(0); expect(at(90, 33)).toBe(0); expect(at(5, 5)).toBe(255); expect(at(115, 70)).toBe(255); expect(at(60, 10)).toBe(255);
});
it('joins lines that wrapped on paper and leaves the rest alone', () => {
  expect(unwrap('The cell gets its energy\nfrom sugar.\nMitosis: one cell becomes two\nMeiosis: four cells')).toBe('The cell gets its energy from sugar.\nMitosis: one cell becomes two\nMeiosis: four cells');
  expect(unwrap('Steps\na) first\nb) second')).toBe('Steps\na) first\nb) second');
});
it('does not glue two notes together because a big V looks like a small v', () => {
  expect(goesOn('The membrane controls what goes in', 'vacuoles store water')).toBe(false); expect(goesOn('Water turns to gas at the', 'surface of the sea')).toBe(true); expect(goesOn('Energy comes', 'from sugar')).toBe(true); expect(goesOn('Done.', 'from sugar')).toBe(false);
});
