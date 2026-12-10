/* Service worker: permite abrir la app sin internet e instalarla en el computador. */
const C = 'mis-finanzas-v2';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    // Red primero (para recibir actualizaciones), caché si no hay internet.
    e.respondWith(fetch(req).then(r => {
      const cp = r.clone(); caches.open(C).then(c => c.put(req, cp)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
  } else if (u.hostname === 'www.gstatic.com') {
    // Librerías de Firebase: caché primero.
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)); return res;
    })));
  }
});
