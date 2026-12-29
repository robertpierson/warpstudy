// The Windows app: the same built game, in its own window. Its files are read from inside the app, so it works without the internet.
const { app, BrowserWindow, Menu, net, protocol, session, shell } = require('electron');
const path = require('node:path'), { pathToFileURL } = require('node:url');
const ROOT = path.join(__dirname, 'dist'), HOME = 'app://warpstudy/play.html';
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.whenReady().then(() => {
  protocol.handle('app', (q) => { const u = new URL(q.url), f = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname))); return u.host === 'warpstudy' && f.startsWith(ROOT + path.sep) ? net.fetch(pathToFileURL(f).href) : new Response('Not found', { status: 404 }); });
  // 'media' is the camera, for scanning notes. The game never asks for the microphone.
  const fine = (what) => ['clipboard-sanitized-write', 'fullscreen', 'media'].includes(what); session.defaultSession.setPermissionRequestHandler((_w, what, done) => done(fine(what))); session.defaultSession.setPermissionCheckHandler((_w, what) => fine(what));
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1280, height: 800, minWidth: 360, minHeight: 560, backgroundColor: '#07061a', show: false, title: 'WarpStudy', webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false } });
  w.once('ready-to-show', () => w.show());
  w.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && k.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); } });
  // Links go to the player's own browser. Nothing but the game ever opens in this window.
  const out = (url) => { if (/^https:\/\//.test(url)) void shell.openExternal(url); };
  w.webContents.setWindowOpenHandler(({ url }) => { out(url); return { action: 'deny' }; }); w.webContents.on('will-navigate', (e) => { if (!e.url.startsWith('app://warpstudy/')) { e.preventDefault(); out(e.url); } });
  void w.loadURL(HOME);
});
app.on('window-all-closed', () => app.quit());
