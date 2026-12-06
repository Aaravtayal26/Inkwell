const C='inkwell-v3',A=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok&&!res.redirected){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>null);
    e.waitUntil(net);
    return hit||net.then(res=>res||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
  }));
});
