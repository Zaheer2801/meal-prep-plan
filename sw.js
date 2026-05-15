const CACHE = 'meal-prep-v2';
const ASSETS = ['/meal-prep-plan/', '/meal-prep-plan/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('/meal-prep-plan/')))
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then(list => {
      if (list.length) return list[0].focus();
      return clients.openWindow('/meal-prep-plan/');
    })
  );
});

// Real push from the backend (fires even when app is closed)
self.addEventListener('push', e => {
  const data = e.data?.json() || { title: '🍽️ Meal Prep', body: 'Time to eat!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/meal-prep-plan/icon-192.png',
      badge: '/meal-prep-plan/icon-192.png',
      vibrate: [200, 100, 200],
      requireInteraction: false,
      tag: 'meal-prep-push'
    })
  );
});

self.addEventListener('message', e => {
  if (e.data?.type === 'NOTIFY') {
    self.registration.showNotification(e.data.title, {
      body: e.data.body,
      icon: '/meal-prep-plan/icon-192.png',
      badge: '/meal-prep-plan/icon-192.png',
      tag: e.data.tag,
      requireInteraction: false,
      vibrate: [200, 100, 200]
    });
  }
});
