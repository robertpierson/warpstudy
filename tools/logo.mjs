// Draws the logo and the icon: two lines of solid letters, one color, and one ship for the A. node tools/logo.mjs
import { chromium } from 'playwright'; import { mkdirSync, writeFileSync } from 'node:fs';
const INK = '#fff', SHIP = '#ffc247', LETTERS = { W: [112, 'M10 0L30 100L56 26L82 100L102 0'], R: [84, 'M13 114V13H48Q70 13 70 35T48 57H13M42 57L72 112'], P: [82, 'M13 114V13H48Q70 13 70 37T48 61H13'], S: [82, 'M76 13H36Q13 13 13 31T36 50H48Q69 50 69 69T48 87H4'], T: [80, 'M0 13H80M40 13V114'], U: [84, 'M13 -14V58Q13 87 42 87T71 58V-14'], D: [84, 'M13 13H38Q71 13 71 50T38 87H13Z'], Y: [82, 'M3 -10L41 50L79 -10M41 50V114'] };
/** Nose up, two swept wings. The only shape that isn't a letter. */
const ship = (at) => `<path fill="${SHIP}" stroke="none" transform="${at}" d="M50 -4L104 100L50 74L-4 100Z"/>`;
const line = (word) => { let x = 0, out = ''; for (const ch of word) { if (ch === 'A') { out += ship(`translate(${x + 1} 0)`); x += 112; continue; } const [w, d] = LETTERS[ch]; out += `<path transform="translate(${x} 0)" d="${d}"/>`; x += w + 11; } return [out, x - 11]; };
const [a, w] = line('WARP'), [b, w2] = line('STUDY'), k = w / w2, H = 114 + 100 * k, lean = 0.14, cut = (id, y) => `<clipPath id="${id}"><rect x="-40" y="${y}" width="900" height="100"/></clipPath>`, W = w + H * lean + 4;
const inside = `<g transform="translate(${H * lean + 2} 0) skewX(-8)"><g clip-path="url(#a)">${a}</g><g transform="translate(0 114) scale(${k})" clip-path="url(#a)">${b}</g></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="26" stroke-linejoin="round"><defs>${cut('a', 0)}</defs>${inside}</svg>`;
writeFileSync('public/logo.svg', svg);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="52" fill="#4a1f96"/><g transform="rotate(38 128 128)">${ship('translate(43 42) scale(1.7)')}</g></svg>`, br = await chromium.launch(), p = await br.newPage();
const shot = async (s, w, h, path) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<body style="margin:0">${s.replace('<svg', `<svg width="${w}" height="${h}" style="display:block"`)}`); await p.screenshot({ path, omitBackground: true }); };
mkdirSync('tmp', { recursive: true }); await shot(icon, 256, 256, 'public/icon.png'); await shot(svg, 1100, Math.round((1100 * H) / W), 'tmp/logo-big.png'); await br.close(); console.log(W, H);
