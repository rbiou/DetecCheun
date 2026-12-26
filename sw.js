/* DetecCheun — Service Worker PWA (chemins relatifs, GitHub Pages ready) */
'use strict';

const CACHE_NAME = 'deteccheun-shell-v1';
const TILE_CACHE = 'deteccheun-tiles-v1';
const MAX_TILE_ENTRIES = 250;

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

const CACHEABLE_MEDIA_HOSTS = new Set([
  'data.geopf.fr',
  'upload.wikimedia.org',
  'thumb.wikimedia.org'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== TILE_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

async function trimCacheFIFO(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const overflow = keys.length - maxEntries;
  if (overflow > 0) {
    for (let i = 0; i < overflow; i += 1) {
      await cache.delete(keys[i]);
    }
  }
}

async function handleMediaRequest(request) {
  const cache = await caches.open(TILE_CACHE);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
      try {
        await cache.put(request, response.clone());
        trimCacheFIFO(TILE_CACHE, MAX_TILE_ENTRIES).catch(() => {});
      } catch (_err) {
        /* Quota stockage éventuel */
      }
    }
    return response;
  } catch (_err) {
    if (cached) return cached;
    throw _err;
  }
}

async function handleShellRequest(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (_err) {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallback = await caches.match('./index.html');
      if (fallback) return fallback;
    }
    throw _err;
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_err) {
    return;
  }

  if (CACHEABLE_MEDIA_HOSTS.has(url.hostname)) {
    event.respondWith(handleMediaRequest(req));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(handleShellRequest(req));
  }
});
