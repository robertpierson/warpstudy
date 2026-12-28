// One clock for everything that moves. The video recorder can take it over and step it by hand.
type Fn = (t: number, dt: number) => void;
const subs = new Set<Fn>(); let t = 0, last = 0, film = false;
type Timer = { at: number; fn: () => void }; let timers: Timer[] = [];
export const now = () => t;
export const onFrame = (f: Fn) => { subs.add(f); return () => { subs.delete(f); }; };
export const after = (s: number, fn: () => void) => { const x = { at: t + s, fn }; timers.push(x); return () => { timers = timers.filter((y) => y !== x); }; };
export const wait = (s: number) => new Promise<void>((r) => after(s, r));
let frame = 1 / 60; export let fps = 60;
function advance(dt: number) {
  t += dt; const due = timers.filter((x) => x.at <= t); timers = timers.filter((x) => x.at > t);
  for (const x of due) x.fn(); for (const f of [...subs]) f(t, dt);
}
function loop(ms: number) { if (film) return; const dt = Math.min(0.1, (ms - last) / 1000 || 0.016); last = ms; frame += (Math.max(0.004, dt) - frame) * 0.03; fps = 1 / frame; advance(dt); requestAnimationFrame(loop); }
export function startLoop() { requestAnimationFrame((ms) => { last = ms; loop(ms); }); }
/** Hand control to a recorder: step(1/30) moves the game and every CSS animation by exactly that much. */
export function takeOver() {
  film = true;
  return (dt: number) => { advance(dt); for (const a of document.getAnimations()) { if (a.playState !== 'paused') a.pause(); const end = Number(a.effect?.getComputedTiming().endTime ?? 0), at = Number(a.currentTime ?? 0) + dt * 1000; if (at >= end) a.finish(); else a.currentTime = at; } };
}
