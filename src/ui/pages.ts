// Short, true pages: what is stored, how the game was made, and whose work is inside it.
import { show } from '../app.ts';
import { btn, h } from './dom.ts';
import { T } from '../i18n.ts';
import { extraSettings, settings } from './settings.ts';
import { study } from './study.ts';

const link = (text: string, href: string) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text), REPO = 'https://github.com/robertpierson/warpstudy';
const part = (title: string, ...ps: (string | Node)[]) => h('section', { class: 'panel col' }, h('h2', null, title), ps.map((p) => (typeof p === 'string' ? h('p', null, p) : p)));
const page = (title: string, ...parts: Node[]) => show('page', h('main', { class: 'page', style: 'max-width:760px' }, h('div', { class: 'row' }, btn(T('Back'), settings, 'ghost'), h('h1', null, title)), ...parts), { scene: 'dock', tune: 'dock', title });
export const privacy = () => page(T('Privacy'),
  part(T('What stays on this device'), T('If you press Save my progress, this browser keeps your nickname, settings, scores, ships, the lessons you made and the nicknames of people you flew with. Delete everything in Settings erases all of it.'), T('There is no account, no tracking and no ads. The game has no way to see who you are or how you do.')),
  part(T('What can leave, and only when you do it'), h('ul', { class: 'col', style: 'margin:0;padding-left:1.2rem' }, [T('A race link holds the questions, your nickname and your run. Anyone with the link can read them.'), T('Copy and paste puts your notes in a request. It goes wherever you paste it.'), T('Connect my AI sends your notes to the AI app at the address you chose, which is normally on your own computer.'), T('Live races show your network address to the players in that race and to the public servers that introduce you. They are off until you turn them on.'), T('The camera only runs on the scan page. Photos and files are read on this device, never sent and never kept.')].map((t) => h('li', null, t)))),
  part(T('The website itself'), T('The site is plain files on GitHub Pages. Like any website host, GitHub sees the network address of visitors.')));
export const about = () => page(T('About this game'),
  part(T('How to use it'), T('Pick a topic or bring your notes. The lesson comes first, then the race. A wrong guess turns into a clue, and speed never scores.')),
  part(T('Who made it'), T('A college senior designed WarpStudy and directed an AI, Claude Code, which wrote the code, the art, the lessons and the questions.'), T('Lessons made with AI can be wrong. Code checks every question, but it can\'t catch every mistake. This is for practice and doesn\'t replace a teacher.')),
  part(T('Found a mistake?'), T('In a race, open the answer and press This question is wrong, and you won\'t see it again. To tell the maker, open an issue on GitHub.'), h('p', null, link(T('Report a mistake on GitHub'), REPO + '/issues'))),
  part(T('Does it work?'), T('Real students haven\'t tested it yet. You can try it on yourself: six questions before a lesson, six different ones after.'), h('div', { class: 'row' }, btn(T('Take the before and after test'), study, 'small'))));
export const credits = () => page(T('Credits'),
  part(T('Made for this game'), T('All the art, animation, music and sound comes from the game\'s own code. The text uses the fonts already on your device.')),
  part(T('Free software inside'), h('ul', { class: 'col', style: 'margin:0;padding-left:1.2rem' }, [['three.js', 'MIT', 'https://github.com/mrdoob/three.js'], ['wordlist-english', 'MIT', 'https://github.com/jacksonrayhamilton/wordlist-english'], ['PP-OCRv5, the note reader', 'Apache-2.0', 'https://github.com/PaddlePaddle/PaddleOCR'], ['ONNX Runtime', 'MIT', 'https://github.com/microsoft/onnxruntime'], ['PDF.js', 'Apache-2.0', 'https://github.com/mozilla/pdf.js'], ['Trystero', 'MIT', 'https://github.com/dmotz/trystero']].map(([n, l, u]) => h('li', null, link(n, u), `, ${l}`)))),
  part(T('Everything else'), h('p', null, link(T('The code, every question and every source'), REPO))));
export function plugPages() { extraSettings.pages = () => h('div', { class: 'row' }, btn(T('Privacy'), privacy, 'small ghost'), btn(T('About this game'), about, 'small ghost'), btn(T('Credits'), credits, 'small ghost')); }
