'use strict';

const base = new URL(self.registration.scope);
const cachePrefix = 'corner-market:' + base.pathname + ':';
// Bump this when deploying a new set of app files.
const version = cachePrefix + '2';
const assetPaths = [
  'index.html', 'stocked-save.html', 'stockroom-save.html', 'style.css', 'game.js', 'sound.js', 'pwa.js',
  'manifest.webmanifest', 'app-icon-192.png', 'app-icon-512.png', 'corner-market-storefront.jpg',
  'corner-market-characters.png', 'portraits-v2.png', 'grocer-looks.png', 'filipino-grocer-looks.png',
  'supplier-portraits.png', 'supplier-tala-v2.png', 'supplier-belen-v2.png',
];
const assets = new Set(assetPaths.map(path => new URL(path, base).href));
const app = new URL('index.html', base).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll([...assets].map(url => new Request(url, {cache: 'reload'})))));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(cachePrefix) && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== base.origin) return;
  url.search = '';
  url.hash = '';
  const target = event.request.mode === 'navigate' && url.pathname === base.pathname ? app : url.href;
  if (!assets.has(target)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(target)) ?? fetch(event.request)));
});
