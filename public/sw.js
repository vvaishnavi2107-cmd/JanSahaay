const CACHE_NAME = 'my-benefits-offline-v13';
const PRECACHE_URLS = ['/', '/index.html', '/splash-hands.png'];
const DEV_PATH_PREFIXES = ['/@', '/src/', '/node_modules/'];
const FRESH_PATHS = new Set(['/', '/index.html', '/splash-hands.png', '/manifest.json']);

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_URLS.map((url) =>
          fetch(url, {cache: 'no-store'})
            .then((res) => {
              if (res && res.status === 200 && res.type === 'basic') {
                return cache.put(url, res);
              }
              return undefined;
            })
            .catch(() => undefined)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const oldKeys = keys.filter((key) => key !== CACHE_NAME);
      await Promise.all(oldKeys.map((key) => caches.delete(key)));
      await self.clients.claim();

      // Rescue tabs that were stuck on an older cache-first service worker by reloading once.
      if (oldKeys.length > 0) {
        const clients = await self.clients.matchAll({type: 'window'});
        await Promise.all(
          clients.map((client) =>
            'navigate' in client ? client.navigate(client.url).catch(() => undefined) : undefined
          )
        );
      }
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const {request} = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;
  if (DEV_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const fetchInit =
        request.mode === 'navigate' || FRESH_PATHS.has(url.pathname)
          ? {cache: 'no-store'}
          : undefined;

      try {
        const networkResponse = await fetch(request, fetchInit);
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const cacheKey = FRESH_PATHS.has(url.pathname) ? url.pathname : request;
          cache.put(cacheKey, networkResponse.clone()).catch(() => {});
        }
        return networkResponse;
      } catch {
        const cached =
          (await cache.match(request, {ignoreSearch: true})) ||
          (await cache.match(url.pathname));
        if (cached) return cached;

        if (request.mode === 'navigate') {
          return (
            (await cache.match('/index.html')) ||
            (await cache.match('/')) ||
            Response.error()
          );
        }

        return Response.error();
      }
    })
  );
});
