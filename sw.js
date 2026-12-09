// Offline support: the app shell is cached on first visit; afterwards the game
// works without a network. Each build has its own cache name, so an update
// replaces the old files on the next visit.
const CACHE = "melyjarok-461e06b670";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", ...["./assets/index-BynErSAC.css","./assets/index-bdyA_kX9.js","./models/Eyebrows_Female.glb","./models/Eyebrows_Regular.glb","./models/Female_Ranger.glb","./models/Hair_Beard.glb","./models/Hair_Long.glb","./models/Hair_SimpleParted.glb","./models/Imp.glb","./models/Male_Peasant.glb","./models/Male_Ranger.glb","./models/Puglin.glb","./models/Superhero_Female_FullBody.glb","./models/Superhero_Male_FullBody.glb","./models/anims.glb","./models/anims1.glb","./portraits/hero_dorgan.webp","./portraits/hero_hrolf.webp","./portraits/hero_mira.webp","./portraits/hero_tobbin.webp","./portraits/hero_veyra.webp"]])));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: network first (to pick up updates), cache when offline. Assets: cache first (hashed names).
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          caches.open(CACHE).then((c) => c.put("./index.html", res.clone()));
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreVary: true })),
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreVary: true, ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        }),
    ),
  );
});
