import { S } from './save.ts';
import { ES, ODD } from './es.ts';
const odd = (s: string) => { for (const [r, to] of ODD) if (r.test(s)) return s.replace(r, to); return s; };
/** Menus and buttons only. Lessons stay in the language of the notes. {n} style blanks are filled in after, and numbers already in a line match a # in the Spanish list. */
export function T(s: string, fill?: Record<string, string | number>): string {
  let out = s;
  if (S.set.lang === 'es') { const nums = s.match(/\d+/g) ?? []; let i = 0; out = ES[s] ?? ES[s.replace(/\d+/g, '#')]?.replace(/#/g, () => nums[i++]) ?? odd(s); }
  if (fill) for (const [k, v] of Object.entries(fill)) out = out.replaceAll(`{${k}}`, () => String(v));
  return out;
}
