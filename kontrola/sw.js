/* Kontrola 1.8: najpierw pliki z telefonu, internet tylko do pobrania nowej wersji. */
const KESZ='kontrola-1.8-885c53ac9f',PLIKI=["./", "tresc.bin", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "ikona-512.png"];
const bazaK=()=>new Promise((t,n)=>{const r=indexedDB.open('kontrola',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>t(r.result);r.onerror=()=>n(r.error)});
const klucz=async nowy=>{const b=await bazaK();return new Promise((t,n)=>{const x=b.transaction('k',nowy?'readwrite':'readonly'),r=nowy?x.objectStore('k').put(nowy,'klucz'):x.objectStore('k').get('klucz');x.oncomplete=()=>{b.close();t(r.result)};x.onerror=()=>n(x.error)})};
const otworzTresc=async(bufor,k)=>new Response(await crypto.subtle.decrypt({name:'AES-GCM',iv:bufor.slice(0,12)},k,bufor.slice(12)),{headers:{'Content-Type':'text/html; charset=utf-8'}});
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(KESZ);await c.addAll(PLIKI.map(p=>new Request(p,{cache:'reload'})));
  /* Kod był już wpisany: od razu otwórz nową treść. Gdy się nie uda, zostaje poprzednia wersja. */
  const k=await klucz();if(k)await c.put('./otwarta',await otworzTresc(await(await c.match('tresc.bin')).arrayBuffer(),k));
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('kontrola-')&&n!==KESZ).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(KESZ);
    if(e.request.mode==='navigate')return(await c.match('./otwarta'))||(await c.match('./'))||fetch(e.request);
    return(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)})());
});
