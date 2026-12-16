/* Cole Tycoon: service worker para jugar sin conexión.
   Cambia VERSION cada vez que se publique una versión nueva del juego. */
const VERSION = 'cole-2026-12-16-pc-barra-arriba';
const CORE = [
  './img/insp.webp',
  './img/coc.webp',
  './img/coc2.webp',
  './img/limp.webp',
  './img/limp2.webp',
  './img/rel.webp',
  './img/com.webp',
  './img/famw.webp',
  './img/famp.webp',
  './img/faml.webp',
  './img/consf.webp',
  './img/conc.webp',
  './img/edu.webp',
  './img/anpa.webp',
  './img/pili.webp',
  './img/cond.webp',
  './img/moni.webp',
  './img/prac.webp',
  './img/aluinf.webp',
  './img/alu2.webp',
  './img/alu6.webp',
  './img/claus.webp',
  './img/fig-i3.webp',
  './img/fig-i4.webp',
  './img/fig-i5.webp',
  './img/fig-p1.webp',
  './img/fig-p2.webp',
  './img/fig-p3.webp',
  './img/fig-p4.webp',
  './img/fig-p5.webp',
  './img/fig-p6.webp',
  './img/fig-ef.webp',
  './img/fig-ing.webp',
  './img/fig-mus.webp',
  './img/fig-ori.webp',
  './img/fig-pt.webp',
  './img/fig-rel.webp',
  './img/fig-dir.webp',
  './img/fig-cons.webp',
  './img/fig-coc.webp',
  './img/fig-coc2.webp',
  './img/fig-limp.webp',
  './img/fig-limp2.webp',
  './img/kids-12.webp',
  './img/kids-34.webp',
  './img/kids-inf.webp',
  './img/kids-56.webp',
  './img/room-bib.webp',
  './img/room-coc.webp',
  './img/ext-patiofondo.webp',
  './img/ext-calle.webp',
  './img/room-ing.webp',
  './img/room-mus.webp',
  './img/room-pt.webp',
  './img/room-ori.webp',
  './img/room-tic.webp',
  './img/room-wc.webp',
  './img/room-cons.webp',
  './img/room-gym.webp',
  './img/room-arq.webp',
  './img/room-alm.webp',
  './img/room-cal.webp',
  './img/room-com.webp',
  './img/room-dir.webp',
  './img/room-prof.webp',
  './img/ext-montes.webp',
  './img/ext-aspa.webp',
  './img/ext-colina.webp',
  './img/ext-aldea.webp',
  './img/ext-tejado.webp',
  './img/ext-tejado-gym.webp',
  './img/ext-granito.webp',
  './img/ext-subsuelo.webp',
  './img/ext-arbol.webp',
  './img/ext-bus.webp',
  './img/ext-patio.webp',
  './img/ext-nubes.webp',
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  "./img/cons.webp",
  "./img/dir.webp",
  "./img/ef.webp",
  "./img/i3.webp",
  "./img/i4.webp",
  "./img/i5.webp",
  "./img/ing.webp",
  "./img/mus.webp",
  "./img/ori.webp",
  "./img/p1.webp",
  "./img/p2.webp",
  "./img/p3.webp",
  "./img/p4.webp",
  "./img/p5.webp",
  "./img/p6.webp",
  "./img/pt.webp",
  "./img/room-aula.webp",
  "./img/room-inf.webp"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Página del juego: primero la red (para recibir novedades), si no hay conexión, la copia guardada.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r;
    }).catch(() => caches.match('./index.html', {ignoreSearch: true})));
    return;
  }
  // Fuentes de Google y archivos del juego: copia guardada y se refresca por detrás.
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
