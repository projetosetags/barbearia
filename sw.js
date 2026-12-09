const CACHE = 'leandro-david-v93';
const SCOPE = new URL(self.registration.scope);
const OFFLINE = new URL('offline.html', SCOPE).href;
const PUBLIC_ASSETS = new Set([
  'novo-style.css', 'services.css', 'client-brand.css', 'icons.js', 'icone-cliente.svg', 'icone-admin.svg', 'icone-cliente.png', 'icone-admin.png', 'leandro-david-atualizado.jpg',
  'config.js', 'firebase-config.js', 'firebase-app.js', 'assets/leandro-david.jpg',
  'manifest.json', 'apple-touch-icon.png', 'barbearia-icon-192.jpg',
  'barbearia-icon-512.jpg', 'qr-cliente.svg',
].map(path => new URL(path, SCOPE).pathname));
const CLIENT = new Set([SCOPE.pathname, new URL('index.html', SCOPE).pathname]);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(OFFLINE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('leandro-david-') && key !== CACHE)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin) return;
  if (request.mode === 'navigate') {
    if (!CLIENT.has(url.pathname)) return;
    event.respondWith(fetch(request).catch(() =>
      caches.match(OFFLINE, {cacheName: CACHE}).then(response => response || Response.error())
    ));
    return;
  }
  if (!PUBLIC_ASSETS.has(url.pathname)) return;
  const pending = fetch(request).then(async response => {
    if (response.ok && !response.redirected) {
      try {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      } catch (_) { /* No cache space: keep the network response usable. */ }
    }
    return response;
  });
  event.respondWith(pending.catch(() =>
    caches.match(request, {cacheName: CACHE}).then(response => response || Response.error())
  ));
});
