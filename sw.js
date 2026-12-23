// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = 'fe8ff99ecde8', FILES = ["assets/APEv2Parser-DD29imuz.js","assets/AbstractID3v1Parser-Bc2Vb9yg.js","assets/AiffParser-W-mE3EyZ.js","assets/AmrParser-DI2XQK6P.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-b4_kiLq2.js","assets/BasicParser-aFTzO6Eh.js","assets/CafParser-CSx0N4P9.js","assets/DsdiffParser-Cq-Xpqq6.js","assets/DsfParser-DJBE-8Pq.js","assets/EmbeddedID3v2-B0PzFSma.js","assets/FlacParser-BvLSZ6H3.js","assets/FlacStream-DUBbpN5F.js","assets/FrameParser-C4wUUM_e.js","assets/ID3v1Parser-DflzdmOG.js","assets/ID3v2Parser-CuAOuak4.js","assets/MP4Parser-CGvW31fG.js","assets/MatroskaParser-BTi4Qxhu.js","assets/MpegFrameHeader-BfaqZ2K-.js","assets/MpegParser-Bvsl7nR9.js","assets/MusepackParser-ETKq_7eX.js","assets/OggParser-CWgXQiwJ.js","assets/TokenWriter-jwGB0Xf0.js","assets/TokenizerView-B5R4doeo.js","assets/VorbisTag-CDI3npNm.js","assets/WavPackParser-Brkjj7Nx.js","assets/WaveParser-CFug-vo6.js","assets/apev2-WyU6kYEw.js","assets/asf-BEsTzEFK.js","assets/core-DRd7c0GV.js","assets/fields-CnoHxYP2.js","assets/flac-QYmvuOZF.js","assets/id3v2-BcEPcDDZ.js","assets/index-C6MmER2D.js","assets/index-q_iPnWlA.css","assets/mp4-Bhc5yqoW.js","assets/ogg-D8FWyGxn.js","assets/patch-DvYBbVOG.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-By0f89XE.js","assets/wav-DyatKFgh.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // keep one older version, for a window that is still open on it
  const old = (await caches.keys()).filter((k) => k.startsWith(NAME) && k !== CACHE); await Promise.all(old.slice(0, -1).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      const saved = await (await caches.open(CACHE)).match('./');
      const fresh = fetch(e.request).then((r) => (r.ok ? r : saved || r));
      if (!saved) return fresh;
      return Promise.race([fresh.catch(() => saved), new Promise((ok) => setTimeout(ok, 2500, saved))]);
    })()); return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
