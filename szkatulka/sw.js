/* Szkatułka: pliki z telefonu, internet tylko do pobrania nowej wersji. Zdjęcia nigdy tu nie trafiają. */
const KESZ='szkatulka-02d8d9103e',MODEL='szkatulka-model-1',PLIKI=["./", "engine.js", "demo.js", "hair.js", "eye.js", "app.js", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "f/bodoni.woff2", "f/bodoni-ext.woff2", "f/figtree.woff2", "f/figtree-ext.woff2"],DUZE=['m/ort.mjs','m/ort.wasm','m/oko.onnx','m/heads3.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KESZ).then(k=>k.addAll(PLIKI.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('szkatulka-')&&n!==KESZ&&n!==MODEL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='model')e.waitUntil(caches.open(MODEL).then(async k=>{for(const p of DUZE)if(!await k.match(p))await k.add(p).catch(()=>{})}))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const q=e.request.mode==='navigate'?'./':e.request;
    return(await (await caches.open(KESZ)).match(q,{ignoreSearch:true}))||(await (await caches.open(MODEL)).match(q,{ignoreSearch:true}))||fetch(e.request)})());
});
