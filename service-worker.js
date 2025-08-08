
self.addEventListener('install', e => {
  e.waitUntil(caches.open('noir-3d').then(cache => cache.addAll([
    './', './index.html', './style.css', './main.js'
  ])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});
