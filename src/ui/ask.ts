// The answer box shared by lessons, races and the test page.
import { parse, toWords } from '../expr.ts';
import { btn, h, math, rich } from './dom.ts';
import { T } from '../i18n.ts';
import type { Question } from '../types.ts';
export type Box = { el: HTMLElement; focus: () => void; lock: (on: boolean) => void; cross: (gone: number[], right?: number) => void; clear: () => void };
const KEYS: [string, string, string, number][] = [['x²', '^2', 'squared', 0], ['xⁿ', '^()', 'to a power', 1], ['a/b', '()/()', 'fraction', 4], ['√', 'sqrt()', 'square root', 1], ['π', 'pi', 'pi', 0], ['(', '(', 'open bracket', 0], [')', ')', 'close bracket', 0], ['+ C', ' + C', 'plus C', 0]];
export function answerBox(q: Pick<Question, 'kind' | 'choices' | 'answer' | 'ask'>, perm: number[], onType: (s: string) => void, onPick: (i: number) => void): Box {
  if (q.kind === 'choice') {
    const bs = perm.map((i) => btn(h('span', null, ...rich(q.choices![i])), () => { if (bs[perm.indexOf(i)].getAttribute('aria-disabled') !== 'true') onPick(i); }));
    return { el: h('div', { class: q.choices!.every((c) => c.length < 8) ? 'choices short' : 'choices', role: 'group', 'aria-label': T('Choices') }, bs), focus: () => bs.find((b) => !b.classList.contains('gone'))?.focus(), clear: () => {}, lock: (on) => bs.forEach((b) => b.setAttribute('aria-disabled', String(on || b.classList.contains('gone')))),
      cross: (gone, right) => perm.forEach((i, k) => { const g = gone.includes(i); bs[k].classList.toggle('gone', g); bs[k].classList.toggle('yes', i === right); if (g) { bs[k].setAttribute('aria-disabled', 'true'); if (!bs[k].querySelector('.sr')) bs[k].append(h('span', { class: 'sr' }, ', ' + T('crossed out'))); } }) };
  }
  const isMath = q.kind === 'expression', num = q.kind === 'number' && !/[/-]/.test(q.answer);
  const input = h('input', { type: 'text', id: 'answer', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', inputmode: num ? 'decimal' : 'text', enterkeyhint: 'go', 'aria-label': T('Your answer'), placeholder: T(q.kind === 'number' ? 'Type a number' : isMath ? 'Type the math, like 3x^2 + 2x' : 'Type your answer'), 'aria-describedby': isMath ? 'read' : undefined, maxlength: '240', 'data-lpignore': 'true', 'data-1p-ignore': '' });
  const read = h('div', { id: 'read', class: 'small dim', style: 'min-height:1.6rem' }), go = btn(T('Check'), () => fire(), 'main');
  let locked = false; const fire = () => { if (!locked) onType(input.value); };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); fire(); } });
  const show = () => { if (!isMath) return; const v = input.value.trim(); read.replaceChildren(); if (!v) return; try { read.append(math(v), h('span', null, `  ${T('I read:')} ${toWords(parse(v.replace(/^[a-z]'?(\([a-z]\))?\s*=/i, '')))}`)); read.querySelector('.sr')?.remove(); } catch { read.append(T('Keep typing. I can\'t read it yet.')); } };
  input.addEventListener('input', show);
  const put = (s: string, back: number) => { const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a, pick = input.value.slice(a, b); let ins = s, at = a + s.length - back; if (pick && s.includes('()')) { ins = s.replace('()', `(${pick})`); at = a + ins.length; } input.value = input.value.slice(0, a) + ins + input.value.slice(b); input.focus(); input.setSelectionRange(at, at); show(); };
  const el = h('div', { class: 'col', style: 'gap:.35rem' }, h('div', { class: 'answer' }, input, go), isMath && h('div', { class: 'mathkeys', role: 'group', 'aria-label': T('Math keys') }, KEYS.map(([t, s, name, back]) => btn(t, () => put(s, back), 'small', { 'aria-label': T(name) }))), isMath && read);
  return { el, focus: () => input.focus(), clear: () => { input.value = ''; show(); }, cross: () => {}, lock: (on) => { locked = on; input.readOnly = on; go.disabled = on; } };
}
/** A place to think. Never scored, saved or sent. */
export function scratch(): HTMLElement {
  const box = h('div', { class: 'col', style: 'gap:.4rem' }), d = h('details', { class: 'pads' }, h('summary', null, T('Scratch pad')), box); let made = false;
  d.addEventListener('toggle', () => {
    if (!d.open || made) return; made = true; const cv = h('canvas', { class: 'pad', width: 760, height: 150, role: 'img', 'aria-label': T('Drawing pad. The box above it does the same job with typing.') }), c = cv.getContext('2d')!; let on = false; c.strokeStyle = '#1b1450'; c.lineWidth = 3; c.lineCap = 'round';
    const at = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * cv.width, ((e.clientY - r.top) / r.height) * cv.height] as const; };
    cv.addEventListener('pointerdown', (e) => { on = true; cv.setPointerCapture(e.pointerId); c.beginPath(); c.moveTo(...at(e)); c.lineTo(...at(e)); c.stroke(); }); cv.addEventListener('pointermove', (e) => { if (on) { c.lineTo(...at(e)); c.stroke(); } }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { on = false; });
    box.append(h('textarea', { rows: 2, 'aria-label': T('Scratch notes'), placeholder: T('Think here. Nobody sees it, and it is never scored.') }), cv, h('div', { class: 'row' }, btn(T('Clear drawing'), () => c.clearRect(0, 0, cv.width, cv.height), 'small ghost')));
  });
  return d;
}
