// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = '1bca13090cb2', FILES = ["assets/APEv2Parser-Bd2ZaAaS.js","assets/AbstractID3v1Parser-DpxX9sLm.js","assets/AiffParser-C02yQJG-.js","assets/AmrParser-BSE8FDsR.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-D8Vdcs7v.js","assets/BasicParser-B6oAD9WP.js","assets/CafParser-C_gSrtvb.js","assets/DsdiffParser-rohAxRRA.js","assets/DsfParser-DPIvwPCJ.js","assets/EmbeddedID3v2-Dd4_UCQf.js","assets/FlacParser-BKfuf_fG.js","assets/FlacStream-B7mCIApf.js","assets/FrameParser-C0GvznzA.js","assets/ID3v1Parser-CM7Z_PDO.js","assets/ID3v2Parser-CAYWVvad.js","assets/MP4Parser-_P56XP--.js","assets/MatroskaParser-DjgRX2z6.js","assets/MpegFrameHeader-UzTdG6ZJ.js","assets/MpegParser-D2indxcX.js","assets/MusepackParser-BggEIoBw.js","assets/OggParser-BV1caC8G.js","assets/TokenWriter-CIcOqseE.js","assets/TokenizerView-BOHcTskD.js","assets/VorbisTag-Bd0L6MFV.js","assets/WavPackParser-Cb1aHr8D.js","assets/WaveParser-DG4pP9io.js","assets/apev2-DUsJmhDt.js","assets/asf-CP-sI5jt.js","assets/browser-DUR2Em95.js","assets/core-CXvidLP3.js","assets/fields-CnoHxYP2.js","assets/file-NPDpbUo8.js","assets/flac-BLqJt6ES.js","assets/id3v2-BUgaRiOI.js","assets/index-BgKIVo1m.css","assets/index-IiQtVTkp.js","assets/mp4-DZFdgvQR.js","assets/ogg-Bjp9Bdwc.js","assets/patch-Dqk7edV_.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-CvH_mRzM.js","assets/wav-DymXOdeb.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","privacy.html","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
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
