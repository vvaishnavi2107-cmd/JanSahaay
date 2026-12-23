const CACHE_NAME = 'my-benefits-offline-v2';
const PRECACHE_URLS = ['/', '/index.html', '/splash-hands.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;

  let resolveBackground;
  const backgroundTask = new Promise((resolve) => {
    resolveBackground = resolve;
  });
  event.waitUntil(backgroundTask);

  event.respondWith(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        const cached = await cache.match(request);

        const networkPromise = fetch(request)
          .then((response) => {
            // Only cache full 200 OK basic responses (avoids TypeError on 206 audio range requests)
            if (response && response.status === 200 && response.type === 'basic') {
              return cache
                .put(request, response.clone())
                .catch(() => {})
                .then(() => response);
            }
            return response;
          })
          .catch(() => null);

        // Cache-first with background stale-while-revalidate refresh
        if (cached) {
          networkPromise.finally(resolveBackground);
          return cached;
        }

        const networkResponse = await networkPromise;
        resolveBackground();
        if (networkResponse) {
          return networkResponse;
        }

        // Offline fallback for page navigations
        if (request.mode === 'navigate') {
          return (
            (await cache.match('/index.html')) ||
            (await cache.match('/')) ||
            Response.error()
          );
        }

        return Response.error();
      })
      .catch(() => {
        resolveBackground();
        return Response.error();
      })
  );
});
