// The site used to be a Flutter app, which installed an offline cache
// (service worker) under this name in visitors' browsers. This replacement
// clears that cache, removes itself and reloads open tabs, so returning
// visitors get the current site. Safe to delete once old visitors have
// been back (a few months after the switch to HTML).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
