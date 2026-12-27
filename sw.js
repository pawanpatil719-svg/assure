/* नेटवर्क नसताना ॲप उघडण्यासाठी */
const C='assure-46',F=['./','index.html','config.js','form.js','app.js','logo.png','icon-192.png','icon-512.png','manifest.webmanifest','setu-logo.webp','setu-logo-s.webp','setu-192.png','v-assure.webp','v-shaurya.webp','v-swasthya.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^assure-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(/\/(shaurya|swasthya)\//.test(u.pathname))return; if(u.pathname.startsWith(new URL('assure/',self.registration.scope).pathname))return; /* ASSURE विभागाचे स्वतःचे sw.js */ /* शौर्यची पाने शौर्यचे sw.js सांभाळते */
  if(u.origin===location.origin){
    if(/\.mjs$/.test(u.pathname)){e.respondWith(caches.open(C).then(async c=>{try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return (await c.match(e.request))||Response.error()}}));return}
    /* आधी नेटवर्क (नवीन आवृत्तीसाठी), 4 सेकंदांत न मिळाल्यास जतन प्रत */
    e.respondWith((async()=>{const c=await caches.open(C),old=()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||c.match('index.html'));
      try{const t=new AbortController(),i=setTimeout(()=>t.abort(),4000),r=await fetch(e.request.url,{signal:t.signal,cache:'no-cache'});clearTimeout(i);if(r.ok)await c.put(e.request,r.clone());return r.ok?r:(await old())||r}catch(x){return (await old())||Response.error()}})());
  }else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);c.put(e.request,r.clone());return r}));
  }
});
