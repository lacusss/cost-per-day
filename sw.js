const CACHE_PREFIX = `cost-per-day:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v3`;
const scope = new URL(self.registration.scope);
const scopedUrl = (path) => new URL(path, scope).href;
const indexUrl = scopedUrl('index.html');

const networkFirstUrls = new Set([
  indexUrl,
  scopedUrl('style.css'),
  scopedUrl('app.js'),
  scopedUrl('manifest.webmanifest'),
]);

const cacheFirstUrls = new Set([
  scopedUrl('assets/hero.jpg'),
  scopedUrl('icons/icon-192.png'),
  scopedUrl('icons/icon-512.png'),
  scopedUrl('icons/icon-maskable-512.png'),
  scopedUrl('icons/apple-touch-icon.png'),
  scopedUrl('icons/favicon-64.png'),
]);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = [...networkFirstUrls, ...cacheFirstUrls].map(
      (url) => new Request(url, { cache: 'reload' }),
    );
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;

  url.search = '';
  const cacheKey = url.href === scope.href ? indexUrl : url.href;
  if (networkFirstUrls.has(cacheKey)) {
    event.respondWith(networkFirst(request, cacheKey));
  } else if (cacheFirstUrls.has(cacheKey)) {
    event.respondWith(cacheFirst(request, cacheKey));
  }
});

async function networkFirst(request, cacheKey) {
  const cache = await caches.open(CACHE_NAME);
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
  } catch {
    return (await cache.match(cacheKey, { ignoreSearch: true })) || Response.error();
  }

  if (response.ok) {
    await saveResponse(cache, cacheKey, response);
    return response;
  }

  return (await cache.match(cacheKey, { ignoreSearch: true })) || response;
}

async function cacheFirst(request, cacheKey) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(cacheKey, { ignoreSearch: true });
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) await saveResponse(cache, cacheKey, response);
  return response;
}

async function saveResponse(cache, cacheKey, response) {
  if (response.type !== 'basic' || new URL(response.url).origin !== scope.origin) return;

  try {
    await cache.put(cacheKey, response.clone());
  } catch {
    // A failed cache write should not prevent the online response from loading.
  }
}
