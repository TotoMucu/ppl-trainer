// Bei jeder neuen Version VERSION erhöhen, dann bekommen die iPhones den Update-Hinweis.
const VERSION = 'ppl-v24';
const SHELL = ['./', './index.html', './app.js', './fonts/BarlowCondensed-600-latin-ext.woff2', './fonts/BarlowCondensed-600-latin.woff2', './fonts/BarlowCondensed-700-latin-ext.woff2', './fonts/BarlowCondensed-700-latin.woff2', './fonts/BarlowCondensed-800-latin-ext.woff2', './fonts/BarlowCondensed-800-latin.woff2', './fonts/Inter-400-latin-ext.woff2', './fonts/Inter-400-latin.woff2', './fonts/Inter-500-latin-ext.woff2', './fonts/Inter-500-latin.woff2', './fonts/Inter-600-latin-ext.woff2', './fonts/Inter-600-latin.woff2', './fonts/Inter-700-latin-ext.woff2', './fonts/Inter-700-latin.woff2', './fonts/fonts.css', './manifest.webmanifest', './anleitung.pdf', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); })))));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); if (e.data === 'ver' && e.source) e.source.postMessage({ ver: VERSION }); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // App-Dateien: zuerst aus dem Speicher, damit die App offline startet
  // Seitenaufrufe der App selbst aus dem Speicher; andere Dateien wie das PDF normal liefern
  if (req.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
    e.respondWith(caches.match('./index.html').then(hit => hit || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
