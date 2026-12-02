const CACHE_NAME = 'ar-portfolio-v54-hero-carousel-orbit-tune';
const STATIC_ASSETS = [
  '/images/profile.jpg',
];

const IMMUTABLE_ASSET_PATTERN = /\.(?:png|jpe?g|webp|svg|woff2)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  const acceptHeader = event.request.headers.get('accept') || '';

  if (
    event.request.mode === 'navigate' ||
    acceptHeader.includes('text/html') ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/_next/data') ||
    url.searchParams.has('_rsc') ||
    url.search.includes('_rsc')
  ) {
    return;
  }

  const isImmutableMedia =
    url.pathname.startsWith('/images/') ||
    IMMUTABLE_ASSET_PATTERN.test(url.pathname);

  if (!isImmutableMedia) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkPromise = fetch(event.request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkPromise;
    })
  );
});
