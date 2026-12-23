const CACHE_NAME = 'my-benefits-offline-v3';
const PRECACHE_URLS = ['/', '/index.html', '/splash-hands.png'];
const DEV_PATH_PREFIXES = ['/@', '/src/', '/node_modules/'];
const FRESH_PATHS = new Set(['/', '/index.html', '/splash-hands.png', '/manifest.json']);

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          PRECACHE_URLS.map((url) =>
            fetch(url, {cache: 'no-cache'})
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
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const {request} = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;
  if (DEV_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) return;

  // Network-first so fresh builds and replaced artwork appear immediately when online,
  // falling back cleanly to the offline cache when disconnected.
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const fetchInit =
        request.mode === 'navigate' || FRESH_PATHS.has(url.pathname)
          ? {cache: 'no-cache'}
          : undefined;

      try {
        const networkResponse = await fetch(request, fetchInit);
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          cache.put(request, networkResponse.clone()).catch(() => {});
        }
        return networkResponse;
      } catch {
        const cached = await cache.match(request, {ignoreSearch: true});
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
