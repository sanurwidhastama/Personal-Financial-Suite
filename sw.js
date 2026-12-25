const CACHE_NAME = 'san-solutions-v1';
const urlsToCache = [
  '/Personal-Financial-Suite/',
  '/Personal-Financial-Suite/index.html',
  '/Personal-Financial-Suite/manifest.json',
  '/Personal-Financial-Suite/favicon.svg',
  '/Personal-Financial-Suite/icon-192.png',
  '/Personal-Financial-Suite/icon-512.png'
];

// Install Service Worker & simpan cache awal
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// Bersihkan cache lama kalau ada update versi
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Ambil data dari jaringan dulu, kalau offline pakai cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});