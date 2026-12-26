const V="qg-v19";
const SHELL=["./","index.html","css/style.css","js/app.js","js/extra.js","js/xamanik.js","js/data/xm_apuntes.js","js/data/baduanjin.js","js/data/yijinjing.js","js/data/ruta.js","js/data/saber.js","js/data/refs.js","js/data/juego.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return; // vídeos y otros sitios: red directa
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit||caches.match("index.html"));
    return hit||net;
  }));
});
