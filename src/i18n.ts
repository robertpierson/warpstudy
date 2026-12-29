import { S } from './save.ts';
import { LANGS } from './tuning.ts';
type Book = { lines: Record<string, string>; odd: [RegExp, string][] };
export { LANGS };
const files = import.meta.glob<Book>('./lang/*.ts'), books: Record<string, Book> = {};
/** Loads a language, then switches to it. English is built in. */
export async function useLang(lang: string) { if (!(lang in LANGS)) lang = 'en'; try { if (lang !== 'en') books[lang] ??= await files[`./lang/${lang}.ts`](); S.set.lang = lang; } catch { S.set.lang = 'en'; } }
/** The device's own language, when the game speaks it. */
export const guessLang = () => (navigator.languages ?? [navigator.language]).map((l) => l.toLowerCase().split('-')[0]).find((l) => l in LANGS) ?? 'en';
const odd = (b: Book, s: string) => { for (const [r, to] of b.odd) if (r.test(s)) return s.replace(r, to); return s; };
/** Menus and buttons only. Lessons stay in the language of the notes. {n} style blanks are filled in after, and numbers already in a line match a # in the list. */
export function T(s: string, fill?: Record<string, string | number>): string {
  let out = s; const b = books[S.set.lang];
  if (b) { const nums = s.match(/\d+/g) ?? []; let i = 0; out = b.lines[s] ?? b.lines[s.replace(/\d+/g, '#')]?.replace(/#/g, () => nums[i++]) ?? odd(b, s); }
  if (fill) for (const [k, v] of Object.entries(fill)) out = out.replaceAll(`{${k}}`, () => String(v));
  return out;
}
