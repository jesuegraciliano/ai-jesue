// AI Jesué — service worker v3: a página (index.html) é sempre buscada
// nova na rede, para quem já visitou não ficar preso numa versão antiga
// em cache no Safari/iPhone. Vídeo e demais arquivos não são interceptados.
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(nomes.map(function (nome) { return caches.delete(nome); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var ehPagina = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("index.html");
  if (!ehPagina) return;
  url.searchParams.set("_v", Date.now().toString());
  event.respondWith(
    fetch(url.toString(), { cache: "no-store", credentials: "same-origin" }).catch(function () {
      return fetch(req);
    })
  );
});
