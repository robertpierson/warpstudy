// node tools/shot.mjs out.png "look.html?m=ship" 910x512 [scale]
import { chromium } from '@playwright/test';
const args = process.argv.slice(2), b = await chromium.launch({ args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
for (let i = 0; i + 2 < args.length; i += 3) {
  const [w, h] = args[i + 2].split('x').map(Number), p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|ReadPixels/.test(m.text()) && console.log(m.text().slice(0, 600))); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:5199/' + args[i + 1]); await p.waitForFunction('window.ready', null, { timeout: 15000 }).catch(() => console.log('not ready'));
  await p.screenshot({ path: args[i] }); await p.close();
}
await b.close();
