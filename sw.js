// Keeps the app itself on the device, so it opens with no internet. Your music is stored separately and is never touched here.
const VERSION = '2664869436d2', FILES = ["assets/APEv2Parser-U0BFrRtz.js","assets/AbstractID3v1Parser-DqiY5IBC.js","assets/AiffParser-K1n-T1fI.js","assets/AmrParser-C5YbFaSJ.js","assets/AsfGuid-DrnpuVY5.js","assets/AsfParser-C941avSL.js","assets/BasicParser-Ba59Dic4.js","assets/CafParser-K24GK6Xn.js","assets/DsdiffParser-C6TZo_HZ.js","assets/DsfParser-BKaeu4GW.js","assets/EmbeddedID3v2-BHnCBveg.js","assets/FlacParser-D-O7MEgA.js","assets/FlacStream-KHSfZSRA.js","assets/FrameParser-B2A9RMSb.js","assets/ID3v1Parser-DyUSH7lr.js","assets/ID3v2Parser-DaH76yrm.js","assets/MP4Parser-CbJvHVY-.js","assets/MatroskaParser-Bd9rctns.js","assets/MpegFrameHeader-gICaIDXK.js","assets/MpegParser-IqhAPW2Z.js","assets/MusepackParser-hVEr8tot.js","assets/OggParser-3lq7Pyoc.js","assets/TokenWriter-D4M9xDSA.js","assets/TokenizerView-lKhnBOm1.js","assets/VorbisTag-DEOqxpBL.js","assets/WavPackParser-CC_jHOec.js","assets/WaveParser-DOjzR7nr.js","assets/apev2-CQFdQOa_.js","assets/asf-DKJPPMi9.js","assets/core-B_rSDbN8.js","assets/fields-CnoHxYP2.js","assets/flac-DESo7XJa.js","assets/id3v2-CXWa2I-m.js","assets/index-Bsv8Ci7A.js","assets/index-Cpf3SyfS.css","assets/mp4-CVWlEtvu.js","assets/ogg-BPGEre84.js","assets/patch-CRyt-C_X.js","assets/ptr-pixel-D6BmQr0i.woff2","assets/vorbis-Cd3CUzAS.js","assets/wav-Dx0Yr9GV.js","icons/full-192.png","icons/full-512.png","icons/icon-192.png","icons/icon-512.png","icons/tab.png","./","manifest.webmanifest","privacy.html","samples/candle-hours.mp3","samples/letters-in-plum.mp3","samples/tulip-moon.mp3","samples/window-seat-waltz.mp3"], NAME = 'ptr-app-', CACHE = NAME + VERSION;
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
