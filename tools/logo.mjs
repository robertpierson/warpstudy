// Draws the logo and the icon as pixels: one line, white letters, and one gold ship for the A. node tools/logo.mjs
import { chromium } from 'playwright'; import { mkdirSync, writeFileSync } from 'node:fs';
const rep = (n, r) => Array(n).fill(r), GLYPHS = {
  W: [...rep(3, '##......##'), ...rep(3, '##..##..##'), '##########', '.########.', '..##..##..'],
  A: ['.....l.....', '.....l.....', '....lgd....', '....lgd....', '...llgdd...', '..lllgddd..', '..lllgddd..', '.llll.dddd.', 'llll...dddd'],
  R: ['#######.', '########', '##....##', '##....##', '#######.', '######..', '##..###.', '##...###', '##....##'],
  P: ['#######.', '########', '##....##', '##....##', '########', '#######.', ...rep(3, '##......')],
  S: ['.######.', '########', '##......', '#######.', '.#######', '......##', '......##', '########', '.######.'],
  T: [...rep(2, '########'), ...rep(7, '...##...')], U: [...rep(7, '##....##'), '########', '.######.'],
  D: ['######..', '#######.', '##...###', ...rep(3, '##....##'), '##...###', '#######.', '######..'], Y: [...rep(2, '##....##'), '###..###', '.######.', '..####..', ...rep(4, '...##...')] };
const COLOR = { '#': '#fff', l: '#ffe08a', g: '#ffc247', d: '#e8962e' }, SHADE = '#5a3fd0';
/** Every row becomes as few boxes as it can. */
const boxes = (g, x0, y0, tint) => g.flatMap((row, y) => [...row.matchAll(/#+|l+|g+|d+/g)].map((m) => `<path fill="${tint ?? COLOR[m[0][0]]}" d="M${x0 + m.index} ${y0 + y}h${m[0].length}v1h-${m[0].length}z"/>`)).join('');
let x = 0; const at = [...'WARPSTUDY'].map((c) => { const p = [GLYPHS[c], x]; x += GLYPHS[c][0].length + (c === 'P' ? 3 : 1); return p; }), W = x - 1, H = 10;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${at.map(([g, a]) => boxes(g, a, 1, SHADE)).join('')}${at.map(([g, a]) => boxes(g, a, 0)).join('')}</svg>`;
writeFileSync('public/logo.svg', svg);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#4a1f96" d="M1 0h14v1h1v14h-1v1h-14v-1h-1v-14h1z"/>${boxes(GLYPHS.A, 2.5, 4, '#1c0d4a')}${boxes(GLYPHS.A, 2.5, 3)}</svg>`, br = await chromium.launch(), p = await br.newPage();
const shot = async (s, w, h, path) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<body style="margin:0">${s.replace('<svg', `<svg width="${w}" height="${h}" style="display:block"`)}`); await p.screenshot({ path, omitBackground: true }); };
mkdirSync('tmp', { recursive: true }); await shot(icon, 256, 256, 'public/icon.png'); await shot(svg, W * 12, H * 12, 'tmp/logo-big.png'); await br.close(); console.log(W, H);
