const CACHE_NAME = 'forcepsguide-v2';
const ASSETS = [
  './',
  'index.html',
  'eruption.js',
  'anesthesia.js',
  'endo.js',
  'manifest.json'
];

// Install event: cache core assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event: cleanup old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch event: Network-first falling back to cache for HTML, Cache-first for images
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Strategy for images: Cache First
  if (event.request.destination === 'image' || url.href.includes('springernature.com')) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        
        return fetch(event.request).then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return networkResponse;
        }).catch(() => {
          // Fallback if network fails and not in cache
          return caches.match('https://img.icons8.com/color/512/tooth.png');
        });
      })
    );
  } else {
    // Strategy for other assets: Cache First, fallback to Network
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});