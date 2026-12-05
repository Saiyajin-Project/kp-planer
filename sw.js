// KP-Planer Service Worker.
// NETWORK FIRST: when online every file is fetched fresh, so new lectures/pictures/questions appear as soon as they are published;
// each successful response is cached, and when offline the cached copy is used.
// Paths are relative to the site folder, so it works on GitHub Pages (/repo-name/) and on the local helper alike.
const CACHE = 'kp-planer-v2';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

// Server-Routen (Abgleich, Inhalts-Route, PDFs) nie cachen; die Inhaltspakete unter data/content/ schon (offline lernen)
function noCache(path) {
  if (path.endsWith('.pdf')) return true;
  if (/\/(progress|hello)$/.test(path)) return true;
  return /\/content\//.test(path) && !/\/data\/content\//.test(path);
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;          // fonts, Eye sync: not cached
  if (noCache(url.pathname)) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
