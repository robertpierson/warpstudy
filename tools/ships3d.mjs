// Writes the game's own ship models and the story's timing for Blender. Used by tools/film.mjs.
import { writeFileSync, mkdirSync } from 'node:fs'; import { SHIPS } from '../src/render/ships.ts'; import { SKINS } from '../src/render/skins.ts'; import { HEX } from '../src/render/palette.ts';
const hex = typeof HEX === 'string' ? HEX.split(' ') : HEX; mkdirSync('tmp/film', { recursive: true });
const skins = ['ember', ...SKINS.map((s) => s.id).filter((s) => s !== 'ember')];
writeFileSync('tmp/film/ships.json', JSON.stringify(SHIPS.slice(0, 10).map((s, i) => { const k = SKINS.find((x) => x.id === skins[i % skins.length]); return { id: s.id, jets: s.jets, cols: k.cols.map((c) => hex[c]), tris: [...s.tris(), ...(s.hoop?.() ?? [])].map((t) => [t.s, ...t.p.flat().map((v) => +v.toFixed(4))]) }; })));
