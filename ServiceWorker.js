const cacheName = 'manabi-no-machi';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    try {
      const response = await fetch(e.request, { cache: 'no-cache' });
      if (response.ok) { const cache = await caches.open(cacheName); cache.put(e.request, response.clone()); }
      return response;
    } catch (err) {
      const cached = await caches.match(e.request);
      if (cached) return cached;
      throw err;
    }
  })());
});
