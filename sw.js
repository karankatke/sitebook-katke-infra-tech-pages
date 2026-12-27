/* Sitebook update helper.
 * Network-first for page navigations so the installed app never boots from a
 * stale cached index.html. Nothing else is cached, so hashed assets always
 * load normally from GitHub Pages.
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-store" }).catch(async () => {
        const cached = await caches.match(request);
        return cached || Response.error();
      }),
    );
  }
});
