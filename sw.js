/* Plataforma de Indicações DGM · guarda as telas para abrir rápido; os dados vêm sempre do servidor */
var CACHE = 'indicacoes-dgm-v7';
var ARQUIVOS = ['parceiro.html', 'consultor.html', 'index.html', 'privacidade.html', 'qrcode.min.js', 'logo.png', 'icon-192.png', 'icon-512.png', 'manifest-parceiro.webmanifest', 'manifest-consultor.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
/* Avisos no celular: mensagens do Firebase Cloud Messaging */
self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || j.notification || j; } catch (x) { d = { corpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || d.title || 'Indique DGM', {
    body: d.corpo || d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || undefined, renotify: !!d.tag, data: { link: d.link || 'consultor.html' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var link = (e.notification.data && e.notification.data.link) || 'consultor.html';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if (cs[i].url.indexOf('consultor.html') >= 0 && 'focus' in cs[i]) return cs[i].focus(); }
    return clients.openWindow(link);
  }));
});
