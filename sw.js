// Service worker de Agenda Escolar.
// Hoy: hace la app instalable y abre una copia de la pantalla si no hay internet.
// Más adelante: acá se van a recibir las notificaciones push.
const CACHE = 'agenda-escolar-shell-v1';
const SHELL = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Solo se toca lo propio del sitio. Datos, cuentas, fotos y librerías externas van directo a internet.
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // La pantalla principal: primero internet (así siempre ves la última versión) y, si falla, la copia.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./', copy));
        return res;
      }).catch(() => caches.match('./'))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
