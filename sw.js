// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = 'f0528b3ed3e4', FILES = ["assets/APEv2Parser-8tfZTSGV.js","assets/AbstractID3v1Parser-CUTf785f.js","assets/AiffParser-CqT5qwYK.js","assets/AmrParser-DRDRtVY8.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-xfB0Dj0g.js","assets/BasicParser-Cf-mn91a.js","assets/CafParser-DfK5H5Sp.js","assets/DsdiffParser-C84qccv6.js","assets/DsfParser-BN-kQjXq.js","assets/EmbeddedID3v2-B-bK2diL.js","assets/FlacParser-BtAPV3sx.js","assets/FlacStream-MpBRUUbZ.js","assets/FrameParser-CeYKU6Wb.js","assets/ID3v1Parser-BB0Jr_qN.js","assets/ID3v2Parser-DT40PFq1.js","assets/MP4Parser-CHIPsHk4.js","assets/MatroskaParser-DUCEZsYu.js","assets/MpegFrameHeader-XHT26V-4.js","assets/MpegParser-BIPjqFpE.js","assets/MusepackParser-CaxOKk_y.js","assets/OggParser-TmgV8Xwh.js","assets/TokenWriter-BVGEUZio.js","assets/TokenizerView-SVTymcqm.js","assets/VorbisTag-DBlWGBMw.js","assets/WavPackParser-BcRCPKKn.js","assets/WaveParser-CClMTSdA.js","assets/apev2-ioaTH_uL.js","assets/asf-D1F_ONzk.js","assets/core-_-PAv0Cs.js","assets/fields-CnoHxYP2.js","assets/flac-DmlCA9sp.js","assets/id3v2-tuvZICrX.js","assets/index-Bg2qTRbE.js","assets/index-y1j2h7JN.css","assets/mp4-C0z7_kCx.js","assets/ogg-pPFcfz8Z.js","assets/patch-Cmzvbd6N.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-CdslrWNm.js","assets/wav-puXO-yzs.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","privacy.html","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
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
      const fresh = fetch(e.request).then((r) => (r.ok ? r : saved || r));
      if (!saved) return fresh;
      return Promise.race([fresh.catch(() => saved), new Promise((ok) => setTimeout(ok, 2500, saved))]);
    })()); return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
