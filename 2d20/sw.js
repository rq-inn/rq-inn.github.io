const CACHE_NAME = 'challenger-2d20-v13';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './sheets/p40.jpg', './sheets/p41.jpg', './sheets/p42.jpg', './sheets/p43.jpg', './sheets/p44.jpg', './sheets/p45.jpg', './sheets/p46.jpg', './sheets/p47.jpg', './summary-r58.pdf', './emblem-tos.png', './emblem-snw.png', './emblem-tng.png', './emblem-ds9.png', './emblem-voy.png', './emblem-low.png', './emblem-pic.png', './Antonio-Regular.woff2', './Antonio-Bold.woff2', './Antonio-OFL.txt'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('challenger-2d20-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
      return response;
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match('./'))));
  } else {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
      return response;
    })));
  }
});
