// The front page. The top of it is the real game: a real question, and a right answer really flies the ship.
import { boot, img, shipPic, stage, zonePic } from './app.ts';
import { S, load } from './save.ts';
import { startLoop } from './time.ts';
import { btn, fill, h, rich, say } from './ui/dom.ts';
import { topicPic } from './ui/pics.ts';
import { SHIPS } from './render/ships.ts';
import { SKINS } from './render/skins.ts';
import { TRAILS } from './render/trails.ts';
import { SHELF, TOPICS } from './topics/index.ts';
import { zoneSaid } from './tuning.ts';

// Links to races and hidden pages were made before the game had its own page.
if (/^#(r=|maker$|record$|test$|tomorrow$)/.test(location.hash)) location.replace('./play.html' + location.hash);

import { deal } from './rng.ts';
load(); boot(document.getElementById('sky') as HTMLCanvasElement, location.search.includes('flat')); document.documentElement.classList.toggle('less', stage.calm);
const flight = document.getElementById('flight')!, box = document.getElementById('try')!, asks = ['percent', 'photo', 'ww1', 'llm'].map((id) => TOPICS.find((t) => t.id === id)!);
let dist = 0, clean = true, ate = 0; const past: number[] = [];
const place = () => { const r = flight.getBoundingClientRect(); stage.setView({ x: r.left, y: r.top + scrollY, w: r.width, h: r.height }); };
stage.startRace([{ id: 'you', name: '', kind: 'you', eq: S.eq, dist: 0 }], 'you'); place(); addEventListener('resize', place); startLoop();
new IntersectionObserver(([e]) => { stage.px.canvas.style.visibility = e.isIntersecting ? '' : 'hidden'; }).observe(document.querySelector('.hero')!);

function ask(i: number) {
  const t = asks[i], q = t.deck.before, why = h('p', { class: 'why' });
  const pick = (c: string, b: HTMLButtonElement) => {
    if (c === q.answer) {
      dist += clean ? 250 : 150; stage.surge('you', dist, clean ? 1 : 0.6); b.classList.add('yes'); for (const x of box.querySelectorAll<HTMLButtonElement>('.choices .btn')) x.disabled = true;
      fill(why, h('strong', null, clean ? 'Right. ' : 'There it is. '), rich(q.why)); say(`Right. ${q.why} You're ${zoneSaid(dist)}.`);
      const next = btn(i + 1 < asks.length ? 'Next question' : 'See how far you got', () => (i + 1 < asks.length ? ask(i + 1) : end()), 'main'); box.append(next); next.focus({ preventScroll: true });
    } else { if (clean) stage.eat(++ate); clean = false; b.disabled = true; b.classList.add('gone'); stage.wobble('you'); const m = q.mistakes.find((x) => x.answer === c)?.why ?? ''; fill(why, rich(m)); say(m); }
  };
  clean = true; const first = h('p', { class: 'ask' }, rich(q.ask)); fill(box, h('p', { class: 'where num' }, i ? `You're ${zoneSaid(dist)}.` : 'Try it. Right answers fly the ship.', h('span', { class: 'dim' }, `${t.about}, ${i + 1} of ${asks.length}`)), first, h('div', { class: 'choices' }, deal(q.choices!.length, q.choices!.indexOf(q.answer), Math.random, past).map((k) => q.choices![k]).map((c) => { const b: HTMLButtonElement = btn(rich(c), () => pick(c, b)); return b; })), why);
  if (i) { first.tabIndex = -1; first.focus({ preventScroll: true }); }
}
function end() {
  const all = dist >= 1000; if (all) stage.openEdge(); const top = h('h2', { tabindex: '-1' }, all ? 'The edge of the universe.' : `You made it ${zoneSaid(dist)}.`);
  fill(box, top, h('p', null, all ? 'Four for four. A whole flight has harder ones, and you can race your own best run.' : 'You got there with a little help, which is how the game works too. Fly a whole topic and see how far you get.'), h('div', { class: 'row' }, h('a', { class: 'btn main big', href: './play.html' }, 'Play the real thing'), btn('Again', () => { dist = ate = 0; stage.setMode('none'); stage.startRace([{ id: 'you', name: '', kind: 'you', eq: S.eq, dist: 0 }], 'you'); ask(0); }, 'ghost'))); top.focus({ preventScroll: true });
}
ask(0);
document.getElementById('topics')!.append(...SHELF.map((t) => h('li', { class: t.about.split(' ')[0].toLowerCase() }, h('a', { href: `./play.html#t=${t.id}` }, h('span', { class: 'art' }, img(topicPic(t.id), 'pix', 144, 108)), h('span', { class: 'says' }, h('em', null, t.about), h('strong', null, t.deck.title), h('span', { class: 'dim' }, t.blurb))))));
for (const e of document.querySelectorAll<HTMLElement>('[data-zone]')) e.append(img(zonePic(Number(e.dataset.zone)), 'pix', 96, 96));
document.getElementById('ships')!.append(...[[1, 2, 1], [0, 1, 0], [4, 3, 2]].map(([a, b, c]) => img(shipPic({ ...S.eq, ship: SHIPS[a].id, skin: SKINS[b].id, trail: TRAILS[c].id }, 88, 34, false, true), 'pix', 264, 102)));
// Your ship flies down the path as you scroll.
const path = document.querySelector<HTMLElement>('.path')!, pilot = document.getElementById('pilot')!; pilot.append(img(shipPic(S.eq, 88, 34, false, true), 'pix', 176, 68));
const fly = () => { const r = path.getBoundingClientRect(); pilot.style.top = `${Math.max(0, Math.min(r.height, innerHeight * 0.5 - r.top))}px`; }; addEventListener('scroll', fly, { passive: true }); addEventListener('resize', fly); fly();
