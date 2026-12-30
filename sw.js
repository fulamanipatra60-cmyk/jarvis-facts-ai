const CACHE_NAME = 'jarvis-facts-ai-v11';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './styles.css?v=11',
  './app.js',
  './app.js?v=11',
  './manifest.json',
  './icons/icon.svg',
  './data/daily_brief.json',
  './data/pending_comments.json',
  './data/channel_snapshot.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never intercept external API calls (Gemini / YouTube / Google OAuth / Fonts)
  if (url.origin !== location.origin) return;

  // Network-first for ALL app files so Android Chrome never mixes old HTML with new JS
  event.respondWith(
    fetch(req, { cache: 'no-store' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
