/* Always tries the internet first, so new dates show up at once. Falls back to the saved copy when there is no connection. */
const NAME='no-scam-guide-3',CORE=['./','app.webmanifest','icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('no-scam-guide')===0&&x!==NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r,saved=()=>caches.match(key);
  const net=fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(NAME).then(k=>k.put(key,c)))}return x});
  const slow=new Promise(ok=>setTimeout(()=>saved().then(m=>{if(m)ok(m)}),4000));
  e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(m=>m||Response.error())))});
