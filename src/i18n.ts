import { S } from './save.ts';
import { ES } from './es.ts';
/** Menus and buttons only. Lessons stay in the language of the notes. {n} style blanks are filled in after. */
export function T(s: string, fill?: Record<string, string | number>): string {
  let out = S.set.lang === 'es' ? ES[s] ?? s : s;
  if (S.set.lang === 'es' && !(s in ES)) missing.add(s);
  if (fill) for (const [k, v] of Object.entries(fill)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}
export const missing = new Set<string>();
