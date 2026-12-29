import * as THREE from 'three';
import { RGB } from './palette.ts';
import { Layer } from './layer.ts';
import { QUAD_VERT, SCENE_FRAG, SHIP_FRAG, SHIP_VERT } from './shaders.ts';
import { shipById, type Ship } from './ships.ts';
import type { Tri } from './shape.ts';
import { skinById, type Skin } from './skins.ts';
import { ZONE_ART, type ZoneArt } from './zones.ts';

const rgb = (i: number) => new THREE.Vector3(...RGB[i].map((v) => v / 255) as [number, number, number]);
const geos = new Map<string, THREE.BufferGeometry>();
export function geometry(tris: Tri[]): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], slot: number[] = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (const t of tris) {
    a.set(...t.p[0]); b.set(...t.p[1]).sub(a); c.set(...t.p[2]).sub(a); b.cross(c).normalize();
    for (const v of t.p) { pos.push(...v); nor.push(b.x, b.y, b.z); slot.push(t.s); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('slot', new THREE.Float32BufferAttribute(slot, 1));
  return g;
}
const geo = (id: string, make: () => Tri[]) => { let g = geos.get(id); if (!g) geos.set(id, (g = geometry(make()))); return g; };
const skinOf = (s: string | Skin) => (typeof s === 'string' ? skinById(s) : s);
const STEP = (3 * Math.PI) / 180, snap = (a: number) => Math.round(a / STEP) * STEP;

export type Pose = { x: number; y: number; size: number; roll?: number; yaw?: number; pitch?: number; z?: number };
export class ShipView {
  group = new THREE.Group(); mat: THREE.ShaderMaterial; ship: Ship; hoop?: THREE.Mesh; jets: { x: number; y: number }[] = [];
  private last = -1; pose: Pose = { x: 0, y: 0, size: 40 }; shown = true;
  constructor(ship: string | Ship, public skinId: string | Skin, ghost = false, free = false) {
    this.ship = typeof ship === 'string' ? shipById(ship) : ship; const k = skinOf(skinId);
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SHIP_VERT, fragmentShader: SHIP_FRAG, side: THREE.DoubleSide, blending: THREE.NoBlending, uniforms: {
      uCol: { value: k.cols.map(rgb) }, uPatA: { value: rgb(k.a ?? 17) }, uPatB: { value: rgb(k.b ?? 17) }, uPat: { value: k.pat ?? 0 }, uPatK: { value: k.k ?? 1 },
      uTime: { value: 0 }, uSweep: { value: -9 }, uGhost: { value: ghost ? 1 : 0 }, uGlow: { value: 0 }, uBlink: { value: 0 }, uFlap: { value: 0 }, uWide: { value: 1 }, uPulse: { value: 0 } } });
    this.group.add(new THREE.Mesh(geo(this.ship.id, this.ship.tris), this.mat));
    if (this.ship.hoop) { this.hoop = new THREE.Mesh(geo(this.ship.id + '-hoop', this.ship.hoop), this.mat); this.group.add(this.hoop); }
    this.group.matrixAutoUpdate = false; this.free = free;
  }
  private free: boolean;
  get u() { return this.mat.uniforms; }
  /** Turns move in 3 degree steps, 12 times a second, so pixels don't shimmer. */
  update(t: number, H: number, still = false) {
    const p = this.pose, f = Math.floor(t * 12), T = still ? 0 : f / 12;
    this.group.visible = this.shown;
    if (!this.shown) return;
    if (f !== this.last || this.free) {
      this.last = f; this.u.uTime.value = T;
      const id = this.ship.idle;
      this.u.uFlap.value = id === 'flap' ? Math.round(Math.sin(T * 2.6) * 5) / 5 : 0;
      this.u.uPulse.value = id === 'pulse' ? Math.round(Math.sin(T * 3) * 4) / 4 * 0.07 : 0;
      this.u.uBlink.value = !still && T % 4.2 > 4.05 ? 1 : 0;
      if (this.hoop) this.hoop.rotation.x = snap(T * 1.6);
    }
    const s = p.size / 2, q = this.free ? (a: number) => a : snap;
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, -q(p.yaw ?? 0.5), 0));
    const e = new THREE.Matrix4().makeRotationZ(q(p.pitch ?? 0)).multiply(m).multiply(new THREE.Matrix4().makeRotationX(q(p.roll ?? 0.8)));
    this.group.matrix.makeTranslation(Math.round(p.x), H - Math.round(p.y), p.z ?? 0).multiply(e).scale(new THREE.Vector3(s, s, s));
    this.group.matrixWorldNeedsUpdate = true;
    const v = new THREE.Vector3(), flap = this.u.uFlap.value;
    this.jets = this.ship.jets.map((j) => { v.set(j[0], j[1] + flap * j[2] * j[2] * 0.35, j[2] * this.u.uWide.value).applyMatrix4(this.group.matrix); return { x: Math.round(v.x), y: Math.round(H - v.y) }; });
  }
  dispose() { this.mat.dispose(); }
}

export class Pixel {
  W = 320; H = 200; k = 3; ok = true; back!: Layer; front!: Layer; views: ShipView[] = []; extra = new THREE.Group();
  zoneA = 0; zoneB = 0; mix = 0; scroll = 0; still = false; dim = 0; rift = 0; bodyOff = [0, 0]; bodyFx = 0; bodyArea: { x: number; y: number; r: number } = { x: 0.85, y: 0.2, r: 0.4 };
  private gl?: THREE.WebGLRenderer; private scene = new THREE.Scene(); private cam = new THREE.OrthographicCamera(0, 1, 1, 0, -1000, 1000);
  private rt?: THREE.WebGLRenderTarget; private quad?: THREE.Mesh; private flat = new THREE.Scene(); private comp!: THREE.ShaderMaterial; private texB?: THREE.DataTexture; private texF?: THREE.DataTexture; private ctx?: CanvasRenderingContext2D;
  constructor(public canvas: HTMLCanvasElement, forceFlat = false) {
    try {
      if (forceFlat) throw new Error('flat');
      this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
      this.gl.outputColorSpace = THREE.LinearSRGBColorSpace; this.gl.autoClear = false; this.gl.setPixelRatio(1);
      this.comp = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: QUAD_VERT, fragmentShader: SCENE_FRAG, depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: {
        tCol: { value: null }, tNrm: { value: null }, tBack: { value: null }, tFront: { value: null }, uPal: { value: RGB.map((_, i) => rgb(i)) }, uRes: { value: new THREE.Vector2() },
        uTime: { value: 0 }, uEdge: { value: 1 }, uMix: { value: 0 }, uScroll: { value: 0 }, uStill: { value: 0 }, uDim: { value: 0 }, uMode: { value: 0 }, uRift: { value: 0 },
        uSky: { value: new Int32Array(8) }, uBodyR: { value: new Int32Array(8) }, uBodyQ: { value: new Int32Array(8) }, uBody: { value: [0, 1].map(() => new THREE.Vector4()) }, uKind: { value: new Int32Array(4) } } });
      this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.comp); this.quad.frustumCulled = false; this.flat.add(this.quad);
      this.scene.add(this.extra);
    } catch { this.gl = undefined; this.ok = false; this.ctx = canvas.getContext('2d') ?? undefined; }
    this.resize();
  }
  resize(w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1) {
    const dw = Math.round(w * dpr), dh = Math.round(h * dpr), portrait = h > w * 1.05, k = Math.max(1, Math.round(Math.min(dw, dh) / (portrait ? 195 : 256)));
    const W = Math.ceil(dw / k), H = Math.ceil(dh / k);
    this.k = k / dpr;
    this.canvas.style.width = `${(W * k) / dpr}px`; this.canvas.style.height = `${(H * k) / dpr}px`;
    if (W === this.W && H === this.H && this.back) return;
    this.W = W; this.H = H; this.back = new Layer(W, H); this.front = new Layer(W, H);
    if (!this.gl) { this.canvas.width = W; this.canvas.height = H; return; }
    this.gl.setSize(W, H, false); this.rt?.dispose(); this.rt = this.target(W, H);
    for (const t of [this.texB, this.texF]) t?.dispose();
    this.texB = this.tex(this.back); this.texF = this.tex(this.front);
  }
  private target(W: number, H: number) { return new THREE.WebGLRenderTarget(W, H, { count: 2, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }); }
  private tex(l: Layer) { const t = new THREE.DataTexture(l.d as Uint8Array<ArrayBuffer>, l.w, l.h, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
  add(v: ShipView) { this.views.push(v); this.scene.add(v.group); return v; }
  remove(v: ShipView) { this.views = this.views.filter((x) => x !== v); this.scene.remove(v.group); v.dispose(); }
  clearShips() { for (const v of [...this.views]) this.remove(v); }
  private zone(i: number, z: ZoneArt, off: number) {
    const u = this.comp.uniforms, m = Math.min(this.W, this.H), a = this.bodyArea;
    u.uSky.value.set(z.sky, i * 4); u.uBodyR.value.set(z.ramp.slice(0, 4), i * 4); u.uBodyQ.value.set([z.ramp[4], z.ramp[5], z.ramp[6] ?? 17, z.ramp[7] ?? 17], i * 4);
    u.uBody.value[i].set(Math.round(this.W * (a.x + (z.x ?? 0)) + off * this.W), Math.round(this.H * (a.y + (z.y ?? 0))), m * a.r * z.r, z.kind === 7 ? 1 - this.bodyFx : this.bodyFx);
    u.uKind.value.set([Math.abs(off) > 2 ? 0 : z.kind, z.back ?? 0], i * 2);
  }
  render(t: number) {
    for (const v of this.views) v.update(t, this.H, this.still);
    if (!this.gl) return this.flat2d(t);
    const u = this.comp.uniforms, big = Math.max(20, ...this.views.map((v) => v.pose.size));
    u.uTime.value = this.still ? 4 : Math.floor(t * 12) / 12; u.uStill.value = this.still ? 1 : 0; u.uMix.value = this.mix; u.uScroll.value = Math.floor(this.scroll); u.uDim.value = this.dim; u.uRift.value = this.rift;
    u.uEdge.value = Math.max(0.25, big * 0.06 * (255 / 2000)); u.uRes.value.set(this.W, this.H);
    this.zone(0, ZONE_ART[this.zoneA], this.bodyOff[0]); this.zone(1, ZONE_ART[this.zoneB], this.zoneA === this.zoneB ? 9 : this.bodyOff[1]);
    this.texB!.needsUpdate = true; this.texF!.needsUpdate = true;
    this.draw(this.scene, this.rt!, this.W, this.H, this.texB!, this.texF!, 0, null);
  }
  private draw(scene: THREE.Scene, rt: THREE.WebGLRenderTarget, W: number, H: number, b: THREE.Texture, f: THREE.Texture, mode: number, out: THREE.WebGLRenderTarget | null) {
    const g = this.gl!, u = this.comp.uniforms; this.cam.right = W; this.cam.top = H; this.cam.updateProjectionMatrix();
    g.setRenderTarget(rt); g.setClearColor(0, 0); g.clear(); g.render(scene, this.cam);
    u.tCol.value = rt.textures[0]; u.tNrm.value = rt.textures[1]; u.tBack.value = b; u.tFront.value = f; u.uMode.value = mode; u.uRes.value.set(W, H);
    g.setRenderTarget(out); g.render(this.flat, this.cam); g.setRenderTarget(null);
  }
  /** A small picture of a ship with a clear background, for buttons, the map bar and the shop. */
  snapshot(...a: Parameters<Pixel['snap']>): string { return this.snap(...a).toDataURL(); }
  snap(shipId: string | Ship, skinId: string | Skin, w: number, h: number, pose: Partial<Pose> = {}, paint?: (l: Layer, v: ShipView) => void, ghost = false): HTMLCanvasElement {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!, img = x.createImageData(w, h);
    const back = new Layer(w, h), v = new ShipView(shipId, skinId, ghost, true); v.pose = { x: w / 2, y: h / 2, size: w * 0.8, ...pose }; v.update(1, h, true); paint?.(back, v);
    if (this.gl) {
      const s = new THREE.Scene(); s.add(v.group); const rt = this.target(w, h), out = new THREE.WebGLRenderTarget(w, h), tb = this.tex(back), tf = this.tex(new Layer(w, h));
      this.comp.uniforms.uEdge.value = Math.max(0.2, v.pose.size * 0.06 * (255 / 2000)); this.draw(s, rt, w, h, tb, tf, 1, out);
      const buf = new Uint8Array(w * h * 4); this.gl.readRenderTargetPixels(out, 0, 0, w, h, buf);
      for (let y = 0; y < h; y++) img.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
      rt.dispose(); out.dispose(); tb.dispose(); tf.dispose();
    } else { const col = skinOf(skinId).cols; back.poly([[w * 0.9, h / 2], [w * 0.2, h * 0.2], [w * 0.35, h / 2], [w * 0.2, h * 0.8]], col[0]); paintTo(back, img); }
    v.dispose(); x.putImageData(img, 0, 0); return c;
  }
  /** Without WebGL: a plain gradient sky, stars, and little arrow ships. */
  private flat2d(t: number) {
    if (!this.ctx) return; const { W, H } = this, l = new Layer(W, H), sky = ZONE_ART[this.mix > 0.5 ? this.zoneB : this.zoneA].sky;
    for (let y = 0; y < H; y++) l.rect(0, y, W, 1, sky[Math.floor((y / H) * 2.99)]);
    for (let i = 0; i < 70; i++) l.px((((i * 97.3 - (this.still ? 0 : t * 4)) % W) + W) % W, (i * 53.7) % H, 17);
    for (let i = 0; i < l.d.length; i++) if (this.back.d[i] < 32) l.d[i] = this.back.d[i];
    for (const v of this.views) if (v.shown) { const { x, y, size: s } = v.pose, c = skinOf(v.skinId).cols; l.poly([[x + s * 0.5, y], [x - s * 0.4, y - s * 0.3], [x - s * 0.2, y], [x - s * 0.4, y + s * 0.3]], c[0]); l.poly([[x + s * 0.4, y], [x - s * 0.2, y - s * 0.06], [x - s * 0.2, y + s * 0.06]], c[2]); }
    for (let i = 0; i < l.d.length; i++) if (this.front.d[i] < 32) l.d[i] = this.front.d[i];
    const img = this.ctx.createImageData(W, H); paintTo(l, img); this.ctx.putImageData(img, 0, 0);
  }
}
export function paintTo(l: Layer, img: ImageData) { for (let i = 0; i < l.d.length; i++) { const c = l.d[i]; if (c < 32) { img.data.set(RGB[c], i * 4); img.data[i * 4 + 3] = 255; } } }

/** A flat drawing as a small picture, for icons. */
export function layerUrl(l: Layer): string { const c = document.createElement('canvas'); c.width = l.w; c.height = l.h; const x = c.getContext('2d')!, img = x.createImageData(l.w, l.h); paintTo(l, img); x.putImageData(img, 0, 0); return c.toDataURL(); }
