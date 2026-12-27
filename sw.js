// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = '88857b688d7f', FILES = ["assets/APEv2Parser-BPVComiq.js","assets/AbstractID3v1Parser-BO-JPKZB.js","assets/AiffParser-DgY4Fi_B.js","assets/AmrParser-FDc0OjzM.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-C9tPBxsb.js","assets/BasicParser-C7-vlFBZ.js","assets/CafParser-rKFTIT6A.js","assets/DsdiffParser-lHliwXQm.js","assets/DsfParser-BQ7fUFMA.js","assets/EmbeddedID3v2-CdoUktRA.js","assets/FlacParser-Bmyg9EmH.js","assets/FlacStream-BQ7cZaSX.js","assets/FrameParser-CMx-WZQv.js","assets/ID3v1Parser-MU18CyNF.js","assets/ID3v2Parser-DlTO43a0.js","assets/MP4Parser-BEMH-iUf.js","assets/MatroskaParser-D_sXSV11.js","assets/MpegFrameHeader-RsPaf4la.js","assets/MpegParser-Bqsn9WeP.js","assets/MusepackParser-DcfnTDNO.js","assets/OggParser-DB3A9Q-L.js","assets/TokenWriter-C3UPJrIk.js","assets/TokenizerView-DGsM9rww.js","assets/VorbisTag-DSOxkQl5.js","assets/WavPackParser-QlPEhdfq.js","assets/WaveParser-BwjuHONf.js","assets/apev2-Ddgieukd.js","assets/asf-JMVR7LLs.js","assets/browser-6ROyD4Lp.js","assets/core-NL4mR0Hz.js","assets/fields-CnoHxYP2.js","assets/file-D3awmqCO.js","assets/flac-CO9ymDFL.js","assets/id3v2-dDMb3Yvb.js","assets/index-ByZM6CyW.css","assets/index-DRxQZuIZ.js","assets/mp4-5jPBw9f8.js","assets/ogg-D-0A5ALn.js","assets/patch-BJ2H4NA6.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-ONVkvgQ4.js","assets/wav-CT0kGQ68.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","privacy.html","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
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
