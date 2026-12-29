// A photo of notes: read it here, then the player fixes the words beside the picture.
import { img, screen, show } from '../app.ts';
import { btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { readPhoto } from '../photo.ts';
import { addNotes, extraNotes, notes } from './notes.ts';
import { extra } from './menu.ts';
import { placePic } from './pics.ts';
import { fx } from '../audio.ts';

async function look(file: File, put: (t: string) => void) {
  const stop = new AbortController(), url = URL.createObjectURL(file), bar = h('i'), side = h('div', { class: 'panel col' }), pic = h('img', { src: url, alt: T('Your photo'), class: 'shot' });
  const back = () => notes(), wait = h('p', { class: 'qtext', role: 'status' }, T('Reading your photo'));
  fill(side, wait, h('div', { class: 'meter', 'aria-hidden': 'true' }, bar), h('p', { class: 'small dim' }, T('The reader is about 7 MB the first time. Your photo stays on this device and isn\'t saved.')), h('div', { class: 'row' }, btn(T('Cancel'), back, 'ghost')));
  show('photo', h('main', { class: 'page' }, h('div', { class: 'top' }, btn(T('Back'), back, 'ghost'), h('h1', null, T('Notes from a photo'))), h('div', { class: 'two' }, h('div', { class: 'panel' }, pic), side)), { scene: 'dock', tune: 'dock', title: T('Notes from a photo'), leave: () => { stop.abort(new Error('left')); URL.revokeObjectURL(url); } });
  const fail = (t: string) => { if (screen !== 'photo') return; fill(side, h('p', { class: 'qtext' }, t), h('p', null, T('Printed or neat writing in good light works best. You can also type the notes, or attach the photo in any AI chat.')), h('div', { class: 'row' }, btn(T('Back to my notes'), back, 'main'))); say(t); };
  try {
    const r = await readPhoto(file, (f) => { bar.style.width = `${Math.round(f * 100)}%`; }, stop.signal); if (stop.signal.aborted) return;
    if (r.text.replace(/\W/g, '').length < 12) return fail(T('I couldn\'t find enough words in that photo.'));
    const box = h('textarea', { rows: '12', 'aria-label': T('What I read'), spellcheck: 'true' }); box.value = r.text; fx('level');
    fill(side, h('p', { class: 'qtext' }, T('This is what I read. Fix anything that is wrong.')), box, r.unsure.length > 0 && h('p', { class: 'small gold' }, T('I\'m not sure about: {w}', { w: r.unsure.join(', ') })), h('div', { class: 'row' }, btn(T('Use these words'), () => { put(box.value); notes(); }, 'main'), btn(T('Cancel'), back, 'ghost')));
    say(T('This is what I read. Fix anything that is wrong.')); box.focus();
  } catch { if (!stop.signal.aborted) fail(T('I couldn\'t open that photo. A JPG or PNG works.')); }
}
const scan = (put: (t: string) => void, inside: Parameters<typeof btn>[0], cls: string) => {
  const file = h('input', { type: 'file', accept: 'image/*', class: 'sr', 'aria-label': T('Scan a photo'), tabindex: '-1', onchange: () => { const f = file.files?.[0]; file.value = ''; if (!f) return; if (f.size > 25e6) return void toast(T('That photo is too big. Try one under 25 MB.')); void look(f, put); } });
  return h('span', { class: 'scan' }, btn(inside, () => file.click(), cls), file);
};
export function plugPhoto() {
  extraNotes.photo = (put) => scan(put, T('Scan a photo'), 'small ghost');
  extra.scan = () => scan(addNotes, [img(placePic('scan'), 'pix', 39, 39), T('Scan my notes')], 'scanb');
}
