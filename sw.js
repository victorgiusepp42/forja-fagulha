// guarda o jogo para abrir sem internet; quem troca a versão é o próprio jogo (app.js)
const C='forja',F=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>{if(!(await c.match(f)))await c.add(new Request(f,{cache:'no-store'}));}))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.search)return;const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(C).then(async c=>(await c.match(k))||fetch(e.request)));});
