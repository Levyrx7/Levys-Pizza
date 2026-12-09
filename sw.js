/* Guarda la app en el teléfono para que abra sin internet (GitHub Pages u otro sitio con https). */
const CACHE = 'levys-plan-e8e84d607d';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './firebase.js', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(k => k.startsWith('levys-plan-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const pedido = event.request;
  if (pedido.method !== 'GET') return;
  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return;
  if (pedido.mode === 'navigate') {
    // Primero la red, para recibir la versión nueva; sin internet, la copia guardada.
    event.respondWith(
      fetch(pedido)
        .then(resp => { const copia = resp.clone(); caches.open(CACHE).then(c => c.put('./index.html', copia)); return resp; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(caches.match(pedido, { ignoreSearch: true }).then(guardado => guardado || fetch(pedido)));
});
