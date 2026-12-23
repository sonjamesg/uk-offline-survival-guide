// Prefer fresh HTML on connected visits. Workbox keeps the offline shell
// and content-hashed assets, including the maps, available across updates.
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.mode !== "navigate" || request.method !== "GET" || !self.navigator.onLine) return;
  const url = new URL(request.url);
  const scope = self.registration.scope;
  if (!url.href.startsWith(scope)) return;
  const path = url.href.slice(scope.length).split(/[?#]/)[0];
  if (path.startsWith("downloads/") || (/\.[^/]+$/.test(path) && !path.endsWith(".html"))) return;
  event.stopImmediatePropagation();
  event.respondWith((async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(request, {cache:"no-store", signal:controller.signal});
      if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
        const html = await response.clone().text();
        if (html.includes('id="root"') && html.includes('type="module"')) return response;
      }
    } catch {
      // Unreachable server, captive portal or a slow connection.
    } finally {
      clearTimeout(timer);
    }
    return await caches.match(new URL("index.html", scope).href, {ignoreSearch:true})
      || fetch(request);
  })());
});
