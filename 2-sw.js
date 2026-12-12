/* نجوى — service worker
   The app shell is index.html, the full build with the notifications
   centre, kids mode and visual polish (1-index.html kept identical). */
const C='azkar-v11';
const SHELL='./1-index.html';
const CORE=['./',SHELL,'./manifest.json?v=2','./icon-192.png','./icon-512.png',
  './7-notif.js?v=2','./3-notif-ui.js?v=2','./4-kids.js?v=2','./5-polish.js?v=2','./8-i18n.js?v=2'];
const BIG=['./quran-data.js','./tafsir-data.js','./extras-data.js'];
const MAP={'/notif.js':'./7-notif.js','/notif-ui.js':'./3-notif-ui.js',
  '/kids.js':'./4-kids.js','/polish.js':'./5-polish.js'};
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting()))
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))
    .then(()=>caches.open(C))
    .then(c=>Promise.all(BIG.map(u=>c.add(u).catch(()=>{}))))
    .then(()=>self.clients.claim())
    .then(()=>self.clients.matchAll({type:'window'}))
    .then(cs=>cs.forEach(c=>{try{c.navigate(c.url)}catch(e){}})))
});
const cacheFirst=u=>caches.match(u).then(r=>r||fetch(u).then(n=>{
  if(n&&n.ok)caches.open(C).then(c=>c.put(u,n.clone()));
  return n;
}));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const m=MAP[u.pathname.replace(/^.*\/azkar-prayer/,'')];
  if(m){e.respondWith(cacheFirst(m).catch(()=>fetch(e.request)));return}
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(SHELL).then(r=>{
      if(r&&r.ok)caches.open(C).then(c=>c.put(SHELL,r.clone()));
      return r;
    }).catch(()=>caches.match(SHELL).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(cacheFirst(e.request).catch(()=>fetch(e.request)));
});
self.addEventListener('message',e=>{
  if(e.data==='cacheBig')caches.open(C).then(c=>Promise.all(BIG.map(u=>c.add(u).catch(()=>{}))))
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))
});
