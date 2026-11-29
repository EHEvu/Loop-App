// Loop — service worker: notifications, and keeping Loop's own files on the
// phone so it opens fast. This file must sit in the repo's public/ folder so
// it is served from the site root as /sw.js.

const SHELL = "loop-shell-v22";
const FONTS = "loop-fonts-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL, FONTS]);
      for (const k of await caches.keys()) if (k.startsWith("loop-") && !keep.has(k)) await caches.delete(k);
      await self.clients.claim();
    })()
  )
);

const OFFLINE_PAGE = `<!doctype html><html lang="bn"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Loop</title>
<style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;
justify-content:center;font-family:system-ui,sans-serif;background:#fff;color:#111;text-align:center;padding:24px}
img{width:96px;height:96px}h1{font-size:18px;margin:16px 0 6px}p{font-size:14px;color:#666;margin:0 0 20px}
button{border:0;border-radius:12px;padding:12px 22px;font-size:14px;font-weight:700;background:#1d6fe0;color:#fff}</style>
</head><body><img src="/icon-192.png" alt=""><h1>You're offline</h1>
<p>Loop needs the internet. Check your connection and try again.</p>
<button onclick="location.reload()">Try again</button></body></html>`;

// Pages: the copy kept on the phone opens at once (like an installed app),
// and the newest one is fetched in the background for the next open. When a
// new Loop goes live, the app's own "New update available" card shows up and
// sliding it loads the new one. The very first open (nothing kept yet) waits
// for the internet; with no internet and nothing kept, a small offline page.
function offline() {
  return new Response(OFFLINE_PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
async function page(event) {
  const cache = await caches.open(SHELL);
  const kept = await cache.match("/");
  const fresh = fetch(event.request).then((res) => {
    if (res && res.ok && res.type === "basic") return cache.put("/", res.clone()).then(() => res, () => res);
    return res;
  });
  if (kept) {
    event.waitUntil(fresh.catch(() => {}));
    return kept;
  }
  try {
    return await fresh;
  } catch (e) {
    return offline();
  }
}

// Loop's own built files never change once made (their names change with
// every update), so the kept copy is used straight away. Only the newest
// few updates are kept, so the phone's storage doesn't fill up.
const KEEP_FILES = 40;
async function trimOld(cache) {
  const keys = (await cache.keys()).filter((r) => new URL(r.url).pathname.startsWith("/assets/"));
  for (let i = 0; i < keys.length - KEEP_FILES; i++) await cache.delete(keys[i]);
}
async function keepForever(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === "opaque")) {
    cache
      .put(req, res.clone())
      .then(() => (name === SHELL ? trimOld(cache) : null))
      .catch(() => {});
  }
  return res;
}

// The fonts' style file: the kept copy at once, refreshed in the background.
async function keepFresh(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const update = fetch(req).then((res) => {
    if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()).catch(() => {});
    return res;
  });
  if (hit) {
    update.catch(() => {});
    return hit;
  }
  return update;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate") {
    event.respondWith(page(event));
    return;
  }
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/assets/")) event.respondWith(keepForever(req, SHELL));
    // language files are left alone: Loop itself keeps them on the phone and checks for new words
    return;
  }
  if (url.hostname === "fonts.gstatic.com") event.respondWith(keepForever(req, FONTS));
  else if (url.hostname === "fonts.googleapis.com") event.respondWith(keepFresh(req, FONTS));
  // everything else (the database, pictures, videos) is left alone
});

self.addEventListener("push", (event) => {
  let data = { title: "Loop", body: "You have new activity", url: "/" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch (e) {
    // Malformed payload — fall back to the generic text above.
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      // Same tag replaces the previous notification instead of stacking
      // ten "liked your post" alerts for one post.
      tag: data.tag || undefined,
      renotify: !!data.tag,
      data: { url: data.url || "/" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      // Reuse an open Loop tab if there is one.
      for (const client of list) {
        if ("focus" in client) {
          client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
