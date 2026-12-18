// 旧版刷刷会从离线缓存启动。更新时仅清理刷刷的资源缓存，保留本地学习记录。
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    await self.clients.claim();
    const names = await caches.keys();
    await Promise.all(names.filter(name => /^zongfu-quiz-v\d+$/.test(name))
      .map(name => caches.delete(name)));
    const tabs = await self.clients.matchAll({ type: "window" });
    await self.registration.unregister();
    await Promise.allSettled(tabs.filter(tab => tab.url.startsWith(scope))
      .map(tab => tab.navigate(scope)));
  })());
});
