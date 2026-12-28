import { looks, show, stage } from '../app.ts';
import { btn, h, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { S, exportText, flush, importText, keep, wipe } from '../save.ts';
import { CLOCKS, pickRow } from './lobby.ts';
import { menu } from './menu.ts';
import { DIFFICULTY, LEARNERS, type Difficulty, type Learner } from '../tuning.ts';
import { fx, volumes } from '../audio.ts';
import type { ClockSetting } from '../clock.ts';
export const extraSettings: { ai?: () => void; learned?: () => void; pages?: () => HTMLElement } = {};
export const download = (name: string, text: string, type = 'application/json') => { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
export function settings() {
  const s = S.set, check = (label: string, k: 'ready' | 'fewer' | 'contrast' | 'read' | 'spelling' | 'mute' | 'live', note?: string, before?: () => boolean) => h('label', { class: 'row', style: 'min-height:48px;flex-wrap:nowrap' }, h('input', { type: 'checkbox', checked: s[k], onchange: (e: Event) => { const t = e.target as HTMLInputElement; if (t.checked && before && !before()) { t.checked = false; return; } s[k] = t.checked; keep(); looks(); volumes(); } }), h('span', null, label, note && h('span', { class: 'dim small', style: 'display:block;font-weight:500' }, note)));
  const slide = (label: string, k: 'music' | 'fx') => h('label', null, label, h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(s[k]), oninput: (e: Event) => { s[k] = Number((e.target as HTMLInputElement).value); volumes(); keep(); }, onchange: () => fx('coin') }));
  const file = h('input', { type: 'file', accept: '.json,.txt,application/json', class: 'sr', 'aria-label': T('Import a save file'), onchange: async () => { const f = file.files?.[0]; if (!f) return; if (f.size < 5e6 && importText(await f.text())) { looks(); toast(T('Your save is back.')); settings(); } else toast(T('That file isn\'t a save from this game.')); file.value = ''; } });
  let sure = false; const del = btn(T('Delete everything'), () => { if (!sure) { sure = true; del.replaceChildren(T('Press again to delete it all')); setTimeout(() => { sure = false; del.replaceChildren(T('Delete everything')); }, 5000); return; } wipe(); looks(); toast(T('All gone. Nothing is stored here now.')); menu(); }, 'ghost');
  show('settings', h('main', { class: 'page' }, h('div', { class: 'top' }, btn(T('Menu'), menu, 'ghost'), h('h1', null, T('Settings'))), h('div', { class: 'two' },
    h('section', { class: 'panel col' }, h('h2', null, T('Flying')),
      pickRow<Learner>(T('My level'), LEARNERS.map((l) => [l.id, T(l.name)]), () => s.learner, (v) => { s.learner = v; }), pickRow<Difficulty>(T('Difficulty'), (Object.keys(DIFFICULTY) as Difficulty[]).map((d) => [d, T(DIFFICULTY[d].name)]), () => s.diff, (v) => { s.diff = v; }), pickRow<ClockSetting>(T('Clock'), CLOCKS.map(([v, t]) => [v, T(t)]), () => s.clock, (v) => { s.clock = v; }),
      check(T('Start each clock when I press Ready'), 'ready'), check(T('Extra spelling help'), 'spelling', T('Free tries for near misses on every level.')), h('label', null, T('Nickname'), h('input', { type: 'text', maxlength: '16', value: S.name, autocomplete: 'off', placeholder: T('Silly is good, like Captain Noodle'), oninput: (e: Event) => { S.name = (e.target as HTMLInputElement).value.replace(/[^\p{L}\p{N} _.'-]/gu, '').slice(0, 16); keep(); } }), h('span', { class: 'small dim' }, T('Don\'t use your real name.')))),
    h('section', { class: 'panel col' }, h('h2', null, T('Sound and sight')), slide(T('Music'), 'music'), slide(T('Effects'), 'fx'), check(T('Mute everything'), 'mute'), check(T('Read questions to me'), 'read', T('Uses your browser\'s voice.')), check(T('High contrast'), 'contrast'), check(T('Fewer markers'), 'fewer'),
      pickRow(T('Motion'), [['auto', T('Match my device')], ['less', T('Less')], ['full', T('Full')]], () => s.motion, (v) => { s.motion = v as typeof s.motion; looks(); }), pickRow(T('Effects level'), [['auto', T('Automatic')], ['low', T('Low')], ['high', T('High')]], () => s.power, (v) => { s.power = v as typeof s.power; }),
      pickRow(T('Language'), [['en', 'English'], ['es', 'Español']], () => s.lang, (v) => { s.lang = v as typeof s.lang; flush(); looks(); settings(); }, () => T('Lessons stay in the language of the notes.'))),
    h('section', { class: 'panel col' }, h('h2', null, T('Your progress')), h('p', { class: 'dim' }, S.ask === true ? T('Saved in this browser only. Nothing is sent anywhere.') : T('Not being saved. It lasts until you close this page.')), S.ask === true ? btn(T('Stop saving on this device'), () => { S.ask = false; flush(); settings(); }, 'ghost') : btn(T('Save my progress'), () => { S.ask = true; flush(); settings(); }), h('div', { class: 'row' }, btn(T('Export'), () => download('warpstudy-save.json', exportText())), btn(T('Import'), () => file.click()), file), del),
    h('section', { class: 'panel col' }, h('h2', null, T('More')), extraSettings.ai && btn(T('Connect my AI'), extraSettings.ai), extraSettings.learned && btn(T('What I\'ve learned about you'), extraSettings.learned), extraSettings.pages?.()))), { scene: 'town', tune: 'town', title: T('Settings') });
  void stage;
}
