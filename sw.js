// 뭐 마실래? 담기 도우미 알림 버튼 처리 (알림의 '담았어요/이전'을 열려 있는 앱 화면에 전달)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const action = e.action || '';
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (!cs.length) { if (!action) await self.clients.openWindow('./'); return; }
    cs.forEach(c => c.postMessage({ type: 'mwo-pick', action: action || 'open' }));
    if (!action) { try { await cs[0].focus(); } catch (x) {} }
  })());
});
