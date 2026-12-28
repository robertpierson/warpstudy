// Mixes the soundtrack of the demo video from the game's own sounds. Not part of the website.
import { FX, BAR, bar, partyBar } from '../audio.ts';
import { SCENES, type Cue } from './scenes.ts';
/** cues in film time. music: a zone number, -2 the dock, -1 off. party: how near, -1 off. */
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
Object.assign(window, { story: { sound, scenes: SCENES } });
