// Opening a crate or a daily gift. The prize is already saved before any of this moves, so skipping never costs anything.
import { stage } from '../app.ts';
import { Layer } from '../render/layer.ts';
import { paintTo } from '../render/pixel.ts';
import { C } from '../render/palette.ts';
import { onFrame } from '../time.ts';
import { T } from '../i18n.ts';
import { fx } from '../audio.ts';
import { btn, h, say } from './dom.ts';
import { KIND_NAMES, RARE, coins, piecePic, rarityTag } from './pieces.ts';
import { wear, type Prize } from '../shop.ts';
import { img } from '../app.ts';
const ez = (x: number) => { const f = Math.min(1, Math.max(0, x)); return 1 - (1 - f) ** 3; }, W = 160, H = 130, cx = 80, cy = 84;
/** Light spilling out, in the rarity's own color, before anyone can see what is inside. */
function rays(l: Layer, t: number, k: number, c: number[], n: number) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + t * 0.35, r = 96 * k, w = 0.07 + 0.03 * Math.sin(i * 5 + t * 3); l.poly([[cx, 60], [cx + Math.cos(a - w) * r, 60 + Math.sin(a - w) * r], [cx + Math.cos(a + w) * r, 60 + Math.sin(a + w) * r]], i % 2 ? c[0] : c[1]); } }
function crate(l: Layer, t: number, c: number[], boom: number, hard: number) {
  const shake = t < boom ? Math.min(1, t / boom) : 0, k = Math.floor(t * 24), dx = Math.round(Math.sin(k * 2.1) * shake * shake * hard), up = t < boom ? -Math.abs(Math.sin(t * 9)) * shake * 3 : 0, x = cx - 27 + dx, y = cy - 20 + up + (t > boom + 0.12 ? (t - boom - 0.12) ** 2 * 420 : 0), open = ez((t - boom) / 0.35), sink = t > boom + 0.12 ? (t - boom - 0.12) ** 2 * 420 : 0; if (sink > 60) return;
  if (!sink) l.rect(cx - 32 + dx, cy + 21, 64, 3, C.night); l.rect(x, y, 54, 40, C.plum); l.rect(x + 2, y + 2, 50, 36, C.brick); for (let i = 0; i < 4; i++) l.rect(x + 2, y + 10 + i * 8, 50, 1, C.plum); l.rect(x + 2, y + 3, 50, 2, C.orange);
  for (const q of [0, 48]) l.rect(x + q, y, 6, 40, C.steel); for (const q of [0, 48]) for (const w of [3, 34]) l.rect(x + q + 2, y + w, 2, 2, C.white); l.rect(x + 22, y + 13, 10, 12, C.gold); l.rect(x + 26, y + 16, 2, 5, C.ink);
  if (open > 0) { l.rect(x + 3, y - 2, 48, 6, C.white); l.rect(x + 3, y + 2, 48, 3, c[0]); }
  const cracks = Math.floor(shake * 6); for (let i = 0; i < cracks; i++) { const X = x + 8 + ((i * 17) % 40), Y = y + 5 + ((i * 11) % 26); l.line(X, Y, X + 5 - (i % 3) * 4, Y + 6, c[1]); l.line(X, Y + 1, X + 5 - (i % 3) * 4, Y + 7, c[0]); if (t > boom * 0.6) l.line(X, Y, X + (i % 2 ? 26 : -26), Y - 34, c[0]); }
  const a = open * 1.9, lx = x + open * 40, ly = y - 9 - Math.sin(open * 2.4) * 34; const at = (u: number, v: number): [number, number] => [lx + Math.cos(a) * u - Math.sin(a) * v, ly + Math.sin(a) * u + Math.cos(a) * v]; if (open < 1) { l.poly([at(-3, 0), at(57, 0), at(57, 10), at(-3, 10)], C.steel); l.poly([at(-1, 2), at(55, 2), at(55, 7), at(-1, 7)], C.red); }
}
function gift(l: Layer, t: number, c: number[], boom: number) {
  const s = t < boom ? Math.min(1, t / boom) : 0, sq = Math.sin(t * 13) * s * 3, w = 46 + sq, hh = 34 - sq, x = cx - w / 2, y = cy + 21 - hh, un = ez((t - boom * 0.45) / (boom * 0.5)), open = ez((t - boom) / 0.4);
  l.rect(cx - 30, cy + 21, 60, 3, C.night);
  if (open < 1) for (const d of [-1, 1]) { const a = open * 1.5; l.poly([[cx, cy + 21], [cx + d * (w / 2) * (1 + open * 0.6), cy + 21], [cx + d * (w / 2) * (1 + open * 1.5), y + a * 18], [cx, y + a * 34]], d < 0 ? C.violet : C.indigo); }
  if (open <= 0) { for (let i = 0; i < 5; i++) l.rect(x + 4 + i * 10, y + 5 + (i % 2) * 12, 2, 2, C.lilac); l.rect(cx - 3, y, 6, hh * (1 - un), C.gold); l.rect(x, y + hh * 0.45, w * (1 - un), 5, C.gold); }
  const drop = un * 40; for (const d of [-1, 1]) { const X = cx + d * (7 + drop * 0.7), Y = y - 4 - Math.sin(un * 3) * 14 + drop * 0.5; if (open < 0.6) { l.poly([[X - d * 7, Y + 3], [X + d * 6, Y - 5], [X + d * 6, Y + 5]], C.gold); l.px(X + d * 3, Y, C.orange); } } if (un < 0.2) l.rect(cx - 2, y - 4, 5, 5, C.butter); void c;
}
export function reveal(kind: 'crate' | 'gift', prize: Prize, done: () => void, title: string) {
  const p = prize.piece, r = p ? RARE[p.item.rarity] : RARE.common, c = p ? r.c : [C.gold, C.butter], big = !p ? 6 : { common: 8, rare: 10, epic: 14, cosmic: 20 }[p.item.rarity], boom = stage.calm ? 0 : kind === 'crate' ? 1.15 : 0.85, l = new Layer(W, H), cv = h('canvas', { width: W, height: H, class: 'pix', 'aria-hidden': 'true' }), x = cv.getContext('2d')!, im = x.createImageData(W, H), bits = Array.from({ length: big * 5 }, (_, i) => ({ a: i * 2.39996, v: 40 + ((i * 53) % 70), c: [C.white, c[0], c[1]][i % 3] }));
  let t = 0, shown = false; const pic = h('div', { class: 'prize' }), text = h('div', { class: 'col center', style: 'gap:.5rem;align-items:center;min-height:9.5rem' }), skip = btn(T('Skip'), () => open(), 'ghost small'), dlg = h('dialog', { class: 'reveal', 'aria-label': title }, h('h2', null, title), h('div', { class: 'theater' }, cv, pic), text);
  const close = () => { stop(); dlg.close(); dlg.remove(); done(); };
  const open = () => {
    if (shown) return; shown = true; t = Math.max(t, boom); fx(kind === 'crate' && p && (p.item.rarity === 'epic' || p.item.rarity === 'cosmic') ? 'level' : 'open');
    if (p) pic.append(img(piecePic(p), 'pix', p.kind === 'banner' ? 162 : 198, p.kind === 'banner' ? 90 : 132)); else pic.append(h('div', { class: 'huge gold num' }, `+${prize.coins}`));
    const ok = btn(T('Nice'), close, 'main'); text.replaceChildren(p ? h('h3', { style: 'font-size:1.4rem' }, T(p.item.name)) : h('h3', { style: 'font-size:1.4rem' }, T('{n} coins', { n: prize.coins })), ...(p ? [h('div', { class: 'row', style: 'justify-content:center' }, rarityTag(p.item.rarity), h('span', { class: 'tag' }, T(KIND_NAMES[p.kind])))] : []), ...(prize.repeat ? [h('p', { class: 'row', style: 'justify-content:center' }, T('You already have this one.'), coins(prize.coins, '+'))] : []), h('div', { class: 'row', style: 'justify-content:center' }, ok, p && !prize.repeat ? btn(T('Wear it now'), () => { wear(p); fx('tap'); close(); }) : null)); ok.focus(); say(p ? `${T(p.item.name)}. ${T(r.name)}. ${prize.repeat ? T('You already have this one.') : ''}` : T('{n} coins', { n: prize.coins }));
  };
  const draw = () => { l.clear(); const o = t - boom; if (o > 0) rays(l, stage.calm ? 1 : t, ez(o / 0.4), c, big); if (kind === 'crate') crate(l, t, c, boom || -1, big * 0.45); else gift(l, t, c, boom || -1); if (o > 0 && o < 1.4 && !stage.calm) for (const b of bits) l.rect(cx + Math.cos(b.a) * b.v * ez(o), 60 + Math.sin(b.a) * b.v * 0.8 * ez(o) + o * o * 34, o < 0.8 ? 2 : 1, o < 0.8 ? 2 : 1, b.c); im.data.fill(0); paintTo(l, im); x.putImageData(im, 0, 0); };
  let tick = 0; const stop = onFrame((_, dt) => { t += dt; if (t < boom && t - tick > 0.22) { tick = t; fx('tap'); } if (!shown && t >= boom + 0.12) open(); if (!stage.calm || t < 0.3) draw(); });
  text.append(skip); dlg.addEventListener('cancel', (e) => { e.preventDefault(); if (shown) close(); else open(); }); dlg.addEventListener('click', (e) => { if (e.target === cv || e.target === pic) open(); }); document.body.append(dlg); dlg.showModal(); skip.focus(); draw();
}
