const CACHE='kd-shell-v1';
const HOSTS=['www.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
const LIBS=['https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js','https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(['./',...LIBS].map(u=>c.add(u)))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const save=res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;};
  if(r.mode==='navigate'){ // new version when online, saved copy when net is slow or off
    const net=fetch(r).then(save);
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit?Promise.race([net,new Promise(ok=>setTimeout(()=>ok(hit),3000))]).catch(()=>hit):net));
  }else if(u.origin===location.origin||HOSTS.includes(u.hostname)){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(save)));
  }
});
