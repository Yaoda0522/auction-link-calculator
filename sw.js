/*
  sw.js = the "service worker": a small helper the browser runs in the background.
  Its only job here: keep a copy of the app on the phone so it opens with NO internet
  (handy in a warehouse with bad signal).

  How it works:
    - With internet: always fetch the newest version (so updates show up right away),
      and quietly save a fresh copy.
    - Without internet: use the saved copy.
*/

// Change this name when you add or rename files, so old copies get cleaned up.
const CACHE = "auction-calc-v3";

const FILES = [
  "./",
  "./index.html",
  "./privacy.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
];

// First visit: save all the files.
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

// New version: throw away old saved copies.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// Every request: try the internet first, fall back to the saved copy.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
