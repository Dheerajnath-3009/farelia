// Keeps a full copy of the app on the phone so it opens without internet.
// VERSION and FILES are written by tools/stamp.mjs. Run it after every change.
const VERSION = '048fabdf3a';
const FILES = ["./","index.html","manifest.webmanifest","css/app.css","js/app.js","js/art.js","js/chess.js","js/crossword.js","js/data.js","js/decks.js","js/do.js","js/games.js","js/how.js","js/jigsaw.js","js/jokes.js","js/more.js","js/pages.js","js/play.js","js/shell.js","js/store.js","js/sudoku.js","fonts/figtree-ext.woff2","fonts/figtree.woff2","fonts/yeseva-ext.woff2","fonts/yeseva.woff2","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
const NAME = 'farelia-' + VERSION;

self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('farelia-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request)));
});
