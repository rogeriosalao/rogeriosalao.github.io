// Guarda os arquivos do app no celular pra abrir rápido e funcionar com internet fraca.
// Ao mudar qualquer arquivo do site, troque o número da versão abaixo (v1 -> v2).
const CACHE='rogerio-salao-v36';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','manifest-painel.json','icon-painel-192.png','icon-painel-512.png','hero.jpg','ferramentas.jpg','degrade.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  if(r.headers.get('range'))return; // vídeos: deixa o navegador buscar direto
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(CACHE).then(c=>c.put('index.html',y));return x}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
