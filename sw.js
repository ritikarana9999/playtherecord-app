// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = '4ef6dff5c77a', FILES = ["assets/APEv2Parser-FJcTh7_w.js","assets/AbstractID3v1Parser-Djh45VhW.js","assets/AiffParser-SP7x6zKW.js","assets/AmrParser-CRVeW86G.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-1MVfiOVz.js","assets/BasicParser-Cpp9JmX0.js","assets/CafParser-DANabJsz.js","assets/DsdiffParser-qYLWYXPZ.js","assets/DsfParser-BC-MDhX4.js","assets/EmbeddedID3v2-Ce-jUiIg.js","assets/FlacParser-DfcdcGY6.js","assets/FlacStream-CPn3itcT.js","assets/FrameParser-75hmoxkk.js","assets/ID3v1Parser-BrmCp_R-.js","assets/ID3v2Parser-BDRIr4Kv.js","assets/MP4Parser-Bx375Psb.js","assets/MatroskaParser-gwRk5O9b.js","assets/MpegFrameHeader-D4oXs0YJ.js","assets/MpegParser-DaLj59fu.js","assets/MusepackParser-CyXn77yr.js","assets/OggParser-BK5Ezp5g.js","assets/TokenWriter-s5ZUFCMW.js","assets/TokenizerView-CcbAd-A4.js","assets/VorbisTag-Bj1j16oa.js","assets/WavPackParser-CgcLBG2V.js","assets/WaveParser-BKRhbdUL.js","assets/apev2-C8aDF6HQ.js","assets/asf-DwwCo9Jm.js","assets/browser-DUR2Em95.js","assets/core-htzpFG_w.js","assets/fields-CnoHxYP2.js","assets/file-iL3aaywX.js","assets/flac-3ee1yAFW.js","assets/id3v2-ChxymNjt.js","assets/index-BSAU5ZsN.css","assets/index-CgdAg-y0.js","assets/mp4-DeumQF1G.js","assets/ogg-CY-428dX.js","assets/patch-Boo6AYZ1.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-DMs_39em.js","assets/wav-CqdFHQYU.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","privacy.html","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // keep one older version, for a window that is still open on it
  const old = (await caches.keys()).filter((k) => k.startsWith(NAME) && k !== CACHE); await Promise.all(old.slice(0, -1).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate' && !u.pathname.endsWith('/privacy.html')) {
    e.respondWith((async () => {
      const saved = await (await caches.open(CACHE)).match('./');
      const fresh = fetch(u.origin + u.pathname + u.search, { cache: 'no-cache' }).then((r) => (r.ok ? r : saved || r));
      if (!saved) return fresh;
      return Promise.race([fresh.catch(() => saved), new Promise((ok) => setTimeout(ok, 2500, saved))]);
    })()); return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
