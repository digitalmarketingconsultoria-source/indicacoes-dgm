/* Plataforma de Indicações DGM · guarda as telas para abrir rápido; os dados vêm sempre do servidor */
var CACHE = 'indicacoes-dgm-v4';
var ARQUIVOS = ['parceiro.html', 'consultor.html', 'index.html', 'privacidade.html', 'qrcode.min.js', 'logo.png', 'icon-192.png', 'icon-512.png', 'manifest-parceiro.webmanifest', 'manifest-consultor.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
