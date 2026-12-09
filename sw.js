// Ecclesiastes 3:1 moved to biblewfriends.org/ecclesiastes31. This retires the old offline copy:
// it clears what was saved on the device and removes itself, so this address always shows the moving notice.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(list => list.forEach(c => c.navigate(c.url))));
});
