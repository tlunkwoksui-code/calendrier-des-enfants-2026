// Calendrier des enfants 2026 — fonctionnement hors ligne
const VERSION='enfants2026-v2';
const FICHIERS=['./','index.html','papier.jpg','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FICHIERS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('enfants2026')&&n!==VERSION).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  // page : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(VERSION).then(k=>k.put('index.html',c));return x}).catch(()=>caches.match('index.html')));return}
  // polices Google et fichiers locaux : cache d'abord, mis à jour en arrière-plan
  if(u.origin===location.origin||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')){
    e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(VERSION).then(k=>k.put(r,c))}return x}).catch(()=>m);return m||f}));
  }
});
