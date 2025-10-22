
const CACHE = 'trip-planner-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-1024.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE && caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  e.respondWith(
    caches.match(req).then(cacheRes => cacheRes || fetch(req).then(netRes => {
      // Optionally cache new GET requests
      if (req.method === 'GET' && netRes.ok) {
        const clone = netRes.clone();
        caches.open(CACHE).then(c => c.put(req, clone)).catch(()=>{});
      }
      return netRes;
    }).catch(() => caches.match('./index.html')))
  );
});
