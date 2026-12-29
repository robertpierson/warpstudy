import { Pixel, ShipView, type Pose } from '../render/pixel.ts';
import { trailById } from '../render/trails.ts';
import { BAYER, C } from '../render/palette.ts';
import { skinById, type Skin } from '../render/skins.ts';
import { rng } from '../rng.ts';
import { zoneIndex } from '../tuning.ts';
import { S, lessMotion, type Equip } from '../save.ts';
import { engine, fx, type Fx } from '../audio.ts';
import { fps, now, onFrame } from '../time.ts';
import { Dock, type Rect } from './dock.ts';
import { Launch, LAUNCH_LEN } from './launch.ts';
import { drawHole } from './hole.ts';
import { ambient, drawBeam, sway } from './show.ts';
import { victoryById, type Path } from './moves.ts';
import { drawCrew } from './crew.ts';
import { drawGroup, place, starAt } from './sky.ts';
import { whole, type Group } from '../sky.ts';

export type Racer = { id: string; name: string; kind: 'you' | 'recorded' | 'live' | 'away' | 'best'; eq: Equip; dist: number };
type Lane = Racer & { view: ShipView; dd: number; y: number; h: number; push: number; roll: number; wob: number; hidden: boolean; beam: number };
export type Spot = { id: string; x: number; y: number; h: number; side: -1 | 0 | 1; gap: number; dist: number; hidden: boolean };
type Bit = { x: number; y: number; vx: number; vy: number; g: number; life: number; age: number; c: number; s: number };
const ease = (v: number) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };

/** Runs the one canvas behind the page: the dock, the launch, the race, the end, and a turntable for ships. */
/** A ship nobody has shown you yet. */
const SHADOW: Skin = { id: 'shadow', name: '', rarity: 'common', cols: [C.dusk, C.slate, C.slate, C.dusk, C.slate, C.ink] };
export class Stage {
  px: Pixel; mode: 'dock' | 'launch' | 'race' | 'show' | 'sky' | 'none' = 'dock'; view: Rect = { x: 0, y: 0, w: 1, h: 1 }; private css = { x: 0, y: 0, w: 0, h: 0 }; dock!: Dock; private bare = false; private parked?: ShipView; private shipPoke = -99; private arrive = 0;
  launch?: Launch; private launchT = 0; private launchRate = 1; private launchDone?: () => void; private stills = false;
  lanes: Lane[] = []; me = ''; focus = ''; private focusDist = 0; onSpots?: (s: Spot[], signs: { v: number; x: number; y: number }[]) => void; private zone = 0; private zoneT = 9; private speed = 0; private stretch = 0; bits: Bit[] = []; private rnd = rng(5); onZone?: (z: number) => void;
  edge = 0; private edgeOn = false; private beamT = -1; showShip?: ShipView; showEq?: Equip; showFire = -9; private spinA = 0; marks: { v: number; c: number }[] = []; private low = false; onEnd?: () => void; extraDraw?: (t: number) => void;
  constructor(canvas: HTMLCanvasElement, flat = false) { this.px = new Pixel(canvas, flat); this.setView({ x: 0, y: 0, w: innerWidth, h: innerHeight }); addEventListener('resize', () => { this.px.resize(); this.setView(this.css, this.bare); }); onFrame((t, dt) => this.frame(t, dt)); }
  get calm() { return lessMotion(); }
  /** Where the picture should sit, in page pixels. The canvas always fills the window. bare: only stars, for pages full of panels. */
  setView(r: Rect, bare = false) {
    this.css = r; this.bare = bare; const k = this.px.k; this.view = { x: r.x / k, y: r.y / k, w: Math.max(40, r.w / k), h: Math.max(30, r.h / k) };
    this.dock = new Dock(this.px.W, this.px.H, this.view); const v = this.view, m = Math.min(this.px.W, this.px.H);
    const under = this.mode !== 'race' && v.w < v.h * 1.1; // on a tall screen the planet sits under the pad, off the words
    this.px.bodyArea = { x: (v.x + v.w * (under ? 0.5 : 0.86)) / this.px.W, y: (v.y + v.h * (under ? 1.12 : 0.26)) / this.px.H, r: bare ? 0 : (Math.min(v.h * 0.52, v.w * (under ? 0.6 : 0.42))) / m };
  }
  setMode(m: Stage['mode']) {
    if (m === this.mode && m !== 'dock') return; this.mode = m; this.px.dim = 0;
    if (m !== 'race') { for (const l of this.lanes) this.px.remove(l.view); this.lanes = []; engine(-1); this.edge = 0; this.edgeOn = false; this.px.rift = 0; this.beamT = -1; }
    if (m !== 'dock' && this.parked) { this.px.remove(this.parked); this.parked = undefined; }
    if (m !== 'launch' && this.launch) { this.launch.end(); this.launch = undefined; }
    if (m !== 'show' && this.showShip) { this.px.remove(this.showShip); this.showShip = undefined; }
    if (m !== 'sky' && this.scout) { this.px.remove(this.scout); this.scout = undefined; }
    if (m === 'dock') { this.park(); this.arrive = now(); }
  }
  park() { if (this.parked) this.px.remove(this.parked); this.parked = this.mode === 'dock' ? this.px.add(new ShipView(S.eq.ship, S.eq.skin)) : undefined; }
  // ---- the night sky ----
  /** heaven: your topics as stars. over: where they go on the menu, in page pixels. */
  heaven: Group[] = []; over: Rect | null = null; private scout?: ShipView; private aim = -1; private trip?: { i: number; to: Group; t0: number; hit: boolean; from: boolean };
  /** One topic with the star in question marked, or every topic when star is left out. */
  showSky(gs: Group[], star = -1) { this.setMode('sky'); this.heaven = gs; this.aim = star; this.trip = undefined; this.scout ??= this.px.add(new ShipView(S.eq.ship, S.eq.skin)); }
  /** The ship flies up to a star and lights it. */
  lightStar(to: Group) { this.trip = { i: this.aim, to, t0: now(), hit: false, from: whole(this.heaven[0]) }; this.aim = -1; }
  private drawSky(t: number) {
    const { px } = this, v = this.view, one = this.heaven.length === 1, ship = this.scout; px.zoneA = px.zoneB = 0; px.scroll = 0; if (!ship) return;
    const size = Math.min(v.h * 0.5, v.w * 0.26), home = { x: v.x + v.w * 0.15, y: v.y + v.h * 0.66 }, at = { ...home }, s = Math.min(v.h / 32, (v.w * 0.62) / 32, 2.6), x = v.x + v.w * 0.55 - 16 * s, y = v.y + v.h * 0.47 - 12 * s, q = this.trip, e = q ? (this.calm ? 9 : t - q.t0) : 0;
    if (q && one) {
      const [sx, sy] = starAt(this.heaven[0], q.i, x, y, s), up = ease(e / 1.1) * (1 - ease((e - 2.6) / 1)); at.x += (sx - size * 0.55 - home.x) * up; at.y += (sy + size * 0.1 - home.y) * up;
      if (!q.hit && e >= 1.1) { q.hit = true; this.heaven = [q.to]; fx('level'); this.spark(sx, sy, 110, [C.white, C.butter, C.gold, C.cyan], 80, 20, 1.3, 1); }
      if (e >= 1.1 && e < 1.9) { const R = 4 + (e - 1.1) * 60; for (let i = 0; i < 60; i++) px.front.rect(sx + Math.cos(i / 9.55) * R, sy + Math.sin(i / 9.55) * R * 0.8, 1, 1, i % 2 ? C.gold : C.white); }
    }
    if (one) drawGroup(px.back, this.heaven[0], x, y, s, t, { aim: this.aim, grow: q && !q.from ? ease((e - 1.6) / 1.4) : 1 }); else for (const p of place(this.heaven, { x: v.x + v.w * 0.26, y: v.y + 2, w: v.w * 0.72, h: v.h - 20 })) drawGroup(px.back, p.g, p.x, p.y, p.s, t);
    const bx = Math.round(v.x + v.w * 0.86), by = Math.round(v.y + v.h - 9), w = 34; px.back.poly([[bx - w / 2 + 3, by], [bx + w / 2 - 3, by], [bx + w / 2, by + 4], [bx - w / 2, by + 4]], C.slate); px.back.rect(bx - w / 2, by + 4, w, 2, C.lilac); drawCrew(px.back, skinById(S.eq.skin).cols[0], bx - 6, by + 2, 1, true, !!q || !one);
    const go = !!q && e < 3.6 && !this.calm; ship.pose = { x: Math.round(at.x), y: Math.round(at.y + (this.calm ? 0 : Math.sin(t * 1.4) * 1.2)), size, roll: 0.55 + (go ? Math.sin(Math.min(1, e / 1.1) * Math.PI) * 0.5 : 0), yaw: 0.5, pitch: go && e < 1.1 ? 0.3 : 0 };
    ship.update(t, px.H, px.still); if (go) for (const j of ship.jets) trailById(S.eq.trail).draw(px.back, j.x, j.y, size * 0.7, t, 3, trailById(S.eq.trail).c, 2);
  }
  pokeShip() { this.shipPoke = now(); fx('roll'); }
  startLaunch(lines: string[], quick: boolean, done: () => void) {
    this.setMode('launch'); this.setView(this.css); const v = this.view, p = this.dock.pad;
    this.launch = new Launch(this.px, S.eq, lines, { x: p.x, y: p.y + v.h * 0.06 }, { x: v.x + v.w * 0.5, y: v.y + v.h * 0.49, size: Math.min(v.w * 0.78, v.h * 0.6) }, (f: Fx) => fx(f));
    this.stills = this.calm; this.launchT = this.stills ? 0 : quick ? 2.3 : 0; this.launchRate = quick ? (LAUNCH_LEN - 2.3) / 1.5 : 1; this.launchDone = done;
  }
  skipLaunch() { if (this.mode === 'launch') { const d = this.launchDone; this.launchDone = undefined; d?.(); } }
  // ---- race ----
  startRace(racers: Racer[], me: string, from = 0) { this.hole = this.holeR = 0; this.near = false;
    this.setMode('race'); this.px.clearShips(); this.me = me; this.focus = me; this.focusDist = from; this.zone = zoneIndex(from); this.zoneT = 9; this.px.zoneA = this.px.zoneB = this.zone; this.px.mix = 0; this.px.bodyOff = [0, 0]; this.bits = [];
    this.lanes = racers.map((r) => ({ ...r, view: this.px.add(new ShipView(r.eq.ship, r.eq.skin, r.kind === 'best')), dd: r.dist, y: 0, h: 0, push: 0, roll: 0, wob: 0, hidden: false, beam: 0 })); this.onZone?.(this.zone);
  }
  /** Someone joined after the start. */
  join(r: Racer) { this.lanes.push({ ...r, view: this.px.add(new ShipView(r.eq.ship, r.eq.skin, false)), dd: r.dist, y: 0, h: 0, push: 0, roll: 0, wob: 0, hidden: false, beam: 0 }); }
  part(id: string) { const l = this.lane(id); if (!l) return; this.px.remove(l.view); this.lanes = this.lanes.filter((x) => x !== l); if (this.focus === id) this.focus = this.me; }
  lane(id: string) { return this.lanes.find((l) => l.id === id); }
  /** A right answer: hold, wind up, surge. Bigger levels go bigger. */
  surge(id: string, dist: number, power: number, called = false) { const l = this.lane(id); if (!l) return; l.dist = dist; if (id === this.me) { l.push = power; this.stretch = power >= 0.95 && !this.calm ? 1.2 : 0; if (called && !this.calm) { l.roll = 1; fx('roll'); } fx('surge', power); } }
  wobble(id: string) { const l = this.lane(id); if (l) l.wob = 1; }
  fireBeams() { this.beamT = 0; }
  midF = 0.44; private vicT = -9; private act?: { f: Path['f']; s: number };
  /** The player's own victory move. In the hangar it plays on the turntable. */
  victory(id = this.lane(this.me)?.eq.victory ?? this.showEq?.victory ?? 'roll') { this.play(victoryById(id), 1.3); }
  play(p: Path, s: number) { if (!this.calm) { this.act = { f: p.f, s }; this.vicT = now(); fx('roll'); } }
  private flourish(t: number) { const f = (t - this.vicT) / (this.act?.s ?? 1); return this.act && f >= 0 && f < 1 && !this.calm ? this.act.f(f) : null; }
  private tun = 0; private gustT = 0; private gustY = 0;
  /** The Wormhole: rings rush past for under a second. */
  tunnel() { if (!this.calm) this.tun = 0.95; }
  gust(id: string) { const l = this.lane(id); if (l && !this.calm) { this.gustT = 0.6; this.gustY = l.y + l.h / 2; } }
  private rush(dt: number, t: number) {
    const { px } = this, v = this.view, me = this.lane(this.me)!;
    if (this.tun > 0) { this.tun = Math.max(0, this.tun - dt); const cx = v.x + v.w * 0.7, cy = me.view.pose.y, cols = [C.violet, C.cyan, C.pink, C.indigo]; for (let i = 0; i < 9; i++) { const f = ((t * 1.6 + i / 9) % 1) ** 2, rx = 4 + f * v.w * 0.75, ry = 3 + f * v.h * 0.75, n = Math.round(14 + rx * 0.9); for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + i + t * 2; px.back.rect(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 1 + f * 4, 1 + f * 3, cols[i % 4]); } } }
    if (this.gustT > 0) { this.gustT = Math.max(0, this.gustT - dt); for (let i = 0; i < 12; i++) { const x = v.x + v.w * (1 - (((1 - this.gustT / 0.6) * 1.6 + i * 0.09) % 1.3)), y = this.gustY + Math.sin(i * 2.3) * 15; for (let k = 0; k < 16; k++) px.front.px(x + k, y + Math.sin(k / 3 + i) * 2, i % 2 ? C.white : C.ice); } }
  }
  private fixT = -9; private fixN = 0; private fixDone?: () => void;
  /** The biggest moment in the game: a hurt ship is patched, one plate for each idea fixed, and then it shines. */
  repair(n: number, done: () => void) { this.fixN = Math.max(1, Math.min(3, n)); this.fixT = now(); this.fixDone = done; }
  private mend(me: Lane, t: number) {
    if (!this.fixN) return; const f = this.px.front, q = me.view.pose, s = q.size, e = this.calm ? 99 : t - this.fixT, end = 0.7 + this.fixN * 0.55, spots = [[-0.12, 0.04], [0.14, 0.01], [-0.3, -0.03]].slice(0, this.fixN), w = Math.max(3, Math.round(s * 0.055));
    spots.forEach(([a, b], i) => { const x = Math.round(q.x + a * s), y = Math.round(q.y + b * s), at = 0.7 + i * 0.55, k = e - at;
      if (k < 0) { f.rect(x - w, y - w / 2, w * 2, w, C.ink); f.rect(x - w / 2, y - w, w, w * 2, C.ink); f.px(x + 1, y, C.orange); if (Math.floor(e * 14 + i) % 3 === 0) this.bits.push({ x, y, vx: -30 - this.rnd() * 30, vy: -14 - this.rnd() * 22, g: -6, life: 0.9, age: 0, c: this.rnd() < 0.5 ? C.steel : C.dusk, s: 3 }); return; }
      f.rect(x - w - 1, y - w / 2 - 1, w * 2 + 2, w + 2, C.ink); f.rect(x - w, y - w / 2, w * 2, w, k < 0.12 ? C.white : C.gold); f.rect(x - w, y - w / 2, w * 2, 1, C.butter);
      if (k < 0.3) { this.spark(x, y, 9, [C.white, C.butter, C.gold], 90, 160, 0.5, 1); if (k < 0.02) fx('coin'); } });
    if (e >= end && e < end + 1.1) { const g = (e - end) / 1.1, R = s * (0.5 + g * 1.7), m = 90; for (let i = 0; i < m; i++) { const a = (i / m) * 6.283; f.rect(q.x + Math.cos(a) * R, q.y + Math.sin(a) * R * 0.72, g < 0.5 ? 3 : 2, g < 0.5 ? 3 : 2, [C.white, C.gold, C.mint][i % 3]); } }
    if (e >= end && this.fixDone) { const d = this.fixDone; this.fixDone = undefined; for (const dx of [-0.6, 0, 0.6]) this.spark(q.x + dx * s, q.y - s * 0.2, 120, [C.gold, C.mint, C.cyan, C.pink, C.white], 150, 70, 1.9, 2); d(); }
  }
  /** How many ideas the black hole holds. In a race it trails the ship. On the lobby it hangs in the sky. */
  hole = 0; near = false; private holeR = 0; private holeAt = { x: 0, y: 0 };
  /** An idea falls in, or comes back out. */
  eat(n: number) { const l = this.lane(this.me), was = this.hole; this.hole = n; if (!l || this.calm || n === was) return; const p = l.view.pose, h = this.holeAt, inn = n > was, a = inn ? p : h, b = inn ? h : p;
    for (let i = 0; i < 70; i++) { const life = 0.5 + this.rnd() * 0.6, s = p.size * 0.3; this.bits.push({ x: a.x + (this.rnd() - 0.5) * s, y: a.y + (this.rnd() - 0.5) * s, vx: (b.x - a.x) / life, vy: (b.y - a.y) / life, g: 0, life, age: 0, c: (inn ? [C.cyan, C.ice, C.violet] : [C.gold, C.butter, C.white])[i % 3], s: i % 4 ? 1 : 3 }); } }
  private chase(dt: number, t: number, me: Lane) {
    const v = this.view, want = this.hole ? me.h * Math.min(0.34, 0.13 + this.hole * 0.05) * (this.near ? 1.35 : 1) : 0; this.holeR += (want - this.holeR) * (this.calm ? 1 : Math.min(1, dt * 2.5));
    this.holeAt = { x: v.x + v.w * (this.near ? 0.16 : 0.07) + (this.calm ? 0 : Math.sin(t * 0.9) * 3), y: me.y + me.h * 0.54 }; drawHole(this.px.back, this.holeAt.x, this.holeAt.y, this.holeR, this.calm ? 1 : t);
  }
  openEdge() { this.edgeOn = true; this.edge = 0; }
  spark(x: number, y: number, n: number, cols: number[], v = 40, g = 0, life = 0.8, s = 1) { if (this.calm) return; if (this.low) n = Math.ceil(n / 2); for (let i = 0; i < n && this.bits.length < 700; i++) { const a = this.rnd() * 6.283, q = v * (0.3 + this.rnd() * 0.7); this.bits.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, g, life: life * (0.5 + this.rnd() * 0.5), age: 0, c: cols[i % cols.length], s }); } }
  private arriveFx(z: number) {
    const v = this.view, r = this.rnd, add = (n: number, f: (i: number) => Bit) => { for (let i = 0; i < n; i++) this.bits.push(f(i)); }, L = v.x + v.w, mk = (o: Partial<Bit>): Bit => ({ x: L, y: v.y + r() * v.h, vx: -90, vy: 0, g: 0, life: 1.4, age: 0, c: 17, s: 1, ...o });
    if (this.calm) return;
    if (z === 1) add(90, () => mk({ x: v.x + r() * v.w, y: v.y + v.h, vx: -20 - r() * 50, vy: -25 - r() * 60, g: 45, c: [C.silver, C.pale, C.steel][(r() * 3) | 0], s: r() < 0.2 ? 2 : 1 }));
    if (z === 2) add(140, () => mk({ x: L + r() * 80, vx: -170 - r() * 120, vy: r() * 16 - 8, c: [C.red, C.orange, C.brick, C.butter][(r() * 4) | 0], s: r() < 0.3 ? 2 : 1 }));
    if (z === 3) add(60, () => mk({ x: v.x + v.w * (0.6 + r() * 0.4), vx: (r() - 0.5) * 60, vy: (r() - 0.5) * 60, c: [C.cream, C.orange, C.tan][(r() * 3) | 0], life: 1 }));
    if (z === 4) add(120, () => { const a = r() * 6.28; return mk({ x: v.x + v.w * 0.86 + Math.cos(a) * v.w * 0.2, y: v.y + v.h * 0.26 + Math.sin(a) * 9, vx: -60 - r() * 90, vy: Math.sin(a) * 60, c: [C.butter, C.gold, C.red][(r() * 3) | 0], s: r() < 0.3 ? 2 : 1 }); });
    if (z === 5) add(70, () => mk({ x: L + r() * 60, vx: -60 - r() * 60, vy: 10 + r() * 20, c: [C.white, C.ice, C.pale][(r() * 3) | 0], life: 1.8 }));
    if (z === 6) add(110, () => { const a = r() * 6.28; return mk({ x: v.x + v.w * 0.86, y: v.y + v.h * 0.26, vx: Math.cos(a) * 130, vy: Math.sin(a) * 130, c: [C.butter, C.gold, C.red, C.white][(r() * 4) | 0], s: 2, life: 0.9 }); });
    if (z === 7) add(130, () => mk({ x: v.x + r() * v.w, y: v.y + v.h * (0.4 + r() * 0.5), vx: -20 - r() * 60, vy: -30 * r(), c: [C.lilac, C.mist, C.white, C.butter][(r() * 4) | 0] }));
    if (z === 8) add(110, (i) => { const a = i * 0.5; return mk({ x: v.x + v.w * 0.75, y: v.y + v.h * 0.4, vx: Math.cos(a) * (30 + i), vy: Math.sin(a) * (16 + i * 0.5), c: [C.pink, C.rose, C.butter][i % 3], life: 1.2 }); });
    if (z === 9) add(40, () => mk({ x: v.x + r() * v.w, vx: -6, vy: 0, c: [C.violet, C.indigo][(r() * 2) | 0], life: 1.8 }));
    if (z === 10) add(130, () => mk({ x: L, vx: -30 - r() * 140, vy: (r() - 0.5) * 50, c: [C.cyan, C.ice, C.white, C.lilac][(r() * 4) | 0], s: r() < 0.3 ? 2 : 1 }));
  }
  private frame(t: number, dt: number) {
    const { px } = this; px.back.clear(); px.front.clear(); px.still = this.calm || (this.mode === 'dock' && S.set.still); this.low = S.set.power === 'low' || (S.set.power === 'auto' && fps < (this.low ? 56 : 45));
    if (this.mode === 'dock') this.drawDock(t); else if (this.mode === 'launch') this.drawLaunch(t, dt); else if (this.mode === 'race') this.drawRace(t, dt); else if (this.mode === 'show') this.drawShow(t, dt); else if (this.mode === 'sky') this.drawSky(t);
    this.extraDraw?.(t); this.drawBits(dt); px.render(t);
  }
  private drawBits(dt: number) { const f = this.px.front; this.bits = this.bits.filter((b) => (b.age += dt) < b.life); for (const b of this.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; if (b.age / b.life > 0.7 && Math.floor(b.age * 20) % 2) continue; f.rect(b.x, b.y, b.s, b.s, b.c); } }
  private drawDock(t: number) {
    const { px, dock } = this, still = px.still, p = dock.pad; px.zoneA = px.zoneB = 0; px.scroll = 0;
    if (this.parked) this.parked.shown = !this.bare; if (this.bare) return; dock.draw(px.back, t, 0, still);
    if (!still) ambient(px.back, { x: 0, y: 0, w: px.W, h: px.H * 0.42 }, t, 'dock');
    if (this.over && this.heaven.length) { const k = px.k, r = this.over; for (const p of place(this.heaven, { x: r.x / k, y: r.y / k, w: r.w / k, h: r.h / k })) drawGroup(px.back, p.g, p.x, p.y, p.s, still ? 1 : t); }
    if (this.hole) { const tall = px.W < px.H; drawHole(px.back, px.W * (tall ? 0.2 : 0.36), px.H * (tall ? 0.17 : 0.24), Math.min(px.W, px.H) * (tall ? 0.05 : 0.045) * (1 + Math.min(8, this.hole) * 0.12), still ? 1 : t); }
    if (this.parked) { const q = t - this.shipPoke, on = q < 1.2, up = on ? Math.sin((q / 1.2) * Math.PI) : 0, land = this.calm ? 0 : 1 - ease((t - this.arrive) / 0.9), bob = still ? 0 : Math.round(Math.sin(t * 1.4) * 1.4); this.parked.pose = { x: p.x, y: p.y + bob - up * 26 - land * 40, size: p.size, roll: 0.45 + (on ? ease(q / 1.2) * Math.PI * 2 : 0) + (still ? 0 : Math.sin(t * 0.7) * 0.06), yaw: 0.5, pitch: up * 0.25 };
      if (on || land > 0.05) for (const j of this.parked.jets) trailById(S.eq.trail).draw(px.back, j.x, j.y, 26, t, 5, trailById(S.eq.trail).c, 2); }
  }
  private drawLaunch(t: number, dt: number) {
    const L = this.launch!, { px } = this; this.launchT += dt * (this.stills ? 1 : this.launchRate); let T = this.launchT, end = LAUNCH_LEN;
    if (this.stills) { const i = Math.min(3, Math.floor(this.launchT / 0.9)); T = [1.0, 2.2, 3.0, 6.1][i]; end = this.launchT >= 3.6 ? 0 : 99; }
    const alt = L.draw(T, this.stills ? 1 : t) * px.H; px.zoneA = px.zoneB = 0; px.scroll += dt * 20; px.back.d.length && this.dock.draw(px.back, t, alt * 0.9, px.still);
    if (T > 5.1) L.draw(T, this.stills ? 1 : t);
    if (T >= end) this.skipLaunch();
  }
  private drawRace(t: number, dt: number) {
    const { px } = this, v = this.view, me = this.lane(this.me), calm = this.calm; if (!me) return;
    const foc = this.lane(this.focus) ?? me, tall = this.lanes.filter((l) => !l.hidden), unit = v.h / (tall.length + 1), ppu = (v.w * 0.44) / 100;
    for (const l of this.lanes) {
      const gap = l.dist - l.dd, was = l.dd, go = l.push > 0 && gap > 0 ? 1 : 0; if (go) l.push = Math.max(0, l.push - dt * 0.05);
      l.dd = Math.abs(gap) < 0.3 ? l.dist : l.dd + gap * (1 - Math.exp(-dt * (calm ? 30 : 3.4))); if (l.dd === l.dist) l.push = 0;
      if (l === me && !calm) this.speed += (((l.dd - was) / Math.max(dt, 0.001)) * 1.5 - this.speed) * Math.min(1, dt * 6); l.roll = Math.max(0, l.roll - dt / 0.9); l.wob = Math.max(0, l.wob - dt / 0.9);
    }
    const target = foc.dd; this.focusDist += (target - this.focusDist) * (calm ? 1 : 1 - Math.exp(-dt * (foc === me ? 5 : 4)));
    px.scroll += dt * (calm ? 0 : 14 + this.speed * 1.2); this.stretch = Math.max(0, this.stretch - dt);
    // sky
    const z = zoneIndex(this.focusDist); if (z !== this.zone) { px.zoneA = this.zone; px.zoneB = z; this.zone = z; this.zoneT = 0; this.arriveFx(z); this.onZone?.(z); if (foc === me) fx('zone'); }
    this.zoneT += dt; const zt = calm ? 1 : ease(this.zoneT / 1.1); px.mix = px.zoneA === px.zoneB ? 0 : zt; const dir = px.zoneB >= px.zoneA ? 1 : -1; px.bodyOff = [-dir * zt * 1.3, dir * (1 - zt) * 1.3]; px.bodyFx = calm ? 0 : Math.max(0, 1 - this.zoneT / 2.2); if (zt >= 1) { px.zoneA = px.zoneB; px.mix = 0; px.bodyOff = [0, 0]; }
    this.rush(dt, t); if (this.edgeOn) this.drawEdge(dt, me); if (!calm && !this.low) ambient(px.back, v, t, 'space', z);
    if (this.stretch > 0) for (let i = 0; i < 46; i++) { const y = v.y + ((i * 61) % 100) / 100 * v.h, x = v.x + v.w - (((t * (240 + (i % 5) * 90) + i * 83) % (v.w + 80))), len = 14 + (i % 4) * 16; px.back.rect(x, y, len * Math.min(1, this.stretch * 1.4), 1, i % 4 === 0 ? C.white : i % 3 ? C.violet : C.ice); }
    if (me.h) this.chase(dt, t, me);
    // lanes
    let y = v.y; const spots: Spot[] = [], mid = v.x + v.w * this.midF;
    for (const l of this.lanes) {
      if (l.hidden) { l.view.shown = false; spots.push({ id: l.id, x: 0, y: 0, h: 0, side: 0, gap: 0, dist: l.dd, hidden: true }); continue; }
      const h = l === me ? unit * 2 : unit; l.h = h; l.y += (y - l.y) * (l.y === 0 || calm ? 1 : Math.min(1, dt * 6)); if (y > v.y + 1) for (let x = v.x; x < v.x + v.w; x += 6) px.back.rect(x, y, 3, 1, C.dusk); y += h;
      const rel = (l.dd - this.focusDist) * ppu, size = l === me ? Math.min(h * (tall.length > 1 ? 1.4 : 1.16), v.w * 0.46) : Math.min(h * 1.65, v.w * 0.27), lead = l === me ? Math.min(v.w * 0.09, this.speed * 0.12) : 0, pad = size * 0.55; let x = mid + rel + lead, side: Spot['side'] = 0; if (x > v.x + v.w + pad * 0.4) side = 1; else if (x < v.x - pad * 0.1) side = -1;
      const cy = Math.round(l.y + h * 0.54 + (calm ? 0 : Math.sin(t * 1.6 + l.y) * 1.3)), sw = calm ? 0 : sway(l.eq.ship, t); l.view.shown = side === 0;
      l.view.pose = { x, y: cy + (l.wob > 0 && !calm ? Math.sin(l.wob * 22) * l.wob * 3 : 0), size, roll: 0.8 + sw + (l.roll > 0 ? ease(1 - l.roll) * Math.PI * 2 : 0) + (l.wob > 0 && !calm ? Math.sin(l.wob * 16) * 0.25 * l.wob : 0), yaw: 0.5, pitch: Math.min(0.12, this.speed * 0.0006) } satisfies Pose; if (l === me && this.edgeOn && !calm) this.dash(l.view.pose, v); const mv = l === me ? this.flourish(t) : null; if (mv) { const q = l.view.pose; q.x += (mv.x ?? 0) * size; q.y += (mv.y ?? 0) * size; q.roll! += mv.roll ?? 0; q.pitch! += mv.pitch ?? 0; q.yaw! += mv.yaw ?? 0; q.size *= mv.size ?? 1; }
      if (l.view.shown) { l.view.update(t, px.H, px.still); const tr = trailById(l.eq.trail), len = size * (0.5 + (l === me ? Math.min(1.1, this.speed * 0.012) : 0.1)); if (l.kind !== 'best') for (const [i, j] of l.view.jets.entries()) tr.draw(px.back, j.x, j.y, len, calm ? 1 : t, Math.max(2, Math.round(size / 19)), tr.c, i + 1); if (this.beamT >= 0) { l.beam = Math.min(1, this.beamT / 0.9); drawBeam(px.front, l.eq.beam, x + size * 0.47, cy, l.beam * Math.min(1, l.dd / 1000) * (v.x + v.w - x), Math.max(1, Math.round((size / 16) * (l.dd >= 1000 ? 1.8 : 0.5 + l.dd / 1200))), t, tr.c); } }
      spots.push({ id: l.id, x: x * px.k, y: l.y * px.k, h: h * px.k, side, gap: Math.round(l.dd - me.dd), dist: l.dd, hidden: false });
    }
    if (this.beamT >= 0) this.beamT += dt; this.mend(me, t);
    const signs: { v: number; x: number; y: number }[] = []; for (let s = Math.ceil((this.focusDist - 60) / 50) * 50; s <= this.focusDist + 130; s += 50) { if (s <= 0 || s > 1000) continue; const x = Math.round(mid + (s - this.focusDist) * ppu); if (x < v.x || x > v.x + v.w) continue; for (let yy = v.y + 9; yy < v.y + v.h; yy += 4) px.back.rect(x, yy, 1, 2, s % 100 ? C.dusk : C.steel); if (s % 100 === 0) this.gate(x, v, t); signs.push({ v: s, x: x * px.k, y: v.y * px.k }); }
    for (const m of this.marks) { const x = Math.round(mid + (m.v - this.focusDist) * ppu); if (x > v.x && x < v.x + v.w) { px.back.rect(x, me.y + 2, 1, me.h - 4, m.c); px.back.poly([[x + 1, me.y + 3], [x + 9, me.y + 6], [x + 1, me.y + 9]], m.c); } }
    engine(calm ? 0.2 : me.dd / 1000 + Math.min(1, this.speed / 160)); this.onSpots?.(spots, signs);
  }
  /** Glowing gate at every zone line. */
  private gate(x: number, v: Rect, t: number) { const n = Math.floor(v.h / 6), k = this.calm ? 0 : Math.floor(t * 6); for (let i = 0; i < n; i++) { const b = Math.round(Math.sin((i / n) * Math.PI) * 5); this.px.back.rect(x + b, v.y + i * 6 + 1, 2, 4, (i + k) % 5 ? C.violet : C.cyan); } }
  /** Back up, charge, and get smaller on the far side of the hole. */
  private dash(p: Pose, v: Rect) { const e = this.edge, back = ease(e / 1.8) * v.w * 0.14, go = ease((e - 2.15) / 0.5), far = ease((e - 2.7) / 1.5), x = p.x - back; p.x = x + (v.x + v.w * 0.86 - x) * go; p.y += (v.y + v.h * 0.55 - p.y) * go + (e < 2.15 ? Math.sin(e * 60) * e * 0.5 : 0); p.size *= 1 - far * 0.92; }
  private drawEdge(dt: number, me: Lane) {
    const { px } = this, v = this.view, was = this.edge; this.edge += dt * (this.calm ? 3 : 1); const e = this.edge, x = me.view.pose.x, y = me.view.pose.y, cols = trailById(me.eq.trail).c;
    if (was === 0) fx('gather'); px.dim = e < 2.2 ? ease(e / 1.6) * 0.75 : Math.max(0, 0.75 - (e - 2.2) * 2);
    if (e < 2.2 && !this.calm) { for (let i = 0; i < 60; i++) { const f = (e * 0.8 + i * 0.137) % 1, a = i * 2.4, r = (1 - f) * v.w * 0.42; px.front.rect(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, f > 0.7 ? 2 : 1, f > 0.7 ? 2 : 1, i % 3 ? cols[0] : C.white); } me.view.u.uGlow.value = ease((e - 0.8) / 1.4) * 0.8; }
    // No laser. The ship takes a run-up and goes through the wall itself.
    const hx = v.x + v.w * 0.86, hy = v.y + v.h * 0.55; if (e < 2.2) px.rift = this.calm ? 0 : ease((e - 0.6) / 1.4) * 0.12;
    if (was < 2.6 && e >= 2.6) { fx('edge'); this.spark(hx, hy, 200, [C.white, C.cyan, ...cols], 220, 0, 1.5, 2); }
    if (e >= 2.6) { px.rift = this.calm ? 1 : Math.min(1, 0.3 + (e - 2.6) / 1.6); const f = (e - 2.6) / 0.5; if (f < 1 && !this.calm) for (let i = 0; i < 14; i++) { const a = i * 0.449 + (i % 3) * 0.12, r = v.w * (0.1 + 0.5 * ease(f)) * (0.6 + (i % 4) * 0.16); px.front.line(hx + Math.cos(a) * r * 0.25, hy + Math.sin(a) * r * 0.25, hx + Math.cos(a) * r, hy + Math.sin(a) * r, i % 2 ? C.white : C.cyan); } if (!this.calm && e < 5) this.spark(hx, hy, 2, [C.white, C.cyan, C.pink], 70, 0, 1); }
    if (was < 5.2 && e >= 5.2) this.onEnd?.();
  }
  // ---- turntable for the hangar and prizes ----
  /** dark: only the shape of it, in grays. */
  show(eq: Equip, dark = false) { const was = this.showEq, same = this.showShip && was && was.ship === eq.ship && this.dark === dark; this.setMode('show'); document.documentElement.classList.toggle('shadow', dark); this.dark = dark; this.showEq = { ...eq }; if (same) return; if (this.showShip) this.px.remove(this.showShip); this.showShip = this.px.add(new ShipView(eq.ship, dark ? SHADOW : eq.skin)); }
  private dark = false;
  private drawShow(t: number, dt: number) {
    const { px } = this, v = this.view, s = this.showShip, e = this.showEq; if (!s || !e) return; px.zoneA = px.zoneB = 7; px.mix = 0; px.scroll += this.calm ? 0 : dt * 16; this.spinA += this.calm ? 0 : dt * 0.6;
    const size = Math.min(v.w * 0.72, v.h * 0.9), x = v.x + v.w * 0.52, y = v.y + v.h * 0.5, tr = trailById(e.trail), f = t - this.showFire; s.pose = { x, y, size, roll: 0.75 + Math.sin(this.spinA) * 0.5, yaw: 0.5 + Math.sin(this.spinA * 0.7) * 0.45 }; const mv = this.flourish(t); if (mv) { const q = s.pose; q.x += (mv.x ?? 0) * size; q.y += (mv.y ?? 0) * size; q.roll! += mv.roll ?? 0; q.pitch! += mv.pitch ?? 0; q.yaw! += mv.yaw ?? 0; q.size *= mv.size ?? 1; } s.update(t, px.H, px.still);
    for (const [i, j] of s.jets.entries()) tr.draw(px.back, j.x, j.y, size * 0.55, this.calm ? 1 : t, Math.max(2, Math.round(size / 19)), tr.c, i + 1);
    if (f < 1.6) drawBeam(px.front, e.beam, x + size * 0.47, y, ease(f / 0.4) * v.w, Math.max(2, Math.round(size / 16)), t, tr.c);
  }
}
