const CACHE='timesheet-v3';
const FILES=['./','index.html','config.js','manifest.webmanifest','register-template.xlsx','logo.jpg','icon-180.png','icon-192.png','icon-512.png','exceljs.min.js','jszip.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Pages and files: network first (a new version shows as soon as you are online), cache as the offline fallback.
// Requests to the Google script are POSTs and never touch the cache.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
