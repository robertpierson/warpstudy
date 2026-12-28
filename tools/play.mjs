// Drives the real page and saves a contact sheet. node tools/play.mjs script.json|inline
import { chromium } from 'playwright';
const [,, file, size = '1366x768', ...rest] = process.argv; const [w, h] = size.split('x').map(Number);
const b = await chromium.launch({ args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] }); const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: Number(process.env.DPR ?? 1), hasTouch: w < 600, reducedMotion: process.env.LESS ? 'reduce' : 'no-preference' }), p = await c.newPage(); const errs = []; p.setDefaultTimeout(7000);
p.on('pageerror', (e) => errs.push('PAGE ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push('CON ' + m.text().slice(0, 300)); });
const { default: run } = await import('file:///' + process.cwd().replace(/\\/g, '/') + '/' + file); let n = 0;
const shot = async (name) => { await p.screenshot({ path: `${process.env.OUT ?? 'tmp'}/${name}-${w}.png` }); n++; };
try { await run({ p, shot, base: process.env.BASE ?? 'http://127.0.0.1:5199/', rest, w, h }); } catch (e) { errs.push('RUN ' + e.message.slice(0, 600)); await shot('err'); }
console.log(n + ' shots', errs.length ? [...new Set(errs)].slice(0, 8).join('\n') : 'no errors'); await b.close();
