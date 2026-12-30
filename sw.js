// KP-Planer Service Worker.
// NETWORK FIRST: when online every file is fetched fresh, so new lectures/pictures/questions appear as soon as they are published;
// each successful response is cached, and when offline the cached copy is used.
// Paths are relative to the site folder, so it works on GitHub Pages (/repo-name/) and on the local helper alike.
const CACHE = 'kp-planer-v2';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './data/library.js', './data/curriculum.js', './data/tips.js', './data/vorlagen.js', './data/content/manifest.js'];
let langsamBis = 0;   // Netz hing gerade: bis dahin sofort die gespeicherte Kopie nehmen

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
  const netz = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  const kopie = () => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
  // hängendes Netz: nach 4 s die gespeicherte Kopie; ohne Kopie weiter auf das Netz warten
  const spaet = new Promise(ok => setTimeout(ok, Date.now() < langsamBis ? 0 : 4000)).then(kopie)
    .then(r => { if (r) langsamBis = Math.max(langsamBis, Date.now() + 60000); return r || netz; });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith(Promise.race([netz, spaet]).catch(() => kopie().then(r => r || Response.error())));
});
