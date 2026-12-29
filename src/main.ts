import { APP_NAME } from './app-name.ts';
import { boot, looks, screen, stage } from './app.ts';
import { S, flush, load } from './save.ts';
import { after, startLoop, takeOver } from './time.ts';
import { tape, wake } from './audio.ts';
import { btn, h } from './ui/dom.ts';
import { menu, openTopic } from './ui/menu.ts';
import { TOPICS } from './topics/index.ts';
import { plugNotes } from './ui/notes.ts';
import { plugPhoto } from './ui/photo.ts';
import { openLink, plugFriends, record } from './ui/friends.ts';
import { plugMore } from './ui/more.ts';
import { study } from './ui/study.ts';
import { sample } from './ui/sky.ts';
import { plugPages } from './ui/pages.ts';
import { joinParty, plugLive } from './ui/live.ts';
import { plugHangar } from './ui/hangar.ts';
import { T, guessLang, useLang } from './i18n.ts';
import { isNew, plugSetup, setup } from './ui/setup.ts';

load(); await useLang(S.ask === null ? guessLang() : S.set.lang); document.title = APP_NAME; boot(document.getElementById('sky') as HTMLCanvasElement, location.search.includes('flat')); looks(); startLoop();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake, { passive: true });
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', looks);
addEventListener('popstate', () => { if (screen !== 'menu') menu(); });
/** Asked once, after the menu shows. */
function saveBar() {
  if (S.ask !== null) return; const bar = h('div', { class: 'savebar', role: 'region', 'aria-label': T('Saving') }), pick = (v: boolean) => { S.ask = v; flush(); bar.remove(); dispatchEvent(new Event('resize')); };
  bar.append(h('span', null, T('Save your ships and progress on this device? No tracking, no ads.')), h('div', { class: 'row' }, btn(T('Save my progress'), () => pick(true)), btn(T('Don\'t save'), () => pick(false)))); document.body.append(bar); dispatchEvent(new Event('resize'));
}
plugNotes(); plugPhoto(); plugMore(); plugFriends(); plugLive(); plugHangar(); plugPages(); plugSetup();
/** Hidden pages and shared links live after the #, so the site stays plain files. */
async function route() { const h = location.hash.slice(1); if (h === 'maker') (await import('./ui/maker.ts')).maker(); else if (h === 'record') record(); else if (h === 'test') study(); else if (h === 'tomorrow') sample(); else if (h.startsWith('t=')) { const t = TOPICS.find((x) => x.id === h.slice(2)); history.replaceState(null, '', location.pathname + location.search); if (t) openTopic(t.id, t.deck.title, t.deck); else menu(); } else if (h.startsWith('r=')) { await openLink(h.slice(2)); history.replaceState({ in: true }, '', location.pathname + location.search); } else if (h.startsWith('p=')) { joinParty(h.slice(2)); history.replaceState({ in: true }, '', location.pathname + location.search); } else if (screen === 'menu' || !h) menu(); }
addEventListener('hashchange', route);
if (location.hash.length > 1) { menu(); void route(); saveBar(); } else if (isNew()) { setup(); addEventListener('warp-ready', saveBar, { once: true }); } else { menu(); saveBar(); }

// The picture and video makers step the clock by hand. Left out of the real build.
if (import.meta.env.DEV) Object.assign(window, { film: { stage, takeOver, tape, S, after } });
