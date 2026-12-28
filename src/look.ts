// Workbench for looking at art. Not part of the build.
import { Pixel, ShipView } from './render/pixel.ts';
import { SHIPS } from './render/ships.ts';
import { Launch } from './scene/launch.ts';
import { Town } from './scene/town.ts';
import { trailById } from './render/trails.ts';
const q = new URLSearchParams(location.search), px = new Pixel(document.querySelector('canvas')!, q.has('flat'));
const t = Number(q.get('t') ?? 1), mode = q.get('m') ?? 'ship';
px.alt = 9999; px.zoneA = px.zoneB = Number(q.get('z') ?? 4);
if (mode === 'ship') {
  const ids = (q.get('ids') ?? 'swift,manta').split(','), skins = (q.get('skins') ?? 'ember,lagoon').split(',');
  ids.forEach((id, i) => { const v = px.add(new ShipView(id, skins[i % skins.length])); v.pose = { x: px.W * (i + 0.5) / ids.length + 6, y: px.H / 2, size: Number(q.get('s') ?? 105), roll: Number(q.get('roll') ?? 0.8), yaw: Number(q.get('yaw') ?? 0.5) }; });
  px.bodyArea = { x: 0.7, y: 0.25, r: 0.5 };
}
if (mode === 'launch') {
  const big = document.createElement('canvas'), c2 = big.getContext('2d')!, w = Number(q.get('w') ?? 250), hh = Number(q.get('h') ?? 330); big.width = innerWidth; big.height = innerHeight; big.style.cssText = 'position:fixed;inset:0;z-index:9'; px.resize(w * 2, hh * 2, 1); document.body.append(big);
  const T = new Town(px.W, px.H, { x: 0, y: 0, w: px.W, h: px.H }), L = new Launch(px, { ship: q.get('ship') ?? 'swift', skin: q.get('skin') ?? 'ember', trail: 'dust', beam: '', launch: q.get('style') ?? 'straight', victory: '', banner: '' }, ['20% off', '$100 x 0.8', '= $80', 'then 20% off again', '$80 x 0.8', '= $64'], { x: T.pad.x, y: T.pad.y + 10 }, { x: px.W * 0.5, y: px.H * 0.44, size: Math.min(px.W * 0.8, px.H * 0.6) }, () => {});
  (q.get('at') ?? '0,0.9,1.5,2.1,2.7,3.2,3.7,4.0,4.3,4.7,5.0,5.3,5.7,6.1').split(',').map(Number).forEach((s, i) => { px.back.clear(); const alt = L.draw(s, s + 1); px.alt = alt * px.H; px.zoneA = px.zoneB = 0; T.draw(px.back, s, px.alt, 0); if (s > 5.15) L.draw(s, s + 1); px.render(s); c2.imageSmoothingEnabled = false; const n = Math.floor(innerWidth / (w + 6)); c2.drawImage(px.canvas, (i % n) * (w + 6), Math.floor(i / n) * (hh + 6), w, hh); });
} else if (mode === 'town') { const wide = px.W > px.H, T = new Town(px.W, px.H, wide ? { x: px.W * 0.33, y: 0, w: px.W * 0.67, h: px.H } : { x: 0, y: 0, w: px.W, h: px.H * 0.52 }); px.alt = 0; T.draw(px.back, t, 0, Number(q.get('folk') ?? 6)); const v = px.add(new ShipView('swift', 'ember')); v.pose = { x: T.pad.x, y: T.pad.y, size: T.pad.size, roll: 0.45, yaw: 0.5 }; px.render(t); }
else if (mode === 'zones') {
  const big = document.createElement('canvas'), c2 = big.getContext('2d')!; big.width = 1300; big.height = 760; document.body.style.background = '#000'; big.style.cssText = 'position:fixed;inset:0;z-index:9';
  px.resize(640, 360, 1);
  const pick = (q.get('list') ?? '0,1,2,3,4,5,6,7,8,9,10').split(',').map(Number);
  pick.forEach((z, i) => { px.zoneA = px.zoneB = z; px.rift = z === 10 ? Number(q.get('rift') ?? 0.6) : 0; px.scroll = z * 40; px.bodyArea = { x: 0.74, y: 0.34, r: 0.42 }; px.render(t); c2.imageSmoothingEnabled = false; c2.drawImage(px.canvas, (i % 4) * 325, Math.floor(i / 4) * 190, 320, 180); });
  document.body.append(big);
} else for (const v of px.views) { v.update(t, px.H); for (const j of v.jets) trailById(q.get('trail') ?? 'dust').draw(px.back, j.x, j.y, v.pose.size * 0.6, t, 5, trailById(q.get('trail') ?? 'dust').c, 1); }
if (mode === 'ship') px.render(t); (window as unknown as { ready: boolean }).ready = true; void SHIPS;
