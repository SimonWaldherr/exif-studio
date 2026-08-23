const CACHE_NAME = 'exif-studio-v2.1.2';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=2.1.2',
  './app.js?v=2.1.2',
  './icon.svg',
  './manifest.webmanifest'
];
const LIBRARIES = [
  'https://cdn.jsdelivr.net/npm/exifreader@4.15.0/dist/exif-reader.min.js',
  'https://cdn.jsdelivr.net/npm/piexifjs@1.0.6/piexif.min.js',
  'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',
  'https://cdn.jsdelivr.net/npm/qrcode@1.5.4/build/qrcode.min.js',
  'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js',
  'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css'
];
const CACHEABLE_HOSTS = new Set(['cdn.jsdelivr.net', 'unpkg.com']);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // Library caching is best-effort so a transient CDN outage never prevents installation.
    await Promise.allSettled(LIBRARIES.map((asset) => cache.add(asset)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith('exif-studio-') && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cacheFirstWithRefresh(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) {
    fetch(request).then((response) => {
      if (response.ok) cache.put(request, response.clone());
    }).catch(() => {});
    return cached;
  }
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.match('./index.html')) || Response.error()));
    return;
  }

  // Map data is deliberately never cached: map display is optional and should not
  // make the local PWA cache a long-lived trail of viewed places.
  if (url.hostname === 'demotiles.maplibre.org' || url.hostname === 'tile.openstreetmap.org') return;

  if (url.origin === self.location.origin || CACHEABLE_HOSTS.has(url.hostname)) {
    event.respondWith(cacheFirstWithRefresh(request).catch(async () => (await caches.match(request)) || Response.error()));
  }
});
