// Lume funziona anche senza rete. Prima prova la versione nuova, poi quella salvata.
const C='lume-v3',F=['./','index.html','jost.woff2','literata.woff2','manifest.webmanifest','icon-192.png','icon-180.png','firebase-config.js','fb.js'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lume-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
// le voci pesano: si scaricano una volta sola
if(/\.bin$/.test(new URL(e.request.url).pathname))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(q=>{if(q.ok){const k=q.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return q})));
const S=caches.match(e.request,{ignoreSearch:true}),R=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
// rete lenta: dopo 4 secondi usa la copia salvata
const T=new Promise(k=>setTimeout(k,4000)).then(()=>S).then(r=>r||R);
R.catch(()=>{});e.respondWith(Promise.race([R,T]).catch(()=>S.then(r=>r||caches.match('index.html'))))});
