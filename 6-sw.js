const C='azkar-v8';
const CORE=['./','./index.html','./manifest.json?v=2','./icon-192.png','./icon-512.png','./notif.js','./notif-ui.js','./kids.js','./polish.js'];
const BIG=['./quran-data.js','./tafsir-data.js','./extras-data.js'];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))
});
self.addEventListener('activate',e=>{
 e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))
  .then(()=>caches.open(C))
  .then(c=>Promise.all(BIG.map(u=>c.add(u).catch(()=>{}))))
  .then(()=>self.clients.claim())
 )
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){
  e.respondWith(
   fetch(e.request).then(r=>{
    if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return r
   }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
  return
 }
 const same=new URL(e.request.url).origin===location.origin;
 if(same&&(e.request.destination==='script'||e.request.destination==='style')){
  e.respondWith(fetch(e.request).then(n=>{
   if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}
   return n
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
  return
 }
 e.respondWith(
  caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
   if(n.ok&&same){
    const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))
   }
   return n
  }))
 )
});
self.addEventListener('message',e=>{if(e.data==='cacheBig'){caches.open(C).then(c=>Promise.all(BIG.map(u=>c.add(u).catch(()=>{}))))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
