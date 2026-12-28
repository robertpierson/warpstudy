// Builds public/words.txt (used only to tell a typing slip from another real word).
import { createRequire } from 'node:module'; import fs from 'node:fs';
const w = createRequire(import.meta.url)('wordlist-english');
const keys = Object.keys(w).filter((k) => /^english\/(american\/)?(10|20|35|40|50|55|60)$/.test(k));
// Science words that sit one letter from another science word.
const extra = 'sulfite sulfide sulfate nitrite nitrate nitride chlorite chlorate chloride phosphite phosphate phosphide meiosis mitosis mitotic meiotic autotroph heterotroph prophase anaphase metaphase telophase interphase centromere centrosome centriole chromatin chromatid thymine thiamine adenine guanine cytosine alkane alkene alkyne ethane ethene ethyne glycogen glucagon'.split(' ');
const a = [...new Set([...keys.flatMap((k) => w[k]), ...extra])].filter((x) => /^[a-z]{4,}$/.test(x)).sort();
fs.writeFileSync('public/words.txt', a.join('\n')); console.log(a.length, a.includes('sulfite'));
