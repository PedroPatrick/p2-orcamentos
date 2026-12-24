// Service worker: guarda o aplicativo no aparelho para funcionar sem internet.
// A cada nova versão do app, mude VERSION aqui e APP_VER no index.html.
const VERSION = '1.7.0';
const CACHE = 'orc-p2-' + VERSION;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'jspdf.umd.min.js',
  'fonts/fonts.css',
  'fonts/barlow-latin-400-normal.woff2',
  'fonts/barlow-latin-500-normal.woff2',
  'fonts/barlow-latin-600-normal.woff2',
  'fonts/barlow-condensed-latin-500-normal.woff2',
  'fonts/barlow-condensed-latin-600-normal.woff2',
  'fonts/barlow-condensed-latin-700-normal.woff2',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/logo-app.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('orc-p2-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// O app pede para trocar de versão quando a pessoa toca em "Atualizar agora"
self.addEventListener('message', (e) => {
  if (e.data === 'skip') self.skipWaiting();
});

// Primeiro o que está guardado no aparelho; a internet só é usada para o que não estiver
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then((r) => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
