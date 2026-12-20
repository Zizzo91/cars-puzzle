// Cars Puzzle — Service Worker per PWA offline
const CACHE = 'cars-puzzle-v1';

// File sempre presenti: se mancano, l'installazione non deve bloccare
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png'
];

// File opzionali: immagini e audio dell'utente. Vengono messi in cache solo se esistono.
const OPTIONAL = [
  './assets/img/level-1.png', './assets/img/level-1.jpg', './assets/img/level-1.webp',
  './assets/img/level-2.png', './assets/img/level-2.jpg', './assets/img/level-2.webp',
  './assets/img/level-3.png', './assets/img/level-3.jpg', './assets/img/level-3.webp',
  './assets/img/level-4.png', './assets/img/level-4.jpg', './assets/img/level-4.webp',
  './assets/img/level-5.png', './assets/img/level-5.jpg', './assets/img/level-5.webp',
  './assets/audio/ka-chow.mp3', './assets/audio/kachow.mp3',
  './assets/audio/cars.mp3', './assets/audio/vittoria.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      await Promise.all([
        ...CORE,
        ...OPTIONAL
      ].map(u => cache.add(new Request(u, {cache: 'reload'})).catch(() => null)));
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return; // non tocco Google Fonts e altri CDN

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE).then(c => c.put(event.request, clone)).catch(() => null);
        }
        return resp;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
