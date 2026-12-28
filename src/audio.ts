// All sound is made here from plain waves. The same functions play live and draw the video's soundtrack.
import { S } from './save.ts';
type Ctx = BaseAudioContext;
const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);
let noiseBuf: AudioBuffer | null = null;
function noise(c: Ctx) { if (noiseBuf && noiseBuf.sampleRate === c.sampleRate) return noiseBuf; const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); let s = 1234567; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 2147483647) * 2 - 1; } return (noiseBuf = b); }
type V = { f?: number; to?: number; type?: OscillatorType; at?: number; len?: number; gain?: number; attack?: number; cut?: number; cutTo?: number; q?: number };
function tone(c: Ctx, out: AudioNode, t: number, v: V) {
  const o = c.createOscillator(), g = c.createGain(), at = t + (v.at ?? 0), len = v.len ?? 0.2, a = v.attack ?? 0.005; o.type = v.type ?? 'triangle'; o.frequency.setValueAtTime(v.f ?? 440, at); if (v.to) o.frequency.exponentialRampToValueAtTime(Math.max(20, v.to), at + len);
  g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(v.gain ?? 0.2, at + a); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  let n: AudioNode = o; if (v.cut) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(v.cut, at); if (v.cutTo) f.frequency.exponentialRampToValueAtTime(v.cutTo, at + len); f.Q.value = v.q ?? 1; n.connect(f); n = f; }
  n.connect(g); g.connect(out); o.start(at); o.stop(at + len + 0.02);
}
function hiss(c: Ctx, out: AudioNode, t: number, v: V & { band?: number; bandTo?: number }) {
  const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), at = t + (v.at ?? 0), len = v.len ?? 0.2; s.buffer = noise(c); s.loop = true; f.type = 'bandpass'; f.frequency.setValueAtTime(v.band ?? 1000, at); if (v.bandTo) f.frequency.exponentialRampToValueAtTime(v.bandTo, at + len); f.Q.value = v.q ?? 1;
  g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(v.gain ?? 0.2, at + (v.attack ?? 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, at + len); s.connect(f); f.connect(g); g.connect(out); s.start(at, (at * 7.3) % 0.9); s.stop(at + len + 0.02);
}
const arp = (c: Ctx, o: AudioNode, t: number, notes: number[], gap: number, v: V = {}) => notes.forEach((n, i) => tone(c, o, t, { f: hz(n), at: i * gap, len: 0.28, gain: 0.16, ...v }));
export type Fx = keyof typeof FX;
export const FX = {
  tap: (c: Ctx, o: AudioNode, t: number) => { tone(c, o, t, { f: 520, to: 760, len: 0.07, gain: 0.1 }); },
  key: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 2600, len: 0.03, gain: 0.12 }); tone(c, o, t, { f: 190, len: 0.03, gain: 0.05, type: 'square' }); },
  right: (c: Ctx, o: AudioNode, t: number) => { arp(c, o, t, [72, 76, 79, 84], 0.06, { type: 'square', gain: 0.07, cut: 3000 }); },
  soft: (c: Ctx, o: AudioNode, t: number) => { tone(c, o, t, { f: 392, to: 440, len: 0.18, gain: 0.12 }); tone(c, o, t, { f: 523, at: 0.12, len: 0.25, gain: 0.1 }); },
  clue: (c: Ctx, o: AudioNode, t: number) => { arp(c, o, t, [79, 86, 83], 0.07, { type: 'sine', gain: 0.12 }); },
  surge: (c: Ctx, o: AudioNode, t: number, p = 1) => { hiss(c, o, t, { band: 220, bandTo: 1400 + 1800 * p, len: 0.55 + 0.6 * p, gain: 0.2 + 0.2 * p, attack: 0.12 }); tone(c, o, t, { f: 70, to: 150 + 160 * p, len: 0.5 + 0.5 * p, gain: 0.22, type: 'sawtooth', cut: 500, cutTo: 1800 }); },
  roll: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 700, bandTo: 2600, len: 0.5, gain: 0.18, attack: 0.2 }); arp(c, o, t, [76, 83, 88], 0.08, { gain: 0.1 }); },
  fold: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 3200, bandTo: 1500, len: 0.16, gain: 0.22, q: 0.7 }); },
  whoosh: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 300, bandTo: 2200, len: 0.9, gain: 0.22, attack: 0.35 }); },
  paint: (c: Ctx, o: AudioNode, t: number) => { arp(c, o, t, [60, 64, 67, 72, 76, 79, 84, 88], 0.07, { type: 'sine', gain: 0.1, len: 0.5 }); },
  ignite: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 120, bandTo: 900, len: 1.1, gain: 0.5, attack: 0.03 }); tone(c, o, t, { f: 45, to: 110, len: 1, gain: 0.35, type: 'sawtooth', cut: 260, cutTo: 1200 }); },
  zone: (c: Ctx, o: AudioNode, t: number) => { for (const [i, n] of [60, 67, 72, 76].entries()) tone(c, o, t, { f: hz(n), at: i * 0.05, len: 1.6, gain: 0.09, attack: 0.08, type: 'sawtooth', cut: 900, cutTo: 2400 }); },
  coin: (c: Ctx, o: AudioNode, t: number) => { tone(c, o, t, { f: 988, len: 0.06, gain: 0.08, type: 'square' }); tone(c, o, t, { f: 1319, at: 0.05, len: 0.2, gain: 0.08, type: 'square' }); },
  shake: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 500, len: 0.09, gain: 0.3 }); tone(c, o, t, { f: 110, to: 80, len: 0.09, gain: 0.2 }); },
  open: (c: Ctx, o: AudioNode, t: number, p = 0) => { hiss(c, o, t, { band: 900, bandTo: 5000, len: 0.5, gain: 0.3 }); arp(c, o, t, [60, 64, 67, 72, 76, 79, 84, 88, 91].slice(0, 5 + p * 4), 0.05, { type: 'square', gain: 0.07, cut: 4000, len: 0.6 }); },
  level: (c: Ctx, o: AudioNode, t: number) => { arp(c, o, t, [67, 72, 76, 79, 84, 88], 0.08, { type: 'square', gain: 0.07, cut: 3500, len: 0.5 }); },
  poke: (c: Ctx, o: AudioNode, t: number, p = 0) => { tone(c, o, t, { f: 300 + p * 60, to: 700 - p * 40, len: 0.12, gain: 0.13, type: 'square', cut: 2000 }); tone(c, o, t, { f: 500 + p * 50, to: 900, at: 0.1, len: 0.12, gain: 0.1 }); },
  cheer: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 1300, len: 0.7, gain: 0.12, attack: 0.15, q: 0.6 }); arp(c, o, t, [72, 79], 0.09, { gain: 0.08 }); },
  gust: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 500, bandTo: 1800, len: 0.45, gain: 0.16, attack: 0.15 }); },
  notice: (c: Ctx, o: AudioNode, t: number) => { tone(c, o, t, { f: 660, len: 0.18, gain: 0.08, type: 'sine' }); tone(c, o, t, { f: 660, at: 0.22, len: 0.18, gain: 0.08, type: 'sine' }); },
  beam: (c: Ctx, o: AudioNode, t: number, p = 0.5) => { tone(c, o, t, { f: 90, to: 360, len: 0.6 + p, gain: 0.25, type: 'sawtooth', cut: 400, cutTo: 4000 }); hiss(c, o, t, { band: 800, bandTo: 4000, len: 0.6 + p, gain: 0.25 }); arp(c, o, t, [60, 67, 72, 79], 0.05, { len: 0.9 + p, gain: 0.1, type: 'sawtooth', cut: 2500 }); },
  gather: (c: Ctx, o: AudioNode, t: number) => { tone(c, o, t, { f: 40, to: 640, len: 2.2, gain: 0.16, attack: 1.8, type: 'sine' }); hiss(c, o, t, { band: 200, bandTo: 6000, len: 2.2, gain: 0.1, attack: 2 }); },
  edge: (c: Ctx, o: AudioNode, t: number) => { for (const [i, n] of [36, 43, 48, 55, 60, 64, 67, 71, 74, 79, 84].entries()) { tone(c, o, t, { f: hz(n), len: 5.5, gain: 0.085, attack: 0.03 + i * 0.01, type: i < 4 ? 'sawtooth' : 'triangle', cut: 700 + i * 350, cutTo: 300 }); tone(c, o, t, { f: hz(n) * 1.004, len: 5, gain: 0.05, attack: 0.05, type: 'sawtooth', cut: 1600, cutTo: 200 }); } hiss(c, o, t, { band: 300, bandTo: 5000, len: 1.6, gain: 0.35 }); },
  huss: (c: Ctx, o: AudioNode, t: number, p = 0) => { hiss(c, o, t, { band: 900 + p * 120, bandTo: 1700, len: 0.13, gain: 0.32, q: 1.3, attack: 0.03 }); hiss(c, o, t, { band: 5200, len: 0.13, at: 0.09, gain: 0.16, q: 0.8, attack: 0.02 }); tone(c, o, t, { f: 170, to: 120, len: 0.1, gain: 0.06, type: 'sawtooth', cut: 700 }); },
  knock: (c: Ctx, o: AudioNode, t: number) => { for (const a of [0, 0.17, 0.42]) { tone(c, o, t, { f: 170, to: 90, at: a, len: 0.1, gain: 0.5 }); hiss(c, o, t, { band: 400, at: a, len: 0.05, gain: 0.3 }); } },
  scratch: (c: Ctx, o: AudioNode, t: number) => { hiss(c, o, t, { band: 2400, bandTo: 300, len: 0.35, gain: 0.5, q: 2 }); },
};
export const BEAT = 60 / 104, BAR = BEAT * 4;
const CHORDS = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], DARKER = [[57, 60, 64, 69], [55, 58, 62, 65], [53, 57, 60, 65], [52, 56, 59, 64]];
/** One bar of music. Every zone adds or swaps a layer, so you can hear how far you are. */
export function bar(c: Ctx, o: AudioNode, t: number, n: number, zone: number) {
  const set = zone >= 5 && zone !== 6 ? DARKER : CHORDS, ch = set[n % 4], lift = zone >= 8 ? 12 : 0;
  if (zone === 9) { tone(c, o, t, { f: hz(33), len: BAR, gain: 0.1, attack: 1, type: 'sine' }); if (n % 2 === 0) tone(c, o, t, { f: hz(ch[2] + 24), len: 2, gain: 0.03, attack: 0.6, type: 'sine' }); return; }
  for (const x of ch) tone(c, o, t, { f: hz(x), len: BAR * 1.05, gain: 0.03, attack: 0.5, type: 'sawtooth', cut: 500 + zone * 110 });
  for (const [i, s] of [0, 1.5, 2, 3.5].entries()) if (zone >= 1 || i % 2 === 0) tone(c, o, t, { f: hz(ch[0] - 24 + (i === 3 ? 7 : 0)), at: s * BEAT, len: 0.3, gain: 0.16, type: 'triangle' });
  if (zone >= 1) for (let i = 0; i < 8; i++) tone(c, o, t, { f: hz(ch[(i * (zone % 3 === 1 ? 1 : 3)) % 4] + 12 + lift + (i === 5 ? 12 : 0)), at: i * BEAT / 2, len: 0.16, gain: 0.04, type: 'square', cut: 1800 });
  if (zone >= 2) for (const b of [0, 1, 2, 3]) tone(c, o, t, { f: 130, to: 45, at: b * BEAT, len: 0.14, gain: b % 2 && zone < 4 ? 0 : 0.26 });
  if (zone >= 3) for (const b of [1, 3]) hiss(c, o, t, { band: 1900, at: b * BEAT, len: 0.12, gain: 0.12 });
  if (zone >= 4) for (let i = 0; i < 8; i++) hiss(c, o, t, { band: 8000, at: i * BEAT / 2 + 0.01, len: 0.04, gain: i % 2 ? 0.07 : 0.03 });
  if (zone >= 5) for (const [i, s] of [0, 1, 2.5].entries()) tone(c, o, t, { f: hz(ch[3 - i] + 24), at: s * BEAT, len: 0.9, gain: 0.035, type: 'sine' });
  if (zone >= 7) for (const [i, s] of [0, 0.75, 1.5, 2.25, 3].entries()) tone(c, o, t, { f: hz(ch[(i + n) % 4] + 24), at: s * BEAT, len: 0.4, gain: 0.035, type: 'sawtooth', cut: 2600 });
}
/** The dock: a soft beat. near: how close the party is, for the film. */
export function partyBar(c: Ctx, o: AudioNode, t: number, n: number, near = 0.25) {
  const cut = 260 + near * 2600, ch = CHORDS[n % 4];
  for (const b of [0, 1, 2, 3]) tone(c, o, t, { f: 120, to: 48, at: b * BEAT, len: 0.16, gain: 0.12 + near * 0.16 });
  for (const s of [0.5, 1.5, 2.5, 3.5]) tone(c, o, t, { f: hz(ch[0] - 12), at: s * BEAT, len: 0.18, gain: 0.08 + near * 0.07, type: 'sawtooth', cut });
  for (const x of ch.slice(1)) for (const s of [0, 1.5, 3]) tone(c, o, t, { f: hz(x), at: s * BEAT, len: 0.22, gain: 0.02 + near * 0.03, type: 'square', cut });
  if (near > 0.5) { for (let i = 0; i < 8; i++) hiss(c, o, t, { band: 7000, at: i * BEAT / 2, len: 0.04, gain: 0.05 }); const m = [0, 3, 2, 3, 1, 2, 0, 2]; m.forEach((k, i) => tone(c, o, t, { f: hz(ch[k] + 12), at: i * BEAT / 2, len: 0.2, gain: 0.045, type: 'square', cut: 2400 })); }
}

let ctx: AudioContext | null = null, fxG: GainNode, muG: GainNode, hum: { a: OscillatorNode; f: BiquadFilterNode; g: GainNode } | null = null, next = 0, n = 0, mode: 'off' | 'dock' | 'race' = 'off', zone = 0;
/** What the video recorder reads to draw the soundtrack later. */
export const tape: { on: boolean; at: () => number; list: { t: number; k: string; p?: number }[] } = { on: false, at: () => 0, list: [] };
const note = (k: string, p?: number) => { if (tape.on) tape.list.push({ t: tape.at(), k, p }); };
export function wake() {
  if (tape.on) return;
  try {
    if (!ctx) {
      ctx = new AudioContext(); const lim = ctx.createDynamicsCompressor(); lim.connect(ctx.destination); fxG = ctx.createGain(); muG = ctx.createGain(); fxG.connect(lim); muG.connect(lim); volumes();
      setInterval(pump, 120);
    }
    if (ctx.state === 'suspended') void ctx.resume();
  } catch { ctx = null; }
}
export function volumes() { if (!ctx) return; const m = S.set.mute ? 0 : 1; fxG.gain.value = S.set.fx * m; muG.gain.value = S.set.music * m * 0.8; }
function pump() {
  if (!ctx || mode === 'off' || S.set.mute || document.hidden) { if (ctx) next = Math.max(next, ctx.currentTime + 0.1); return; }
  while (next < ctx.currentTime + 0.4) { const t = Math.max(next, ctx.currentTime + 0.05); if (mode === 'dock') partyBar(ctx, muG, t, n++, 0.12); else bar(ctx, muG, t, n++, zone); next = t + BAR; }
}
export function music(m: typeof mode, z = 0) { if (m !== mode) n = 0; if (m !== mode || z !== zone) note('music', m === 'off' ? -1 : m === 'dock' ? -2 : z); mode = m; zone = z; }
export function fx(name: Fx, p?: number) { note(name, p); if (!ctx || S.set.mute) return; try { (FX[name] as (c: Ctx, o: AudioNode, t: number, p?: number) => void)(ctx, fxG, ctx.currentTime + 0.005, p); } catch { /* sound is never needed */ } }
/** The engine hum rises with distance and speed. -1 turns it off. */
export function engine(level: number) {
  if (!ctx) return;
  if (level < 0 || S.set.mute) { if (hum) { hum.g.gain.setTargetAtTime(0, ctx.currentTime, 0.2); } return; }
  if (!hum) { const a = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); a.type = 'sawtooth'; f.type = 'lowpass'; g.gain.value = 0; a.connect(f); f.connect(g); g.connect(fxG); a.start(); hum = { a, f, g }; }
  hum.a.frequency.setTargetAtTime(42 + level * 46, ctx.currentTime, 0.3); hum.f.frequency.setTargetAtTime(130 + level * 420, ctx.currentTime, 0.3); hum.g.gain.setTargetAtTime(0.045 + level * 0.03, ctx.currentTime, 0.3);
}
