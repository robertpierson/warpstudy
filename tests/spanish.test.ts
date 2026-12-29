import { expect, it } from 'vitest';
// @ts-expect-error a plain script
import { found, SAFE } from '../tools/strings.mjs';
import { lines as ES } from '../src/lang/es.ts';
import { T, useLang } from '../src/i18n.ts';
import { S } from '../src/save.ts';
const blanks = (s: string) => (s.match(/\{\w+\}|#/g) ?? []).sort().join();
it('every menu line has Spanish, with the same blanks', () => {
  expect([...found().out.keys()].filter((k: string) => !(k in ES))).toEqual([]); for (const [en, es] of Object.entries(ES)) { expect(blanks(es), en).toBe(blanks(en)); expect(es.trim().length, en).toBeGreaterThan(0); }
});
it('privacy and safety lines stay English in the languages a small AI wrote', () => {
  const files = import.meta.glob<{ lines: Record<string, string> }>('../src/lang/*.ts', { eager: true }); expect(Object.keys(files).length).toBe(13);
  for (const [f, m] of Object.entries(files)) if (!f.endsWith('/es.ts')) { expect(Object.keys(m.lines).filter((k) => SAFE.test(k)), f).toEqual([]); for (const [en, out] of Object.entries(m.lines)) expect(blanks(out), `${f}: ${en}`).toBe(blanks(en)); }
  for (const s of ['If you join, the players in it can see your network address.', 'Turn live races off', "Don't use your real name.", 'Delete everything', 'A photo of notes is read on this device and never sent.']) expect(SAFE.test(s), s).toBe(true);
});
it('numbers inside a line carry over, and English stays English', async () => { expect(T('Best jump: 120 on question 7')).toBe('Best jump: 120 on question 7'); await useLang('es'); expect(T('Best jump: 120 on question 7')).toBe('Mejor salto: 120 en la pregunta 7'); expect(T('Season 1')).toBe('Temporada 1'); expect(T('{n} ships', { n: 3 })).toBe('3 naves'); expect(T('I can\'t read "@" here.')).toBe('No puedo leer "@" aquí.'); S.set.lang = 'en'; });
