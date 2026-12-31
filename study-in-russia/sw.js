/* The guide has moved to https://russiastudyguide.github.io/. This removes the copy that the old guide saved and then itself. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('no-scam-guide')===0).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
