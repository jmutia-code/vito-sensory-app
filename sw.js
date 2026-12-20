/* =========================================================
   Vito Sensory App — Offline-First Service Worker
   Uses strictly relative './' paths so precaching, offline
   launches, and updates work at any GitHub Pages subpath.
   ========================================================= */

const CACHE_PREFIX = 'vito-sensory-';
const CACHE_NAME = `${CACHE_PREFIX}v1.4.0`;

// Complete app shell precached on install for 100% offline use
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-maskable.svg'
];

/* ---------------------------------------------------------
   Install: precache all essential files atomically
   --------------------------------------------------------- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
});

/* ---------------------------------------------------------
   Activate: purge outdated caches & claim active clients
   --------------------------------------------------------- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

/* ---------------------------------------------------------
   Message: allow the UI toast to activate a new version
   --------------------------------------------------------- */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ---------------------------------------------------------
   Fetch: serve cached app shell immediately offline-first
   --------------------------------------------------------- */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle same-origin GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests (launches & reloads)
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html', { ignoreSearch: true }).then((cachedPage) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.type === 'basic') {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
            }
            return response;
          })
          .catch(() => cachedPage);

        // Serve cached shell instantly for reliable offline/flaky-network starts
        return cachedPage || networkFetch;
      })
    );
    return;
  }

  // Static app assets: cache-first with safe runtime caching
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cachedAsset) => {
      if (cachedAsset) {
        return cachedAsset;
      }
      return fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
