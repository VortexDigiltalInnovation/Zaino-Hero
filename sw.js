/* Zaino Hero — service worker (offline).
   La versione è in version.js (unica fonte). */
importScripts('./version.js');
const VERSION = (typeof SW_CACHE_NAME !== 'undefined' ? SW_CACHE_NAME : 'zaino-hero-v66');
const ASSETS = ['./index.html', './art-leggendarie.js', './art-animali.js', './art-natale2.js', './art-spazio-cibo.js', './art-sport-magia.js', './art-mezzi-natura-mare.js', './art-natale.js', './styles.css?v=' + (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '66'), './app.js?v=' + (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '66'), './version.js', './art-natale.js', './manifest.json',
  './bg/eroe-mago.webp', './bg/leg-mago.webp', './bg/leg-guerriero.webp', './bg/leg-inventore.webp', './bg/leg-esploratore.webp', './bg/leg-studioso.webp', './bg/leg-maga.webp', './bg/leg-guerriera.webp', './bg/leg-inventrice.webp', './bg/leg-esploratrice.webp', './bg/leg-sognatrice.webp', './bg/eroe-guerriero.webp', './bg/eroe-ingegnere.webp', './bg/eroe-esploratore.webp', './bg/eroe-astro.webp', './bg/eroe-maga.webp', './bg/eroe-guerriera.webp', './bg/eroe-ingegnera.webp', './bg/eroe-studiosa.webp', './bg/eroe-sognatrice.webp',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.ico'];
const VENDOR = ['zxing-reader.iife.js', 'zxing_reader.wasm', 'tesseract.min.js', 'tesseract-worker.min.js',
  'tesseract-core-simd-lstm.wasm.js', 'tesseract-core-lstm.wasm.js', 'ita.traineddata'];
const isVendor = (u) => VENDOR.some((v) => new URL(u).pathname.endsWith('/' + v));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => Promise.all(ASSETS.map((u) => fetch(u, { cache: 'reload' }).then((r) => { if (r.ok) return c.put(u, r); }).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => {
  if (e.data !== 'warm-vendor') return;
  e.waitUntil(caches.open(VERSION).then((c) => Promise.allSettled(VENDOR.map(async (v) => {
    const u = new URL('./' + v, self.registration.scope).href;
    if (await c.match(u)) return;
    const res = await fetch(u); if (res.ok) await c.put(u, res);
  }))));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (isVendor(req.url)) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
