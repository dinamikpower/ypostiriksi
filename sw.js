const C = 'ypostiriksi-v86', TILES = 'ypo-tiles';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons.js', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './lib/leaflet.js', './lib/leaflet.css', './qr.js','./i18n.js','./ref.js','./abbr.js','./abbr2.js'];
const TILE_HOSTS = /arcgisonline\.com|opentopomap\.org/;

self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  // keep the map tiles cache across app updates
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== TILES).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  // map tiles: cache first, so areas you have seen or downloaded work without signal
  if (TILE_HOSTS.test(url)) {
    e.respondWith(caches.open(TILES).then(c => c.match(url).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(url, r.clone()); return r; }).catch(() => new Response('', { status: 504 })))));
    return;
  }
  // app files: network first so updates arrive, cache when offline
  // (gives up on the network after 4 s with weak signal and uses the saved copy)
  const net = fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; });
  const saved = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'));
  e.respondWith(new Promise(res => {
    let done = false; const fin = r => { if (!done && r) { done = true; res(r); } };
    const t = setTimeout(() => saved().then(r => r ? fin(r) : net.then(fin)), 4000);
    net.then(r => { clearTimeout(t); fin(r); }).catch(() => { clearTimeout(t); saved().then(r => fin(r || Response.error())); });
  }));
});
