const CACHE_NAME = "aesgym-v1";

self.addEventListener("install", (event) => {
  console.log("SW instalado");
});

self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});