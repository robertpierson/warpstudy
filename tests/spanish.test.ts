import { expect, it } from 'vitest';
// @ts-expect-error a plain script
import { found } from '../tools/strings.mjs';
import { lines as ES } from '../src/lang/es.ts';
import { T, useLang } from '../src/i18n.ts';
import { S } from '../src/save.ts';
const blanks = (s: string) => (s.match(/\{\w+\}|#/g) ?? []).sort().join();
it('every menu line has Spanish, with the same blanks', () => {
  expect([...found().out.keys()].filter((k: string) => !(k in ES))).toEqual([]); for (const [en, es] of Object.entries(ES)) { expect(blanks(es), en).toBe(blanks(en)); expect(es.trim().length, en).toBeGreaterThan(0); }
});
it('numbers inside a line carry over, and English stays English', async () => { expect(T('Best jump: 120 on question 7')).toBe('Best jump: 120 on question 7'); await useLang('es'); expect(T('Best jump: 120 on question 7')).toBe('Mejor salto: 120 en la pregunta 7'); expect(T('Season 1')).toBe('Temporada 1'); expect(T('{n} ships', { n: 3 })).toBe('3 naves'); expect(T('I can\'t read "@" here.')).toBe('No puedo leer "@" aquí.'); S.set.lang = 'en'; });
