/* AchieMedia: offline copy of the pages and pictures. Videos always load from the network.
   Bump VERSION when the file list changes. */
'use strict';
const VERSION = 'achiemedia-v3';
const FILES = [
  "./",
  "index.html",
  "album.html",
  "start-project.html",
  "manifest.webmanifest",
  "css/theme.css",
  "css/wedding.css",
  "css/start-wedding.css",
  "js/theme.js",
  "js/pricing.js",
  "js/investment.js",
  "js/wedding.js",
  "js/albums.js",
  "js/start-project.js",
  "js/sw-register.js",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable.png",
  "assets/logos/am-icon.png",
  "assets/logos/am-row-gold.png",
  "assets/logos/am-stacked-black.png",
  "assets/logos/am-stacked-gold.png",
  "assets/covers/acrylic-2.jpg",
  "assets/covers/acrylic-3.jpg",
  "assets/covers/acrylic.jpg",
  "assets/covers/crystal-usb-2.jpg",
  "assets/covers/crystal-usb-3.jpg",
  "assets/covers/crystal-usb.jpg",
  "assets/covers/folio-2.jpg",
  "assets/covers/folio-3.jpg",
  "assets/covers/folio.jpg",
  "assets/covers/gift-set-2.jpg",
  "assets/covers/gift-set-3.jpg",
  "assets/covers/gift-set.jpg",
  "assets/covers/glass-2.jpg",
  "assets/covers/glass-3.jpg",
  "assets/covers/glass.jpg",
  "assets/covers/half-2.jpg",
  "assets/covers/half-3.jpg",
  "assets/covers/half.jpg",
  "assets/covers/leather-2.jpg",
  "assets/covers/leather-3.jpg",
  "assets/covers/leather.jpg",
  "assets/covers/linen-2.jpg",
  "assets/covers/linen-3.jpg",
  "assets/covers/linen.jpg",
  "assets/covers/photo-2.jpg",
  "assets/covers/photo-3.jpg",
  "assets/covers/photo-box-2.jpg",
  "assets/covers/photo-box-3.jpg",
  "assets/covers/photo-box.jpg",
  "assets/covers/photo.jpg",
  "assets/covers/usb-box-2.jpg",
  "assets/covers/usb-box-3.jpg",
  "assets/covers/usb-box.jpg",
  "assets/covers/velvet-2.jpg",
  "assets/covers/velvet-3.jpg",
  "assets/covers/velvet.jpg",
  "assets/covers/window-2.jpg",
  "assets/covers/window-3.jpg",
  "assets/covers/window.jpg",
  "assets/covers/wooden-usb-2.jpg",
  "assets/covers/wooden-usb.jpg",
  "assets/site/confetti-soft.jpg",
  "assets/site/dance-soft.jpg",
  "assets/site/rings-soft.jpg",
  "assets/site/vows-soft.jpg",
  "assets/achie/portrait.jpg",
  "assets/stills/venue.jpg",
  "assets/stills/father.jpg",
  "assets/hero/hero-occasions.jpg"
];

self.addEventListener('install', (event) => {
  // One missing file must not stop the install.
  event.waitUntil(caches.open(VERSION)
    .then((cache) => Promise.allSettled(FILES.map((file) => cache.add(file))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

/* Network first, so new prices and wording show at once; the saved copy is for offline. */
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  event.respondWith(fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(VERSION).then((cache) => cache.put(request, copy)));
    }
    return response;
  }).catch(async () => {
    const saved = await caches.match(request, { ignoreSearch: request.mode !== 'navigate' });
    if (saved) return saved;
    if (request.mode === 'navigate') {
      // Pages like album.html?type=velvet share one saved file.
      return (await caches.match(request, { ignoreSearch: true })) || caches.match('index.html');
    }
    return Response.error();
  }));
});
