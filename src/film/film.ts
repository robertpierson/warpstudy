// Draws one moment of one story scene, and mixes the soundtrack. Only used to make the demo video.
import { APP_NAME } from '../app-name.ts';
import { FX, BAR, bar, partyBar } from '../audio.ts';
import { Pixel, ShipView } from '../render/pixel.ts';
import { trailById } from '../render/trails.ts';
import { SCENES, type Cue } from './scenes.ts';
const $ = (id: string) => document.getElementById(id)!, px = new Pixel($('c') as HTMLCanvasElement); px.resize(1920, 960, 1); px.k = 4;
let ship: ShipView | null = null; $('nm').textContent = APP_NAME; $('ln').textContent = 'robertpierson.github.io/warpstudy';
const fix = () => { for (const a of ['width', 'height']) px.canvas.style.setProperty(a, a === 'width' ? '1920px' : '960px'); }; fix();
function frame(name: string, t: number) {
  const s = SCENES[name], scr = $('screen'), cam = $('cam'); px.back.clear(); px.front.clear(); px.alt = name === 'end' ? 9999 : 0; px.zoneA = px.zoneB = name === 'end' ? 8 : 0; cam.style.transform = ''; scr.style.display = 'none'; $('card').style.display = 'none';
  if (name === 'end') { ship ??= px.add(new ShipView('swift', 'ember')); px.scroll = 200 + t * 26; px.bodyArea = { x: 0.88, y: 0.2, r: 0.42 }; ship.pose = { x: 345 + Math.min(1, t) ** 0.4 * 10, y: 128 + Math.sin(t * 1.4) * 3, size: 168, roll: 0.8, yaw: 0.5, pitch: 0 }; ship.update(t, 240); const tr = trailById('dust'); for (const j of ship.jets) tr.draw(px.back, j.x, j.y, 110, t, 5, tr.c, 1); } else if (ship) { px.remove(ship); ship = null; }
  s.draw(px.back, t, { px, cam: (c) => { cam.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.k})`; }, card: (on) => { $('card').style.display = on ? 'block' : 'none'; }, screen: (r, mode = 'shot', hit = false) => { if (!r) return; Object.assign(scr.style, { display: 'block', left: `${r.x * 4}px`, top: `${r.y * 4}px`, width: `${r.w * 4}px`, height: `${r.h * 4}px` }); $('shot').style.display = mode === 'shot' ? 'block' : 'none'; $('go').style.display = mode === 'button' ? 'grid' : 'none'; $('go').classList.toggle('hit', hit); } });
  px.render(t);
}
/** cues in film time. music: a zone number, -2 town, -1 off. party: how near, -1 off. */
async function sound(cues: Cue[], total: number): Promise<string> {
  const c = new OfflineAudioContext(2, Math.ceil(total * 48000), 48000), lim = c.createDynamicsCompressor(), fx = c.createGain(), mu = c.createGain(), pa = c.createGain(); lim.connect(c.destination); fx.gain.value = 0.9; mu.gain.value = 0.75; pa.gain.value = 0.8; for (const g of [fx, mu, pa]) g.connect(lim);
  const list = [...cues].sort((a, b) => a.t - b.t); let m: { k: string; p: number } | null = null, n = 0, next = 0;
  const fill = (to: number) => { while (m && next < to) { const len = Math.min(BAR, to - next); if (len > 0.05) { const g = c.createGain(); g.connect(m.k === 'party' ? pa : mu); g.gain.setValueAtTime(1, next); if (len < BAR) { g.gain.setValueAtTime(1, next + len - 0.03); g.gain.linearRampToValueAtTime(0, next + len); } if (m.k === 'party') partyBar(c, g, next, n, m.p); else if (m.p === -2) partyBar(c, g, next, n, 0.12); else bar(c, g, next, n, m.p); n++; } next += len < BAR ? len : BAR; } };
  for (const q of list) { if (q.k === 'music' || q.k === 'party') { const p = q.p ?? 0; fill(q.t); m = p === -1 ? null : { k: q.k, p }; next = q.t; } else if (q.k in FX) (FX as Record<string, (a: BaseAudioContext, b: AudioNode, t: number, p?: number) => void>)[q.k](c, fx, q.t + 0.005, q.p); } fill(total);
  const b = await c.startRendering(), len = b.length, out = new DataView(new ArrayBuffer(44 + len * 4)), str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); out.setUint32(4, 36 + len * 4, true); str(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true); out.setUint32(24, 48000, true); out.setUint32(28, 192000, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, len * 4, true);
  const L = b.getChannelData(0), R = b.getChannelData(1); for (let i = 0; i < len; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  const u = new Uint8Array(out.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s);
}
Object.assign(window, { story: { frame, sound, scenes: Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, { len: v.len, cues: v.cues }])) } });
