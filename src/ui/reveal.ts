// Opening a crate or a daily gift. The prize is already saved before any of this moves, so skipping never costs anything.
import { stage } from '../app.ts';
import { Layer } from '../render/layer.ts';
import { paintTo } from '../render/pixel.ts';
import { C, HEX } from '../render/palette.ts';
import { onFrame } from '../time.ts';
import { T } from '../i18n.ts';
import { fx } from '../audio.ts';
import { btn, h, say } from './dom.ts';
import { KIND_ONE, RARE, bigPic, coins, rarityTag } from './pieces.ts';
import { crateShot, painter } from './glow.ts';
import type { Rarity } from '../tuning.ts';
import { wear, type Prize } from '../shop.ts';
import { img } from '../app.ts';
const ez = (x: number) => { const f = Math.min(1, Math.max(0, x)); return 1 - (1 - f) ** 3; }, W = 208, H = 164, cx = W / 2, cy = 124, mid = 66;
/** The better it is, the longer the crate holds on to it. */
const HOLD: Record<Rarity, number> = { common: 0.9, uncommon: 1, rare: 1.15, epic: 1.4, legendary: 1.8, cosmic: 2.5 }, BITS: Record<Rarity, number> = { common: 30, uncommon: 40, rare: 55, epic: 75, legendary: 100, cosmic: 150 };
const css = (c: number) => `#${HEX[c]}`;
/** The crate rattles, light forces its way out of the seam, then the lid goes over. */
function crate(x: CanvasRenderingContext2D, t: number, c: number[], boom: number, r: Rarity) {
  const s = t < boom ? Math.min(1, t / boom) : 0, k = Math.floor(t * 24), hard = 3 + HOLD[r] * 3, lift = r === 'cosmic' ? Math.round(ez(s * 1.4) * 9) : 0, dx = Math.round(Math.sin(k * 2.1) * s * s * hard), dy = Math.round(-Math.abs(Math.sin(t * 9)) * s * 4) - lift, open = Math.round(ez((t - boom) / 0.4) * 6) / 6, X = cx - 66 + dx, Y = cy - 70 + dy;
  x.fillStyle = 'rgba(7,6,26,.55)'; x.fillRect(cx - 50 + lift, cy + 27, 100 - lift * 2, 4);
  if (open) { const w = 34 + open * 14; for (const [q, z] of [[c[1], 1], [c[0], 0.68], [C.white, 0.34]] as const) { x.fillStyle = css(q) + (z === 1 ? '66' : z > 0.5 ? '88' : 'bb'); x.beginPath(); x.moveTo(cx - 34 * z, cy - 6); x.lineTo(cx + 34 * z, cy - 6); x.lineTo(cx + w * 1.7 * z, mid - 40); x.lineTo(cx - w * 1.7 * z, mid - 40); x.fill(); } }
  x.drawImage(crateShot(open ? 0 : Math.round(Math.sin(k * 1.3) * s * 3) * 0.06, open, c[0]), X, Y);
  if (s > 0.25) for (let i = 0; i < 9; i++) { const u = (i - 4) / 4, L = (s - 0.25) * (26 + ((i * 37) % 23)) * (HOLD[r] > 1.3 ? 1.5 : 1); x.fillStyle = css(i % 2 ? c[0] : c[1]) + (k % 2 ? 'cc' : '99'); x.beginPath(); x.moveTo(cx + u * 40 + dx - 2, cy - 4 + dy); x.lineTo(cx + u * 40 + dx + 2, cy - 4 + dy); x.lineTo(cx + u * (40 + L * 1.4) + dx, cy - 4 + dy - L); x.fill(); }
}
function gift(l: Layer, t: number, c: number[], boom: number) {
  const s = t < boom ? Math.min(1, t / boom) : 0, sq = Math.sin(t * 13) * s * 3, w = 46 + sq, hh = 34 - sq, x = cx - w / 2, y = cy + 21 - hh, un = ez((t - boom * 0.45) / (boom * 0.5)), open = ez((t - boom) / 0.4);
  l.rect(cx - 30, cy + 21, 60, 3, C.ink);
  if (open < 1) for (const d of [-1, 1]) { const a = open * 1.5; l.poly([[cx, cy + 21], [cx + d * (w / 2) * (1 + open * 0.6), cy + 21], [cx + d * (w / 2) * (1 + open * 1.5), y + a * 18], [cx, y + a * 34]], d < 0 ? C.violet : C.indigo); }
  if (open <= 0) { for (let i = 0; i < 5; i++) l.rect(x + 4 + i * 10, y + 5 + (i % 2) * 12, 2, 2, C.lilac); l.rect(cx - 3, y, 6, hh * (1 - un), C.gold); l.rect(x, y + hh * 0.45, w * (1 - un), 5, C.gold); }
  const drop = un * 40; for (const d of [-1, 1]) { const X = cx + d * (7 + drop * 0.7), Y = y - 4 - Math.sin(un * 3) * 14 + drop * 0.5; if (open < 0.6) { l.poly([[X - d * 7, Y + 3], [X + d * 6, Y - 5], [X + d * 6, Y + 5]], C.gold); l.px(X + d * 3, Y, C.orange); } } if (un < 0.2) l.rect(cx - 2, y - 4, 5, 5, C.butter); void c;
}
export function reveal(kind: 'crate' | 'gift', prize: Prize, done: () => void, title: string) {
  const p = prize.piece, rare: Rarity = p?.item.rarity ?? 'legendary', c = rare === 'cosmic' && p ? [C.cyan, C.rose] : RARE[rare].c, boom = stage.calm ? 0 : kind === 'crate' ? HOLD[rare] : 0.85, l = new Layer(W, H), cv = h('canvas', { width: W, height: H, class: 'pix', 'aria-hidden': 'true' }), x = cv.getContext('2d')!, im = x.createImageData(W, H), sheet = h('canvas', { width: W, height: H }), back = painter(rare, W, H, mid / H);
  const bits = Array.from({ length: BITS[rare] }, (_, i) => ({ a: i * 2.39996, v: 40 + ((i * 53) % 90), c: rare === 'cosmic' ? [C.white, C.cyan, C.rose, C.gold, C.lilac, C.mint][i % 6] : [C.white, c[0], c[1]][i % 3] }));
  let t = 0, shown = false; const pic = h('div', { class: 'prize' }), text = h('div', { class: 'col center', style: 'gap:.5rem;align-items:center;min-height:9.5rem' }), skip = btn(T('Skip'), () => open(), 'ghost small'), dlg = h('dialog', { class: `reveal ${rare}`, 'aria-label': title }, h('h2', null, title), h('div', { class: 'theater' }, cv, pic), text);
  const close = () => { stop(); dlg.close(); dlg.remove(); done(); };
  const open = () => {
    if (shown) return; shown = true; t = Math.max(t, boom); fx(kind === 'crate' && p && ['epic', 'legendary', 'cosmic'].includes(rare) ? 'level' : 'open');
    if (p) pic.append(img(bigPic(p), 'pix', p.kind === 'banner' ? 189 : 264, p.kind === 'banner' ? 105 : 176)); else pic.append(h('div', { class: 'huge gold num' }, `+${prize.coins}`));
    const ok = btn(T('Nice'), close, 'main'); text.replaceChildren(p ? h('h3', { class: 'won' }, T(p.item.name)) : h('h3', { style: 'font-size:1.4rem' }, T('{n} coins', { n: prize.coins })), ...(p ? [h('div', { class: 'row', style: 'justify-content:center' }, rarityTag(p.item.rarity), h('span', { class: 'tag' }, T(KIND_ONE[p.kind])))] : []), ...(prize.repeat ? [h('p', { class: 'row', style: 'justify-content:center' }, T('You already have this one.'), coins(prize.coins, '+'))] : []), h('div', { class: 'row', style: 'justify-content:center' }, ok, p && !prize.repeat ? btn(T('Wear it now'), () => { wear(p); fx('tap'); close(); }) : null)); ok.focus(); say(p ? `${T(p.item.name)}. ${T(RARE[rare].name)}. ${prize.repeat ? T('You already have this one.') : ''}` : T('{n} coins', { n: prize.coins }));
  };
  let painted = -1; const draw = () => {
    const o = t - boom, R = o > 0 ? ez(o / 0.6) * 150 : 0;
    if (R && (t - painted > 0.06 || !shown)) { painted = t; back(im.data, (t / 9) % 1); } l.clear(); if (kind === 'gift') gift(l, t, c, boom || -1);
    x.fillStyle = '#0b0822'; x.fillRect(0, 0, W, H);
    if (o <= 0) { const s = Math.min(1, t / boom); for (let i = 0; i < 46; i++) { const f = (i * 0.618 + t * (0.5 + s)) % 1, a = i * 2.39996, d = (1 - f) * 120 + 8; x.fillStyle = css(rare === 'cosmic' ? [C.cyan, C.rose, C.white][i % 3] : [C.violet, C.indigo][i % 2]); if (rare === 'cosmic' || i % 2) x.fillRect(Math.round(cx + Math.cos(a) * d), Math.round(cy - 10 + Math.sin(a) * d * 0.7), f > 0.6 ? 2 : 1, f > 0.6 ? 2 : 1); } }
    else { x.save(); if (R < 149) { x.beginPath(); x.arc(cx, mid, R, 0, 7); x.clip(); } sheet.getContext('2d')!.putImageData(im, 0, 0); x.drawImage(sheet, 0, 0); x.restore(); for (const d of [0, 0.16, 0.32]) { const q = ez((o - d) / 0.9); if (q > 0 && q < 0.99 && !stage.calm) { x.strokeStyle = css(d ? c[0] : C.white); x.lineWidth = 3 * (1 - q) + 1; x.beginPath(); x.ellipse(cx, mid, q * 130, q * 96, 0, 0, 7); x.stroke(); } } }
    if (kind === 'crate') crate(x, t, c, boom || -1, rare); else { const g = sheet.getContext('2d')!, m = g.createImageData(W, H); paintTo(l, m); g.putImageData(m, 0, 0); x.drawImage(sheet, 0, 0); }
    if (o > 0 && o < 1.8 && !stage.calm) for (const b of bits) { const z = o < 0.7 ? 3 : o < 1.2 ? 2 : 1; x.fillStyle = css(b.c); x.fillRect(Math.round(cx + Math.cos(b.a) * b.v * ez(o)), Math.round(mid + 14 + Math.sin(b.a) * b.v * 0.8 * ez(o) + o * o * 30), z, z); }
  };
  let tick = 0; const stop = onFrame((_, dt) => { t += dt; if (t < boom && t - tick > 0.22) { tick = t; fx('tap'); } if (!shown && t >= boom + 0.12) open(); if (!stage.calm || t < 0.3) draw(); });
  text.append(skip); dlg.addEventListener('cancel', (e) => { e.preventDefault(); if (shown) close(); else open(); }); dlg.addEventListener('click', (e) => { if (e.target === cv || e.target === pic) open(); }); document.body.append(dlg); dlg.showModal(); skip.focus(); draw();
}
