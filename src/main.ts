import { APP_NAME } from './app-name.ts';
import { boot, looks, screen, stage } from './app.ts';
import { S, flush, keep, load } from './save.ts';
import { after, startLoop, takeOver } from './time.ts';
import { tape, wake } from './audio.ts';
import { btn, h } from './ui/dom.ts';
import { menu } from './ui/menu.ts';
import { T } from './i18n.ts';

load(); document.title = APP_NAME; boot(document.getElementById('sky') as HTMLCanvasElement, location.search.includes('flat')); looks(); startLoop();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake, { passive: true });
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', looks);
addEventListener('popstate', () => { if (screen !== 'menu') menu(); });
/** Asked once, after the menu shows. */
function saveBar() {
  if (S.ask !== null) return; const bar = h('div', { class: 'savebar', role: 'region', 'aria-label': T('Saving') }), pick = (v: boolean) => { S.ask = v; flush(); bar.remove(); };
  bar.append(h('span', null, T('Save your ships and progress on this device? No tracking, no ads.')), h('div', { class: 'row' }, btn(T('Save my progress'), () => pick(true)), btn(T('Don\'t save'), () => pick(false)))); document.body.append(bar);
}
menu(); saveBar(); void keep;

// The picture and video makers step the clock by hand. Left out of the real build.
if (import.meta.env.DEV) Object.assign(window, { film: { stage, takeOver, tape, S, after } });
