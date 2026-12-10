const C='drm-laser-v50';
const SHELL=['./','index.html','manifest.json','icon-192-v2.png','icon-512-v2.png','icon-maskable-512-v2.png','apple-touch-icon-v2.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const skip=u=>u.includes('script.google')||u.includes('googleusercontent')||u.includes('pdf.worker')||u.includes('drive.google');
const fresh=(req,u)=>req.mode==='navigate'||(new URL(u).origin===location.origin&&/(\/|\.html|\.json|\.png|\.webmanifest)(\?.*)?$/.test(new URL(u).pathname+new URL(u).search));
self.addEventListener('fetch',e=>{const req=e.request,u=req.url;if(req.method!=='GET'||skip(u))return;
  if(fresh(req,u)){ // network first: always the newest app, icons and settings; cache only when offline
    e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r}).catch(()=>caches.match(req).then(h=>h||caches.match('index.html'))));return}
  e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r}).catch(()=>hit);return hit||net}))});
