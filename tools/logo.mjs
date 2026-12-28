// Draws the logo and the icon: flat letters with folded corners, and a paper plane for the A. node tools/logo.mjs
import { chromium } from 'playwright'; import { mkdirSync, writeFileSync } from 'node:fs';
const INK = '#fff1d0', PLANE = '#ffc247', LETTERS = { W: [122, 'M8 -8L36 104L61 14L86 104L114 -8'], R: [86, 'M11 100V11H58L75 26V44L58 59H11M44 59L84 113'], P: [84, 'M11 100V11H56L73 26V46L56 61H11'], S: [84, 'M80 11H28L11 26V36L25 50H59L73 64V74L56 89H4'], T: [82, 'M0 11H82M41 11V100'], U: [86, 'M11 0V72L28 89H58L75 72V0'], D: [86, 'M11 11H50L75 34V66L50 89H11Z'], Y: [92, 'M4 -8L46 58L88 -8M46 50V100'] };
/** Nose up, two wings, one crease. */
const plane = (x, y, k) => `<path fill="${PLANE}" transform="translate(${x} ${y}) scale(${k})" d="M48 0L0 100L48 76ZM54 0L102 100L54 76Z"/>`;
let x = 0, out = ''; for (const ch of 'WARP STUDY') { if (ch === ' ') { x += 26; continue; } if (ch === 'A') { out += plane(x - 6, 0, 1); x += 108; continue; } const [w, d] = LETTERS[ch]; out += `<path transform="translate(${x} 0)" d="${d}"/>`; x += w + 14; }
const W = x - 14, svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 100" fill="none" stroke="${INK}" stroke-width="22" stroke-miterlimit="12"><g>${out.replaceAll(`<path fill="${PLANE}"`, `<path stroke="none" fill="${PLANE}"`)}</g></svg>`;
writeFileSync('public/logo.svg', svg);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="44" fill="#1b1450"/><g transform="rotate(45 128 128)">${plane(46, 40, 1.61)}</g></svg>`, b = await chromium.launch(), p = await b.newPage();
const shot = async (s, w, h, path) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<body style="margin:0">${s.replace('<svg', `<svg width="${w}" height="${h}" style="display:block"`)}`); await p.screenshot({ path, omitBackground: true }); };
mkdirSync('tmp', { recursive: true }); await shot(icon, 256, 256, 'public/icon.png'); await shot(svg, 1100, Math.round(110000 / W), 'tmp/logo-big.png'); await b.close(); console.log(W);
