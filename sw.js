/* LingoBuddies service worker: keeps the app, its icons and every audio clip on the phone so it works offline.
   The file list and VERSION are filled in by tools/update_sw.py; run it after changing any cached file. */
const VERSION = "3db2cd2203";
const PRECACHE = ["/french-kids/audio/14c679bb.mp3","/french-kids/audio/18b874e5.mp3","/french-kids/audio/18c7750e.mp3","/french-kids/audio/2239cd85.mp3","/french-kids/audio/24796e5.mp3","/french-kids/audio/28cea5cb.mp3","/french-kids/audio/2a022e31.mp3","/french-kids/audio/2a689e62.mp3","/french-kids/audio/2bc5c1c8.mp3","/french-kids/audio/37fa7020.mp3","/french-kids/audio/4fb8e539.mp3","/french-kids/audio/52892e8e.mp3","/french-kids/audio/5557f7b1.mp3","/french-kids/audio/55702c.mp3","/french-kids/audio/5711f2.mp3","/french-kids/audio/596fbe.mp3","/french-kids/audio/5b695609.mp3","/french-kids/audio/5c88f027.mp3","/french-kids/audio/625edba5.mp3","/french-kids/audio/654d97c7.mp3","/french-kids/audio/65c0d635.mp3","/french-kids/audio/6a317767.mp3","/french-kids/audio/6d6a4fd8.mp3","/french-kids/audio/6ffc01d4.mp3","/french-kids/audio/703355e1.mp3","/french-kids/audio/71c3ae4a.mp3","/french-kids/audio/71d55703.mp3","/french-kids/audio/72faa057.mp3","/french-kids/audio/77142aea.mp3","/french-kids/audio/77220d3b.mp3","/french-kids/audio/7847c30e.mp3","/french-kids/audio/78da6fd4.mp3","/french-kids/audio/7c6aece9.mp3","/french-kids/audio/7c6fcb50.mp3","/french-kids/audio/7c70527b.mp3","/french-kids/audio/7c70e0b0.mp3","/french-kids/audio/7c71a0e5.mp3","/french-kids/audio/7c724d3f.mp3","/french-kids/audio/7c7288bd.mp3","/french-kids/audio/7c75cf05.mp3","/french-kids/audio/7c75cf0d.mp3","/french-kids/audio/7c76e790.mp3","/french-kids/audio/7c79016e.mp3","/french-kids/audio/7c7973f7.mp3","/french-kids/audio/81717d8b.mp3","/french-kids/audio/90cbaba4.mp3","/french-kids/audio/937a9124.mp3","/french-kids/audio/93b77b89.mp3","/french-kids/audio/964860a4.mp3","/french-kids/audio/972a7d4e.mp3","/french-kids/audio/98f5efb2.mp3","/french-kids/audio/9b69fbfd.mp3","/french-kids/audio/9ecdaf77.mp3","/french-kids/audio/a0aded6.mp3","/french-kids/audio/a6270da.mp3","/french-kids/audio/a66c08b.mp3","/french-kids/audio/a66c188.mp3","/french-kids/audio/a7a8e07.mp3","/french-kids/audio/aa48a85d.mp3","/french-kids/audio/aaf11f43.mp3","/french-kids/audio/add7e76.mp3","/french-kids/audio/aff11791.mp3","/french-kids/audio/affabbec.mp3","/french-kids/audio/b09cfb0.mp3","/french-kids/audio/b0ddd47.mp3","/french-kids/audio/b397025.mp3","/french-kids/audio/b50ed56a.mp3","/french-kids/audio/b8481685.mp3","/french-kids/audio/b871ef0.mp3","/french-kids/audio/b8790a7.mp3","/french-kids/audio/b99260f.mp3","/french-kids/audio/baf7a131.mp3","/french-kids/audio/bdcabc5.mp3","/french-kids/audio/bfb256e5.mp3","/french-kids/audio/boy/14c679bb.mp3","/french-kids/audio/boy/18b874e5.mp3","/french-kids/audio/boy/18c7750e.mp3","/french-kids/audio/boy/2239cd85.mp3","/french-kids/audio/boy/24796e5.mp3","/french-kids/audio/boy/28cea5cb.mp3","/french-kids/audio/boy/2a022e31.mp3","/french-kids/audio/boy/2a689e62.mp3","/french-kids/audio/boy/2bc5c1c8.mp3","/french-kids/audio/boy/37fa7020.mp3","/french-kids/audio/boy/4fb8e539.mp3","/french-kids/audio/boy/52892e8e.mp3","/french-kids/audio/boy/5557f7b1.mp3","/french-kids/audio/boy/55702c.mp3","/french-kids/audio/boy/5711f2.mp3","/french-kids/audio/boy/596fbe.mp3","/french-kids/audio/boy/5b695609.mp3","/french-kids/audio/boy/5c88f027.mp3","/french-kids/audio/boy/625edba5.mp3","/french-kids/audio/boy/654d97c7.mp3","/french-kids/audio/boy/65c0d635.mp3","/french-kids/audio/boy/6a317767.mp3","/french-kids/audio/boy/6d6a4fd8.mp3","/french-kids/audio/boy/6ffc01d4.mp3","/french-kids/audio/boy/703355e1.mp3","/french-kids/audio/boy/71c3ae4a.mp3","/french-kids/audio/boy/71d55703.mp3","/french-kids/audio/boy/72faa057.mp3","/french-kids/audio/boy/77142aea.mp3","/french-kids/audio/boy/77220d3b.mp3","/french-kids/audio/boy/7847c30e.mp3","/french-kids/audio/boy/78da6fd4.mp3","/french-kids/audio/boy/7c6aece9.mp3","/french-kids/audio/boy/7c6fcb50.mp3","/french-kids/audio/boy/7c70527b.mp3","/french-kids/audio/boy/7c70e0b0.mp3","/french-kids/audio/boy/7c71a0e5.mp3","/french-kids/audio/boy/7c724d3f.mp3","/french-kids/audio/boy/7c7288bd.mp3","/french-kids/audio/boy/7c75cf05.mp3","/french-kids/audio/boy/7c75cf0d.mp3","/french-kids/audio/boy/7c76e790.mp3","/french-kids/audio/boy/7c79016e.mp3","/french-kids/audio/boy/7c7973f7.mp3","/french-kids/audio/boy/81717d8b.mp3","/french-kids/audio/boy/90cbaba4.mp3","/french-kids/audio/boy/937a9124.mp3","/french-kids/audio/boy/93b77b89.mp3","/french-kids/audio/boy/964860a4.mp3","/french-kids/audio/boy/972a7d4e.mp3","/french-kids/audio/boy/98f5efb2.mp3","/french-kids/audio/boy/9b69fbfd.mp3","/french-kids/audio/boy/9ecdaf77.mp3","/french-kids/audio/boy/a0aded6.mp3","/french-kids/audio/boy/a6270da.mp3","/french-kids/audio/boy/a66c08b.mp3","/french-kids/audio/boy/a66c188.mp3","/french-kids/audio/boy/a7a8e07.mp3","/french-kids/audio/boy/aa48a85d.mp3","/french-kids/audio/boy/aaf11f43.mp3","/french-kids/audio/boy/add7e76.mp3","/french-kids/audio/boy/aff11791.mp3","/french-kids/audio/boy/affabbec.mp3","/french-kids/audio/boy/b09cfb0.mp3","/french-kids/audio/boy/b0ddd47.mp3","/french-kids/audio/boy/b397025.mp3","/french-kids/audio/boy/b50ed56a.mp3","/french-kids/audio/boy/b8481685.mp3","/french-kids/audio/boy/b871ef0.mp3","/french-kids/audio/boy/b8790a7.mp3","/french-kids/audio/boy/b99260f.mp3","/french-kids/audio/boy/baf7a131.mp3","/french-kids/audio/boy/bdcabc5.mp3","/french-kids/audio/boy/bfb256e5.mp3","/french-kids/audio/boy/c1d6a954.mp3","/french-kids/audio/boy/c815cd9c.mp3","/french-kids/audio/boy/c8a5bb5.mp3","/french-kids/audio/boy/c9708703.mp3","/french-kids/audio/boy/d412edff.mp3","/french-kids/audio/boy/d52615d8.mp3","/french-kids/audio/boy/d8cf12b1.mp3","/french-kids/audio/boy/d9c79969.mp3","/french-kids/audio/boy/dcb757a.mp3","/french-kids/audio/boy/de73eb2.mp3","/french-kids/audio/boy/df8fa5a0.mp3","/french-kids/audio/boy/e1e1ae58.mp3","/french-kids/audio/boy/ea5370a5.mp3","/french-kids/audio/boy/f2295b21.mp3","/french-kids/audio/boy/f5110dfb.mp3","/french-kids/audio/boy/f621a1e7.mp3","/french-kids/audio/boy/f70fc1cf.mp3","/french-kids/audio/c1d6a954.mp3","/french-kids/audio/c815cd9c.mp3","/french-kids/audio/c8a5bb5.mp3","/french-kids/audio/c9708703.mp3","/french-kids/audio/d412edff.mp3","/french-kids/audio/d52615d8.mp3","/french-kids/audio/d8cf12b1.mp3","/french-kids/audio/d9c79969.mp3","/french-kids/audio/dcb757a.mp3","/french-kids/audio/de73eb2.mp3","/french-kids/audio/df8fa5a0.mp3","/french-kids/audio/e1e1ae58.mp3","/french-kids/audio/ea5370a5.mp3","/french-kids/audio/en/16aa8f2e.mp3","/french-kids/audio/en/1da47763.mp3","/french-kids/audio/en/3b227bdf.mp3","/french-kids/audio/en/41b8b61f.mp3","/french-kids/audio/en/5fbd676a.mp3","/french-kids/audio/en/7cd44708.mp3","/french-kids/audio/en/888661d8.mp3","/french-kids/audio/en/9a2ee54b.mp3","/french-kids/audio/en/a322daff.mp3","/french-kids/audio/en/boy/16aa8f2e.mp3","/french-kids/audio/en/boy/1da47763.mp3","/french-kids/audio/en/boy/3b227bdf.mp3","/french-kids/audio/en/boy/41b8b61f.mp3","/french-kids/audio/en/boy/5fbd676a.mp3","/french-kids/audio/en/boy/7cd44708.mp3","/french-kids/audio/en/boy/888661d8.mp3","/french-kids/audio/en/boy/9a2ee54b.mp3","/french-kids/audio/en/boy/a322daff.mp3","/french-kids/audio/en/boy/d221d845.mp3","/french-kids/audio/en/boy/e3050d58.mp3","/french-kids/audio/en/d221d845.mp3","/french-kids/audio/en/e3050d58.mp3","/french-kids/audio/f2295b21.mp3","/french-kids/audio/f5110dfb.mp3","/french-kids/audio/f621a1e7.mp3","/french-kids/audio/f70fc1cf.mp3","/french-kids/petit-francais.html","/icons/apple-touch-icon.png","/icons/favicon-32.png","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-192.png","/icons/icon-maskable-512.png","/icons/icon.svg","/index.html","/manifest.webmanifest"];
const APP_CACHE = "lb-app-" + VERSION;
const FONT_CACHE = "lb-fonts";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(APP_CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("lb-app-") && k !== APP_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Safari asks for audio in byte ranges; answer from the cached file so clips play offline there too. */
async function rangeResponse(request, response) {
  const m = /bytes=(\d*)-(\d*)/.exec(request.headers.get("range") || "");
  if (!m) return response;
  const buf = await response.arrayBuffer();
  const size = buf.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts: use the saved copy, refresh it in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(caches.open(FONT_CACHE).then(async cache => {
      const hit = await cache.match(req);
      const fresh = fetch(req).then(res => { if (res.ok || res.type === "opaque") cache.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || fresh;
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Pages: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(APP_CACHE).then(c => c.put(url.pathname, copy)); }
        return res;
      }).catch(async () =>
        (await caches.match(url.pathname, { ignoreSearch: true })) ||
        (await caches.match("/french-kids/petit-francais.html"))
      )
    );
    return;
  }

  // Everything else (audio, icons): saved copy first, network if missing.
  event.respondWith((async () => {
    const hit = await caches.match(url.pathname, { ignoreSearch: true });
    if (hit) return req.headers.has("range") ? rangeResponse(req, hit) : hit;
    const res = await fetch(req);
    if (res.ok && res.status === 200 && url.pathname.endsWith(".mp3")) {
      const copy = res.clone(); caches.open(APP_CACHE).then(c => c.put(url.pathname, copy));
    }
    return res;
  })());
});
