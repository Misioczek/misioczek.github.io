/* Kontrola 1.8: najpierw pliki z telefonu, internet tylko do pobrania nowej wersji. */
const KESZ='kontrola-1.8-a8e018b101',PLIKI=["./", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "ikona-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(KESZ).then(k=>k.addAll(PLIKI.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('kontrola-')&&n!==KESZ).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const k=await caches.open(KESZ);
    return(await k.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)})());
});
