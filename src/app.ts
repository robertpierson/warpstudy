// The shell: one canvas behind, one screen in front, and the few things every screen needs.
import { Stage } from './scene/stage.ts';
import { add, h, hush, say, toast } from './ui/dom.ts';
import { Layer } from './render/layer.ts';
import { layerUrl } from './render/pixel.ts';
import { C } from './render/palette.ts';
import { SUITS, drawCrew } from './scene/crew.ts';
import { trailById } from './render/trails.ts';
import { drawBanner } from './render/banners.ts';
import { S, type Equip } from './save.ts';
import { T } from './i18n.ts';
import { music } from './audio.ts';

export let stage: Stage;
export const boot = (canvas: HTMLCanvasElement, flat: boolean) => { stage = new Stage(canvas, flat); };
let leave: (() => void) | null = null;
export let screen = ''; let rested = false;
/** Swap the screen. Focus moves to the new heading so keyboard and screen reader users land in the right place. */
export function show(name: string, el: HTMLElement, o: { scene?: Stage['mode']; tune?: 'dock' | 'race' | 'off'; focus?: string | false; leave?: () => void; title?: string } = {}) {
  hush(); const old = leave; leave = null; old?.(); screen = name; const app = document.getElementById('app')!; app.replaceChildren(el); scrollTo(0, 0);
  if (name !== 'menu') { if (history.state?.in !== true) history.pushState({ in: true }, ''); }
  if (o.scene) { stage.setMode(o.scene); if (o.scene !== 'race' && o.scene !== 'show' && o.scene !== 'sky') stage.setView({ x: 0, y: 0, w: innerWidth, h: innerHeight }, name !== 'menu'); }
  if (o.tune) music(o.tune, 0); leave = o.leave ?? null;
  if (o.focus !== false) { const f = el.querySelector<HTMLElement>(o.focus ?? 'h1, h2'); if (f) { if (!f.matches('button, input, a')) f.tabIndex = -1; f.focus({ preventScroll: true }); } }
  if (o.title && document.activeElement?.textContent !== o.title) say(o.title); // the focused heading already says it
  if (!rested && performance.now() > 45 * 60e3 && (name === 'menu' || name === 'results')) { rested = true; setTimeout(() => toast(S.ask ? T('Good stopping point. Everything is saved.') : T('Good stopping point.'), 6000), 1200); }
}
export const looks = () => { const c = document.documentElement.classList; c.toggle('contrast', S.set.contrast); c.toggle('less', stage.calm); c.toggle('roomy', S.set.roomy); c.toggle('large', S.set.text === 'large'); c.toggle('huge', S.set.text === 'huge'); c.toggle('unnamed', !S.set.names); document.documentElement.lang = S.set.lang; document.documentElement.dir = S.set.lang === 'ar' ? 'rtl' : 'ltr'; };

const pics = new Map<string, string>();
export const cached = (key: string, make: () => string) => { let u = pics.get(key); if (!u) { u = make(); if (pics.size > 600) pics.clear(); pics.set(key, u); } return u; };
/** The player's real ship and skin as a tiny picture. */
export const bannerPic = (id: string) => cached('b' + id, () => layerUrl(drawBanner(id)));
export const shipPic = (eq: Equip, w = 44, hh = 26, ghost = false, trail = false) => cached(`s${eq.ship}|${eq.skin}|${w}|${hh}|${ghost}|${trail ? eq.trail : ''}`, () => stage.px.snapshot(eq.ship, eq.skin, w, hh, { size: trail && hh > 40 ? w * 0.6 : Math.min(w * 0.86, hh * (hh > 40 ? 1.2 : 1.75)), x: w / 2 + (trail ? w * (hh > 40 ? 0.17 : 0.12) : 1), roll: 0.8, yaw: 0.5 }, trail ? (l, v) => { const t = trailById(eq.trail); for (const [i, j] of v.jets.entries()) t.draw(l, j.x, j.y, w * 0.4, 1.3, 4, t.c, i + 1); } : undefined, ghost));
export const crewPic = (i: number, k = 3) => cached(`f${i}|${k}`, () => { const l = new Layer(14 * k, 14 * k); drawCrew(l, SUITS[i % SUITS.length], k, 13 * k, k); return layerUrl(l); });
export const img = (src: string, cls = 'pix', w?: number, hh?: number) => h('img', { src, alt: '', class: cls, width: w === undefined ? undefined : String(w), height: hh === undefined ? undefined : String(hh) });

/** Small zone pictures for the map bar. */
export const zonePic = (i: number) => cached('z' + i, () => {
  const l = new Layer(18, 18), d = (r: number, a: number, b: number, x = 9, y = 9) => { l.disc(x, y, r, a); l.disc(x - 1.5, y - 1.5, r * 0.62, b); };
  if (i === 0) { d(7, C.teal, C.sea); l.rect(4, 5, 5, 3, C.mint); l.rect(9, 9, 4, 3, C.mint); l.rect(6, 12, 3, 2, C.mint); }
  if (i === 1) { d(6, C.silver, C.pale); l.rect(6, 7, 2, 2, C.steel); l.rect(10, 10, 3, 2, C.steel); l.rect(9, 5, 2, 1, C.steel); }
  if (i === 2) { d(6, C.brick, C.red); l.rect(5, 9, 6, 1, C.crimson); l.rect(8, 6, 4, 1, C.crimson); l.rect(8, 3, 3, 1, C.white); }
  if (i === 3) { d(8, C.tan, C.cream); for (const [y, c] of [[4, C.orange], [8, C.red], [12, C.orange]] as const) l.rect(9 - Math.sqrt(64 - (y - 9) ** 2) + 1, y, Math.sqrt(64 - (y - 9) ** 2) * 2 - 2, 2, c); l.rect(10, 10, 3, 2, C.crimson); }
  if (i === 4) { d(5, C.gold, C.butter); for (let x = 0; x < 18; x++) { const y = Math.round(11 - x * 0.24); if (x < 5 || x > 12) l.px(x, y, C.tan); else l.px(x, y + 1, C.tan); l.px(x, y + 1, x < 4 || x > 13 ? C.red : C.tan); } }
  if (i === 5) { d(5, C.steel, C.ice); l.rect(8, 9, 3, 3, C.white); }
  if (i === 6) { d(5, C.gold, C.cream); for (const [x, y] of [[9, 0], [9, 16], [1, 8], [16, 8], [3, 3], [14, 3], [3, 14], [14, 14]]) l.rect(x, y, 1, 2, C.butter); }
  if (i === 7 || i === 8) { const a = i === 7 ? C.lilac : C.pink, b = i === 7 ? C.violet : C.rose; for (let k = 0; k < 60; k++) for (const s of [0, Math.PI]) { const t = k / 9, r = 1 + t * 1.15; l.px(9 + Math.cos(t + s) * r, 9 + Math.sin(t + s) * r * 0.62, k < 26 ? a : b); } l.rect(8, 8, 3, 2, C.white); }
  if (i === 9) { l.disc(9, 9, 7, C.violet); l.disc(9, 9, 6, C.ink); l.px(5, 8, C.indigo); l.px(12, 11, C.violet); l.px(9, 5, C.lilac); }
  if (i === 10) { for (let y = 0; y < 18; y++) { const w = 3 + Math.round(Math.sin(y / 5) * 2); l.rect(9 - w, y, w * 2, 1, C.violet); l.rect(9 - w + 2, y, Math.max(1, w * 2 - 4), 1, C.cyan); l.rect(8, y, 2, 1, C.white); } }
  return layerUrl(l);
});
export const cluePic = () => cached('clue', () => { const l = new Layer(16, 13); l.rect(0, 4, 5, 5, C.navy); l.rect(1, 5, 3, 3, C.cyan); l.rect(11, 4, 5, 5, C.navy); l.rect(12, 5, 3, 3, C.cyan); l.rect(5, 3, 6, 7, C.silver); l.rect(6, 4, 4, 2, C.white); l.rect(7, 0, 2, 3, C.gold); l.rect(5, 6, 1, 1, C.steel); l.rect(7, 10, 2, 2, C.red); return layerUrl(l); });
export const toolPic = (k: 'read' | 'on' | 'off' | 'pause') => cached('t' + k, () => { const l = new Layer(11, 11); if (k === 'pause') { l.rect(2, 1, 3, 9, C.white); l.rect(6, 1, 3, 9, C.white); } else if (k === 'read') { l.rect(1, 1, 9, 6, C.white); l.rect(3, 7, 2, 2, C.white); l.rect(3, 3, 5, 1, C.indigo); l.rect(3, 5, 3, 1, C.indigo); } else { l.rect(1, 4, 2, 3, C.white); l.rect(3, 3, 1, 5, C.white); l.rect(4, 2, 1, 7, C.white); if (k === 'on') { l.rect(6, 4, 1, 3, C.cyan); l.rect(8, 2, 1, 7, C.cyan); } else { l.line(6, 4, 9, 7, C.red); l.line(9, 4, 6, 7, C.red); } } return layerUrl(l); });
export const coinPic = () => cached('coin', () => { const l = new Layer(11, 11); l.disc(5, 5, 5, C.red); l.disc(5, 5, 4, C.gold); l.rect(4, 2, 2, 7, C.butter); l.px(3, 3, C.white); return layerUrl(l); });
