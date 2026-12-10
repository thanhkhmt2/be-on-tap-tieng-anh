// Bé ôn tập – offline cache.
// Lessons (lessons/*.json, images) are fetched fresh when online, cached copy when offline.
// The app page itself is also fetched fresh when online. Icons and fonts come from cache.
const CACHE = 'be-on-tap-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'lessons/index.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (req, res) => {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
  }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isLesson = sameOrigin && url.pathname.includes('/lessons/');

  if (isLesson || (sameOrigin && req.mode === 'navigate')) {
    // network first, so new lessons and app updates show up right away
    e.respondWith(fetch(req).then(r => put(req, r)).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  if (sameOrigin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // cache first, refresh in background
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req).then(r => put(req, r)).catch(() => hit);
      return hit || net;
    }));
  }
});
