// The scanner: a live camera that finds the page, snaps it, pulls it flat and reads it. Also opens photos, PDF, Word and slides.
import { img, screen, show } from '../app.ts';
import { btn, fill, h, say, toast } from './dom.ts';
import { T } from '../i18n.ts';
import { draw, flat, openPhoto, outline, readSheets, still, TooMessy, WHOLE, type Read } from '../photo.ts';
import { readFiles, Unread } from '../files.ts';
import { drift, type Quad } from '../page.ts';
import { addNotes, extraNotes, notes, raceFrom } from './notes.ts';
import { extra } from './menu.ts';
import { placePic } from './pics.ts';
import { fx } from '../audio.ts';

type Page = { pic: HTMLCanvasElement; q: Quad; found: boolean };
const MOST = 8, pages: Page[] = [];
const thumb = (p: Page) => { const s = flat(p.pic, p.q), c = draw(s); return still(c, c.width, c.height, 220); };
const WHY: Record<string, string> = { zip: 'That file looks damaged. Try saving it again.', broken: 'That PDF looks damaged. Try saving it again.', big: 'That file is too big. Try one under 40 MB.', kind: 'I can\'t open that kind of file. PDF, Word, slides, a photo or plain text works.', old: 'That is an old Word or PowerPoint file. Save it as .docx, .pptx or PDF first.', locked: 'That PDF has a password. Save a copy without one.', photo: 'I couldn\'t open that photo. A JPG or PNG works.', empty: 'There are no words in that file.' };

/** Shows progress, then goes straight to the lobby with the race ready. It only stops to ask when some words were hard to read. */
async function work(job: (step: (f: number, page: number) => void, stop: AbortSignal) => Promise<Read>, again: () => void, pics: HTMLCanvasElement[] = []) {
  const stop = new AbortController(), bar = h('i'), what = h('p', { class: 'qtext', role: 'status' }, T('Reading your notes')), side = h('div', { class: 'panel col' }, what, h('div', { class: 'meter', 'aria-hidden': 'true' }, bar), h('p', { class: 'small dim' }, T('This happens on your device. Nothing is sent or saved.')), h('div', { class: 'row' }, btn(T('Cancel'), () => notes(), 'ghost')));
  const strip = pics.length > 0 && h('div', { class: 'sheets', 'aria-hidden': 'true' }, pics), title = T('Reading your notes');
  show('photo', h('main', { class: 'page reading' }, h('div', { class: 'top' }, btn(T('Back'), () => notes(), 'ghost'), h('h1', null, title)), strip, side), { scene: 'dock', tune: 'dock', title, leave: () => stop.abort(new Error('left')) });
  const fail = (head: string, text: string) => { if (stop.signal.aborted || screen !== 'photo') return; fx('clue'); fill(side, h('p', { class: 'qtext' }, head), h('p', null, text), h('div', { class: 'row' }, btn(T('Try again'), again, 'main'), btn(T('Type them instead'), () => notes(), 'ghost'))); say(head); };
  try {
    const r = await job((f, p) => { bar.style.width = `${Math.round(f * 100)}%`; if (pics.length > 1) what.textContent = T('Reading page {a} of {b}', { a: Math.min(pics.length, p + 1), b: pics.length }); [...(strip ? strip.children : [])].forEach((c, i) => c.classList.toggle('on', i === p)); }, stop.signal); if (stop.signal.aborted) return; pages.length = 0;
    const done = (text: string) => { const no = raceFrom(text); if (no) { addNotes(text); notes(); toast(no, 7000); } }; if (!r.unsure.length && !r.skipped) return done(r.text);
    const box = h('textarea', { rows: '12', 'aria-label': T('What I read') }); box.value = r.text; fx('level');
    fill(side, h('p', { class: 'qtext' }, T('Got it. A few words were hard to read.')), r.skipped > 0 && h('p', { class: 'gold' }, T('I left out {n} lines I could not read.', { n: r.skipped })), r.unsure.length > 0 && h('p', { class: 'gold' }, T('Check these: {w}', { w: r.unsure.join(', ') })), box, h('div', { class: 'row' }, btn(T('Looks right'), () => done(box.value), 'main big'), btn(T('Try again'), again, 'ghost'))); say(T('Got it. A few words were hard to read.'));
  } catch (e) {
    if (stop.signal.aborted) return; if (e instanceof TooMessy) return fail(T('I can\'t read this one'), T('The writing is too messy or too blurry for me, and I won\'t guess. Get closer, use more light and hold still.'));
    fail(T('That didn\'t work'), e instanceof Unread ? T(WHY[e.message] ?? WHY.kind) : T('The reader could not start. Check your connection once, then it works offline.'));
  }
}
export function openFiles(list: File[]) { if (list.length) void work((step, stop) => readFiles(list, step, stop), () => notes()); }
const read = () => { const all = pages.slice(), pics = all.map(thumb); void work((step, stop) => readSheets(all.map((p) => flat(p.pic, p.q)), step, stop), scanner, pics); };

/** Live camera. It draws the outline it found, waits until the page is still, then takes the picture by itself. */
export function scanner() {
  let live: MediaStream | null = null, timer = 0, auto = true, last: Quad | null = null, calm = 0, armed = true, gone = 0, over = false;
  const video = h('video', { muted: true, playsinline: true, 'aria-hidden': 'true' }), lines = h('canvas', { 'aria-hidden': 'true' }), tip = h('p', { class: 'tip', role: 'status' }), flash = h('i', { class: 'flash' }), view = h('div', { class: 'finder' }, video, lines, flash, tip), strip = h('div', { class: 'sheets' });
  const tell = (t: string) => { if (tip.textContent !== t) tip.textContent = t; };
  const pick = h('input', { type: 'file', accept: 'image/*', multiple: true, class: 'sr', tabindex: '-1', 'aria-label': T('Use photos'), onchange: async () => { for (const f of [...pick.files ?? []].slice(0, MOST - pages.length)) { try { const c = await openPhoto(f), q = outline(c, c.width, c.height); pages.push({ pic: c, q: q ?? WHOLE, found: !!q }); } catch { toast(T(WHY.photo)); } } pick.value = ''; paint(); } });
  const done = btn(T('Done'), read, 'main big'), shoot = h('button', { type: 'button', class: 'shutter', 'aria-label': T('Take the picture'), onclick: () => snap() });
  const autoB = btn(T('Auto: on'), () => { auto = !auto; autoB.replaceChildren(auto ? T('Auto: on') : T('Auto: off')); autoB.setAttribute('aria-pressed', String(auto)); }, 'small ghost', { 'aria-pressed': 'true' });
  const paint = () => { fill(strip, pages.map((p, i) => h('button', { type: 'button', 'aria-label': T('Page {n}: fix the corners', { n: i + 1 }), onclick: () => corners(i) }, thumb(p), h('b', null, String(i + 1))))); done.disabled = !pages.length; done.replaceChildren(pages.length > 1 ? T('Read {n} pages', { n: pages.length }) : T('Read it')); };
  const snap = () => { if (!live || !video.videoWidth || pages.length >= MOST) return void (pages.length >= MOST && toast(T('That is the most pages at once. Read these first.'))); const c = still(video, video.videoWidth, video.videoHeight, 2400), q = outline(c, c.width, c.height) ?? last; pages.push({ pic: c, q: q ?? WHOLE, found: !!q }); armed = false; calm = 0; gone = 0; fx('tap'); flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); paint(); say(T('Page {n} saved.', { n: pages.length })); };
  const tick = () => {
    if (over) return; timer = setTimeout(tick, 110) as unknown as number; const w = video.videoWidth, H = video.videoHeight; if (!w) return; const q = outline(video, w, H), box = view.getBoundingClientRect(), k = Math.min(box.width / w, box.height / H), ox = (box.width - w * k) / 2, oy = (box.height - H * k) / 2, R = Math.min(2, devicePixelRatio || 1);
    if (lines.width !== Math.round(box.width * R)) lines.width = Math.round(box.width * R); if (lines.height !== Math.round(box.height * R)) lines.height = Math.round(box.height * R); const g = lines.getContext('2d')!; g.setTransform(R, 0, 0, R, 0, 0); g.clearRect(0, 0, box.width, box.height);
    if (q) { const move = last ? drift(q, last, 1) : 1; calm = move < 0.02 ? calm + 1 : 0; if (!armed && move > 0.09) armed = true; gone = 0; } else { calm = 0; if (++gone > 6) armed = true; } last = q;
    const f = armed && auto ? Math.min(1, calm / 9) : 0; if (q) { g.beginPath(); q.forEach((p, i) => { const x = ox + p.x * w * k, y = oy + p.y * H * k; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fillStyle = `rgba(255,207,74,${0.1 + f * 0.25})`; g.fill(); g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = armed ? '#ffcf4a' : '#6fe3b4'; g.stroke(); }
    tell(!armed ? T('Got it. Turn the page for the next one.') : !q ? T('Point at your notes. A dark table helps.') : f > 0.3 ? T('Hold still') : auto ? T('Found the page') : T('Found the page. Press the round button.')); if (f >= 1 && pages.length < MOST) snap();
  };
  const off = () => { over = true; clearTimeout(timer); live?.getTracks().forEach((t) => t.stop()); live = null; };
  const back = () => { pages.length = 0; notes(); };
  show('scan', h('main', { class: 'scanner' }, h('div', { class: 'top' }, btn(T('Back'), back, 'ghost'), h('h1', null, T('Scan my notes')), autoB), view, h('div', { class: 'deckbar' }, strip, shoot, h('div', { class: 'row' }, btn(T('Use photos'), () => pick.click(), 'ghost'), pick, done))), { scene: 'dock', tune: 'dock', title: T('Scan my notes'), leave: off }); paint();
  const no = (t: string) => { view.classList.add('off'); shoot.disabled = true; tell(t); };
  if (!navigator.mediaDevices?.getUserMedia) return no(T('This browser has no camera here. Use photos instead.')); tell(T('Starting the camera. Your browser may ask first.'));
  navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 2560 }, height: { ideal: 1440 } }, audio: false }).then((s) => { if (over) return s.getTracks().forEach((t) => t.stop()); live = s; video.srcObject = s; void video.play().catch(() => {}); tick(); }, (e: DOMException) => { if (!over) no(e.name === 'NotAllowedError' ? T('The camera is blocked for this page. Allow it beside the address, or use photos instead.') : e.name === 'NotFoundError' ? T('I can\'t find a camera. Use photos instead.') : T('The camera is busy in another app. Close it, or use photos instead.')); });
}
/** Drag the corners when the outline is off, turn the page, or drop it. */
function corners(i: number) {
  const p = pages[i]; let q = p.q.map((c) => ({ ...c })) as Quad; const names = [T('Top left corner'), T('Top right corner'), T('Bottom right corner'), T('Bottom left corner')], pic = still(p.pic, p.pic.width, p.pic.height, 1200), net = h('canvas', { 'aria-hidden': 'true' }), box = h('div', { class: 'crop' }, pic, net); net.width = pic.width; net.height = pic.height;
  const dots = names.map((n, k) => { const move = (x: number, y: number) => { q[k] = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) }; lay(); }, b = h('button', { type: 'button', class: 'dot', 'aria-label': n, onpointerdown: (e: PointerEvent) => b.setPointerCapture(e.pointerId), onpointermove: (e: PointerEvent) => { if (!b.hasPointerCapture(e.pointerId)) return; const r = pic.getBoundingClientRect(); move((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }, onkeydown: (e: KeyboardEvent) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); move(q[k].x + d[0] * 0.01, q[k].y + d[1] * 0.01); } } }); return b; });
  const lay = () => { dots.forEach((b, k) => { b.style.left = `${q[k].x * 100}%`; b.style.top = `${q[k].y * 100}%`; }); const g = net.getContext('2d')!; g.clearRect(0, 0, net.width, net.height); g.beginPath(); q.forEach((c, k) => g[k ? 'lineTo' : 'moveTo'](c.x * net.width, c.y * net.height)); g.closePath(); g.lineWidth = 5; g.strokeStyle = '#ffcf4a'; g.stroke(); };
  box.append(...dots); lay();
  show('scan', h('main', { class: 'scanner' }, h('div', { class: 'top' }, btn(T('Back'), scanner, 'ghost'), h('h1', null, T('Page {n}', { n: i + 1 }))), h('div', { class: 'finder still' }, box), h('div', { class: 'deckbar' }, h('p', { class: 'grow' }, T('Drag the corners to the edges of your page.')), h('div', { class: 'row' }, btn(T('Turn it'), () => { q = [q[3], q[0], q[1], q[2]]; lay(); toast(T('Turned.')); }, 'ghost'), btn(T('Remove it'), () => { pages.splice(i, 1); scanner(); }, 'ghost'), btn(T('Keep it'), () => { p.q = q; scanner(); }, 'main big')))), { scene: 'dock', tune: 'dock', title: T('Page {n}', { n: i + 1 }) });
}
export function plugPhoto() {
  extraNotes.scan = scanner; extraNotes.files = openFiles;
  extra.scan = () => btn([img(placePic('scan'), 'pix', 39, 39), T('Scan my notes')], scanner, 'scanb');
}
