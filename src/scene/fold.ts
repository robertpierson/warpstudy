import * as THREE from 'three';
import { RGB } from '../render/palette.ts';
// The page is cut along every crease first, then the pieces turn. That keeps the edges clean.
type P = { u: number; v: number; x: number; y: number };
type Piece = { pts: P[]; a: number; b: number; k: number };
const W = 1.05, H = 1.35, TAN1 = 1, TAN2 = Math.tan((24.3 * Math.PI) / 180), KEEL = 0.2;
/** Splits a convex shape by n·p = c. Returns [n·p <= c, n·p > c]. */
function cut(pts: P[], nx: number, ny: number, c: number): [P[], P[]] {
  const lo: P[] = [], hi: P[] = [];
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length], dp = nx * p.x + ny * p.y - c, dq = nx * q.x + ny * q.y - c;
    if (dp <= 1e-9) lo.push(p); if (dp >= -1e-9) hi.push(p);
    if ((dp < -1e-9 && dq > 1e-9) || (dp > 1e-9 && dq < -1e-9)) { const f = dp / (dp - dq), m: P = { u: p.u + (q.u - p.u) * f, v: p.v + (q.v - p.v) * f, x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f }; lo.push(m); hi.push(m); }
  });
  return [lo, hi];
}
const area = (p: P[]) => Math.abs(p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q.x * r.y - r.x * q.y; }, 0));
const mirrorAcross = (p: P, side: number, tan: number): P => { const dx = side * tan, dy = -1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, rx = p.x, ry = p.y - H, d = rx * ux + ry * uy; return { ...p, x: 2 * d * ux - rx, y: 2 * d * uy - ry + H }; };
function pieces(): Piece[] {
  let list: Piece[] = [{ pts: [[-W, -H], [W, -H], [W, H], [-W, H]].map(([x, y]) => ({ u: x, v: y, x, y })), a: 0, b: 0, k: 0 }];
  for (const [step, tan] of [['a', TAN1], ['b', TAN2]] as const) for (const side of [1, -1]) {
    const l = Math.hypot(1, tan), nx = side / l, ny = tan / l, c = (tan * H) / l, out: Piece[] = [];
    for (const p of list) { if (p[step]) { out.push(p); continue; } const [lo, hi] = cut(p.pts, nx, ny, c); if (area(lo) > 1e-6) out.push({ ...p, pts: lo }); if (area(hi) > 1e-6) out.push({ ...p, pts: hi.map((q) => mirrorAcross(q, side, tan)), [step]: side }); }
    list = out;
  }
  for (const [x, side] of [[0, 0], [KEEL, 1], [-KEEL, -1]]) { const out: Piece[] = []; for (const p of list) { const [lo, hi] = cut(p.pts, 1, 0, x); if (area(lo) > 1e-6) out.push({ ...p, pts: lo }); if (area(hi) > 1e-6) out.push({ ...p, pts: hi }); } list = out; void side; }
  return list;
}
const PIECES = pieces(), v = new THREE.Vector3(), axis = new THREE.Vector3(), top = new THREE.Vector3(0, H, 0);
const turn = (p: THREE.Vector3, side: number, tan: number, ang: number) => { axis.set(side * tan, -1, 0).normalize(); p.sub(top).applyAxisAngle(axis, ang * side).add(top); };
export class Page {
  mesh: THREE.Mesh; group = new THREE.Group(); mat: THREE.ShaderMaterial; private geo = new THREE.BufferGeometry(); private tex: THREE.CanvasTexture; private canvas = document.createElement('canvas');
  constructor() {
    const n = PIECES.reduce((a, p) => a + (p.pts.length - 2) * 3, 0); this.canvas.width = 126; this.canvas.height = 162;
    this.geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); this.geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); this.geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.generateMipmaps = false; this.tex.colorSpace = THREE.NoColorSpace;
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, blending: THREE.NoBlending, uniforms: { tPage: { value: this.tex } },
      vertexShader: `out vec3 vN; out vec2 vU; void main(){ vU=uv; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }`,
      fragmentShader: `precision highp float; in vec3 vN; in vec2 vU; uniform sampler2D tPage; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
        void main(){ vec3 n=normalize(vN); bool f=gl_FrontFacing; if(!f) n=-n; float d=dot(n,normalize(vec3(0.55,0.65,0.75))); vec3 c=f?texture(tPage,vU).rgb:vec3(0.84,0.77,1.0); if(d<0.04) c*=f?vec3(0.62,0.6,0.82):vec3(0.62,0.48,1.0); else if(d<0.22) c*=f?vec3(0.86,0.84,0.95):vec3(0.75,0.63,1.0);
        o0=vec4(c,1.0); float z=gl_FragCoord.z*255.0; o1=vec4(n.xy*0.5+0.5,floor(z)/255.0,fract(z)); }` });
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; this.group.add(this.mesh); this.group.matrixAutoUpdate = false; this.write([]); this.fold(0, 0, 0);
  }
  /** Puts the player's real words on the page. */
  write(lines: string[]) {
    const c = this.canvas, x = c.getContext('2d', { willReadFrequently: true })!; const col = (i: number) => `rgb(${RGB[i].join(',')})`;
    x.fillStyle = col(24); x.fillRect(0, 0, 126, 162); x.fillStyle = col(15); for (let y = 30; y < 160; y += 17) x.fillRect(0, y, 126, 1); x.fillStyle = col(21); x.fillRect(15, 0, 1, 162);
    const out: string[] = []; for (const line of lines) { let row = ''; for (const w of line.split(/\s+/)) { if ((row + ' ' + w).trim().length > 15 && row) { out.push(row); row = ''; } row = (row + ' ' + w).trim().slice(0, 16); } if (row) out.push(row); if (out.length > 7) break; }
    x.fillStyle = '#000'; x.font = 'bold 13px "Segoe UI", Verdana, Arial, sans-serif'; x.textBaseline = 'alphabetic'; const mask = document.createElement('canvas'); mask.width = 126; mask.height = 162; const m = mask.getContext('2d', { willReadFrequently: true })!; m.font = x.font; m.fillStyle = '#fff'; out.slice(0, 8).forEach((s, i) => m.fillText(s, 20, 27 + i * 17, 103));
    const a = m.getImageData(0, 0, 126, 162).data, b = x.getImageData(0, 0, 126, 162); for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 105) b.data.set(RGB[30], i); x.putImageData(b, 0, 0); this.tex.needsUpdate = true;
  }
  /** a, b, k go 0 to 1: corners in, sides in, keel. slim squeezes the wings as the ship opens inside. */
  fold(a: number, b: number, k: number, slim = 1) {
    const pos = this.geo.getAttribute('position') as THREE.BufferAttribute, nor = this.geo.getAttribute('normal') as THREE.BufferAttribute, uv = this.geo.getAttribute('uv') as THREE.BufferAttribute; let i = 0;
    const ka = k * 1.42, wing = k * 0.16;
    for (const p of PIECES) {
      const pts = p.pts.map((q) => {
        v.set(q.u, q.v, 0); if (p.a) { turn(v, p.a, TAN1, Math.PI * a); v.z -= 0.012 * a; } if (p.b) { turn(v, p.b, TAN2, Math.PI * b); v.z -= 0.03 * b; }
        if (k > 0) { const s = Math.sign(p.pts.reduce((m, w) => m + w.x, 0)) || 1, d = Math.max(0, v.x * s), z = v.z, inn = Math.min(d, KEEL), outw = Math.max(0, d - KEEL); v.x = s * (Math.cos(ka) * inn + Math.cos(wing) * outw + 0.012 * k) - s * Math.sin(ka) * z * 0; v.z = z + Math.sin(ka) * (inn - KEEL) + Math.sin(wing) * outw; }
        return new THREE.Vector3(v.y, v.z, v.x * slim); // nose is +x, up is +y, like the ships
      });
      const n = new THREE.Vector3(), e = new THREE.Vector3();
      for (let j = 1; j + 1 < pts.length; j++) {
        n.copy(pts[j]).sub(pts[0]); e.copy(pts[j + 1]).sub(pts[0]); n.cross(e).normalize();
        for (const m of [0, j, j + 1]) { pos.setXYZ(i, pts[m].x, pts[m].y, pts[m].z); nor.setXYZ(i, n.x, n.y, n.z); uv.setXY(i, (p.pts[m].u + W) / (2 * W), (p.pts[m].v + H) / (2 * H)); i++; }
      }
    }
    pos.needsUpdate = nor.needsUpdate = uv.needsUpdate = true;
  }
  place(x: number, yUp: number, s: number, roll: number, yaw: number, pitch: number) {
    const m = new THREE.Matrix4().makeRotationZ(pitch).multiply(new THREE.Matrix4().makeRotationY(-yaw)).multiply(new THREE.Matrix4().makeRotationX(roll));
    this.group.matrix.makeTranslation(Math.round(x), yUp, 0).multiply(m).scale(new THREE.Vector3(s, s, s)); this.group.matrixWorldNeedsUpdate = true;
  }
}
