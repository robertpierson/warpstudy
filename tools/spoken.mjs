import { parse, toWords } from '../src/expr.ts';
export const spoken = (s) => s.replace(/\[\[(.+?)\]\]/g, (_, m) => { try { return m.split('=').map((x) => (/^([a-z]'?\([a-z]\)|[a-z]'|d[a-z]\/d[a-z])$/i.test(x.trim()) ? x.trim() : toWords(parse(x)))).join(' equals '); } catch { return m; } }).replace(/\s+/g, ' ').trim();
