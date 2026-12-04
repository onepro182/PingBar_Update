// PingBar Drop on your phone: the page works offline once it came in once. Transfers themselves always
// need the PC, but the app opens instantly and says so.
const CACHE = 'PingBar-drop-v2';
const FILES = ['./drop-phone.html', './manifest.json', './icon-192.png', './icon-512.png', './'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// network first (so a new phone page arrives at once), the cache only when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('./drop-phone.html'))));
});
