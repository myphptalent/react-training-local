// install event
self.addEventListener("install", (event) => {
  console.log("Service Worker Installed");
});

// activate event
self.addEventListener("activate", (event) => {
  console.log("Service Worker Activated");
});

// fetch event (basic caching)
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return new Response("Offline mode 😅");
    })
  );
});