import { S } from '../save.ts';
import { parse, toMath, toWords, type M } from '../expr.ts';
type Kid = Node | string | number | null | undefined | false | Kid[];
type Props = Record<string, unknown> & { class?: string };
/** Builds real elements. Text always goes in as text, so notes and replies can never become markup. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props | null = null, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'class') el.className = String(v);
    else if (k === 'style') el.setAttribute('style', String(v));
    else if (k in el && typeof v !== 'string') (el as unknown as Record<string, unknown>)[k] = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  add(el, kids); return el;
}
export function add(el: Node, kids: Kid[]) { for (const k of kids) if (Array.isArray(k)) add(el, k); else if (k instanceof Node) el.appendChild(k); else if (k !== null && k !== undefined && k !== false) el.appendChild(document.createTextNode(String(k))); }
/** Swap what is inside. */
export const fill = (el: Element, ...kids: Kid[]) => { el.replaceChildren(); add(el, kids); };
export const btn = (label: Kid, onclick: () => void, cls = '', props: Props = {}) => h('button', { type: 'button', class: `btn ${cls}`, onclick: () => onclick(), ...props }, label);
const MML = 'http://www.w3.org/1998/Math/MathML';
function mathEl([tag, kids]: M): Element { const e = document.createElementNS(MML, tag); for (const k of kids) e.append(typeof k === 'string' ? k : mathEl(k)); return e; }
export function math(src: string): HTMLElement {
  try {
    const sides = src.split('=').map((s) => s.trim());
    const m = document.createElementNS(MML, 'math'); const row = document.createElementNS(MML, 'mrow'); const say: string[] = [];
    sides.forEach((s, i) => {
      if (i) { const o = document.createElementNS(MML, 'mo'); o.textContent = '='; row.append(o); say.push('equals'); }
      const f = /^([a-z]'?\([a-z]\)|[a-z]'|d[a-z]\/d[a-z])$/i.exec(s);
      if (f) { const t = document.createElementNS(MML, 'mi'); t.textContent = s; row.append(t); say.push(s); } else { const n = parse(s); row.append(mathEl(toMath(n))); say.push(toWords(n)); }
    });
    m.append(row); m.setAttribute('aria-hidden', 'true');
    return h('span', { class: 'math' }, m, h('span', { class: 'sr' }, say.join(' ')));
  } catch { return h('span', { class: 'math' }, src); }
}
/** The language of the lesson on screen. The menus can be in another one, so lesson text is marked for screen readers and read in its own voice. */
export const talk = { lang: 'en' };
/** Text with [[math]] inside. `menu` is true for text that is already in the menu's language. */
export const rich = (s: string, menu = false): Kid[] => { const kids: Kid[] = s.split(/(\[\[.+?\]\])/g).filter(Boolean).map((p) => (p.startsWith('[[') && p.endsWith(']]') ? math(p.slice(2, -2)) : p)); return menu || document.documentElement.lang === talk.lang ? kids : [h('span', { lang: talk.lang }, ...kids)]; };
export const spoken = (s: string) => s.replace(/\[\[(.+?)\]\]/g, (_, m: string) => { try { return m.split('=').map((x) => (/^[a-z]'?\([a-z]\)$/i.test(x.trim()) ? x : toWords(parse(x)))).join(' equals '); } catch { return m; } });
export const $ = <A extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<A>(s);
let liveEl: HTMLElement | null = null, liveTimer = 0;
/** One polite message per event. */
export function say(text: string) { liveEl ??= $('#live'); if (!liveEl) return; liveEl.textContent = ''; clearTimeout(liveTimer); liveTimer = setTimeout(() => { if (liveEl) liveEl.textContent = text; }, 60) as unknown as number; }
export const reading = { on: false };
export function readAloud(text: string, done?: () => void, lang = talk.lang) {
  const s = window.speechSynthesis; if (!s) { done?.(); return false; }
  s.cancel(); const u = new SpeechSynthesisUtterance(spoken(text)); u.rate = { slow: 0.7, normal: 0.95, fast: 1.25 }[S.set.voice]; u.lang = lang; let over = false; const end = () => { if (!over) { over = true; reading.on = false; done?.(); } };
  u.onend = end; u.onerror = end; reading.on = true; s.speak(u); return true;
}
export const hush = () => { window.speechSynthesis?.cancel(); reading.on = false; };
export function toast(text: string, ms = 3200) { const box = $('#toasts'); if (!box) return; const el = h('div', { class: 'toast' }, text); box.append(el); say(text); setTimeout(() => el.remove(), ms); }
export const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
