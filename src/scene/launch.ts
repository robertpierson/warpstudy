import type { Pixel } from '../render/pixel.ts';
import { ShipView } from '../render/pixel.ts';
import { trailById } from '../render/trails.ts';
import type { Equip } from '../save.ts';
import { Page } from './fold.ts';
import type { Fx } from '../audio.ts';
const cl = (v: number) => Math.min(1, Math.max(0, v)), ease = (v: number) => { v = cl(v); return v * v * (3 - 2 * v); }, seg = (t: number, a: number, b: number) => cl((t - a) / (b - a)), mix = (a: number, b: number, f: number) => a + (b - a) * f;
export type Climb = (f: number) => { x?: number; y?: number; roll?: number; pitch?: number };
const PI = Math.PI;
/** How the paper plane climbs. f goes 0 to 1; every path starts and ends at rest. */
export const CLIMBS: Record<string, { name: string; rarity: 'common' | 'rare' | 'epic' | 'cosmic'; f: Climb }> = {
  straight: { name: 'Straight up', rarity: 'common', f: () => ({}) },
};
export const LAUNCH_LEN = 6.2;
/** The page folds into a plane, and the plane opens into the player's ship. One function of time, so it can be drawn at any moment. */
export class Launch {
  page = new Page(); ship: ShipView; private last = -1;
  constructor(private px: Pixel, public eq: Equip, lines: string[], private from: { x: number; y: number }, private at: { x: number; y: number; size: number }, private sound: (f: Fx) => void) {
    this.page.write(lines); this.ship = px.add(new ShipView(eq.ship, eq.skin, false, true)); px.extra.add(this.page.group);
  }
  /** t in seconds. Returns how far we have climbed, in screen heights. */
  draw(t: number, clock: number): number {
    const { px, at, from } = this, cue = (s: number, f: Fx) => { if (this.last < s && t >= s) this.sound(f); };
    cue(0.1, 'whoosh'); cue(1.2, 'fold'); cue(1.85, 'fold'); cue(2.45, 'fold'); cue(3.0, 'whoosh'); cue(4.0, 'paint'); cue(5.15, 'ignite'); this.last = t;
    const lift = ease(seg(t, 0.15, 0.9)), a = ease(seg(t, 1.15, 1.8)), b = ease(seg(t, 1.8, 2.4)), k = ease(seg(t, 2.4, 2.95)), fly = ease(seg(t, 2.9, 4.3)), o = seg(t, 3.55, 5.2), lev = ease(seg(t, 4.5, 5.8)), climb = CLIMBS[this.eq.launch]?.f ?? CLIMBS.straight.f, c = climb(seg(t, 2.95, 5.1));
    const hover = Math.sin(clock * 2.2) * 1.5 * lift * (1 - lev), hop = Math.sin(seg(t, 2.7, 3.3) * PI) * 8;
    const x = mix(from.x, at.x, lift) + (c.x ?? 0) * at.size, y = mix(from.y, at.y, lift) + hover + hop - Math.sin(fly * PI) * px.H * 0.07 + (c.y ?? 0) * at.size;
    const pitch = mix(mix(1.15, 1.67, lift), 0, lev) + (c.pitch ?? 0) + Math.sin(clock * 1.7) * 0.03 * (1 - lev), roll = mix(mix(0.55, 1.42, lift) + k * -0.25, 0.8, lev) + (c.roll ?? 0), yaw = mix(0.12 + k * 0.3, 0.5, lev);
    const slim = mix(1, 0.07, ease(seg(o, 0.08, 0.42))), s = (at.size / 2) * mix(0.72, 1, lift), showPage = o < 0.42, wide = seg(o, 0.02, 0.66);
    this.page.group.visible = showPage; if (showPage) { this.page.fold(a, b, k, slim); this.page.place(x, px.H - y, s * mix(1, 0.82, k), roll, yaw, pitch); }
    this.ship.shown = o > 0.02; this.ship.pose = { x, y, size: at.size, roll, yaw, pitch, z: showPage ? -4 : 0 };
    this.ship.u.uWide.value = wide >= 1 ? 1 : wide; this.ship.u.uSweep.value = mix(1.5, -1.75, seg(o, 0.45, 1)); this.ship.u.uGlow.value = 0.8 * (1 - seg(t, 5.15, 5.5)) * (t > 5.15 ? 1 : 0);
    if (t > 5.15) { this.ship.update(clock, px.H); const tr = trailById(this.eq.trail), f = ease(seg(t, 5.15, 5.6)); for (const j of this.ship.jets) if (lev > 0.8) tr.draw(px.back, j.x, j.y, at.size * 0.7 * f, clock, 5, tr.c, 1); else for (let n = 0; n < 22 * f; n++) px.back.rect(j.x - n * Math.cos(pitch) - 1, j.y + n * Math.sin(pitch), n < 6 ? 4 : 2, n < 6 ? 4 : 2, n < 5 ? 17 : tr.c[n < 13 ? 0 : 1]); }
    if (t > 3 && t < 5) for (let i = 0; i < 14; i++) { const f = (i * 0.618 + clock * 1.9) % 1, X = ((i * 97) % 100) / 100 * px.W; px.back.rect(X, f * px.H, 1, 6 + (i % 4) * 5, i % 3 ? 5 : 7); }
    return ease(seg(t, 2.95, 5.0)) * 2.6;
  }
  end() { this.px.extra.remove(this.page.group); this.px.remove(this.ship); }
}
