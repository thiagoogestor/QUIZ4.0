// QuizVerso — service worker do PWA instalável (30/12/2026).
//
// Fonte editável: o build (tools/build.mjs) carimba a versão da
// leva neste arquivo e gera o sw.js da raiz. Não editar o sw.js
// gerado na mão.
//
// Estratégia de atualização segura (jogador nunca preso em versão velha):
// - Navegação (abrir o jogo, inclusive pelo ícone instalado): rede
//   primeiro. Com internet, sempre entra a versão mais nova publicada;
//   sem internet, abre a cópia guardada (o link ?sala=CÓDIGO continua
//   funcionando porque a busca no cache ignora a query).
// - Arquivos do jogo com selo de versão (?v=...): cache primeiro —
//   são imutáveis por versão; versão nova tem URL nova e baixa da rede.
// - Demais arquivos próprios (artes, manifesto, ícones): cache com
//   atualização em segundo plano.
// - Nada de outro domínio entra no cache: Firebase, Google Analytics,
//   fontes e imagens externas vão sempre para a rede, como antes.
// - Ao ativar uma versão nova, os caches das versões antigas são
//   apagados. Quem está no meio de uma partida não é recarregado à
//   força: a versão nova vale na próxima abertura do jogo.

const VERSION = "__QV_VERSION__";
const CACHE = "quizverso-" + VERSION;
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/tailwind.css?v=" + VERSION,
  "./assets/app.css?v=" + VERSION,
  "./assets/data-quizzes.js?v=" + VERSION,
  "./assets/app.js?v=" + VERSION,
  "./assets/icon-192.svg",
  "./assets/icon-512.svg",
  "./assets/icon-maskable-512.svg",
  "./assets/apple-touch-icon.svg",
  "./assets/emblema-quizverso.svg",
  "./assets/logo-quizverso.svg",
  "./assets/hero-horizonte.svg",
  "./assets/arena-horizonte.svg",
  "./assets/treino-horizonte.svg",
  "./assets/maratona-horizonte.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("quizverso-") && key !== CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // rede, como antes
  if (url.pathname.endsWith("/sw.js")) return; // o navegador cuida dele

  // Abrir o jogo: rede primeiro, cópia guardada só sem internet.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() =>
          caches
            .match("./index.html", { ignoreSearch: true })
            .then((cached) => cached || caches.match("./", { ignoreSearch: true }))
        )
    );
    return;
  }

  // Arquivo com selo de versão: imutável, cache primeiro.
  if (url.searchParams.has("v")) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
            return response;
          })
      )
    );
    return;
  }

  // Restante do próprio jogo: cache com atualização em segundo plano.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
