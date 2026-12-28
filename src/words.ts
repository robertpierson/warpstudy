// The word list only answers "is this a real word?", so a real wrong word is never called a typo. It never suggests.
let set: Set<string> | null = null, busy = false;
export async function loadWords() { if (set || busy) return; busy = true; try { const r = await fetch('./words.txt'); if (r.ok) { const t = await r.text(); if (t.length > 1e5) set = new Set(t.split(/\s+/)); } } catch { /* near misses still work without it */ } busy = false; }
export const isWord = (w: string) => !!set?.has(w.toLowerCase());
