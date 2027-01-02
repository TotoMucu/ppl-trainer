// Bei jeder neuen Version VERSION erhöhen, dann bekommen die iPhones den Update-Hinweis.
const VERSION = 'ppl-v21';
const SHELL = ['./', './index.html', './manifest.webmanifest', './anleitung.pdf', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); })))));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); if (e.data === 'ver' && e.source) e.source.postMessage({ ver: VERSION }); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'ppl-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Schriften von Google: einmal laden, danach aus dem Speicher (auch offline)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('ppl-fonts').then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // App-Dateien: zuerst aus dem Speicher, damit die App offline startet
  // Seitenaufrufe der App selbst aus dem Speicher; andere Dateien wie das PDF normal liefern
  if (req.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
    e.respondWith(caches.match('./index.html').then(hit => hit || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
