// プレビュー用：?delay=ミリ秒 のとき、広告の画像・スクリプトの読み込みを遅らせて遅い回線を再現する
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const dest = e.request.destination;
  if (dest !== 'image' && dest !== 'script' && dest !== 'style') return;
  e.respondWith((async () => {
    let delay = 0;
    try {
      const client = await self.clients.get(e.clientId);
      if (client) delay = Number(new URL(client.url).searchParams.get('delay')) || 0;
    } catch (_) {}
    if (delay > 0) await new Promise(r => setTimeout(r, delay));
    return fetch(e.request);
  })());
});
