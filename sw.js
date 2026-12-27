/* प्रगती सेतू */
/* आधी जतन प्रत (लगेच उघडते); नवीन आवृत्ती पार्श्वभूमीत पूर्ण आल्यावरच बदलते. प्रत्येक अपडेटमध्ये C बदलणे आवश्यक. */
const C='assure-47',F=['./','index.html','config.js','form.js','app.js','logo.png','icon-192.png','icon-512.png','manifest.webmanifest','setu-logo.webp','setu-logo-s.webp','setu-192.png','v-assure.webp','v-shaurya.webp','v-swasthya.webp'],CK=['app.js','index.html'],LIVE=/\/config\.js$/;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),L=await Promise.all(F.map(async u=>{const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw Error(u);if(CK.includes(u)&&!(await r.clone().text()).includes(C))throw Error('जुनी प्रत: '+u);return [u,r]}));for(const[u,r]of L)await c.put(u,r);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^assure-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||q.headers.has('range'))return;
  if(/\/(shaurya|swasthya)\//.test(u.pathname)||u.pathname.startsWith(new URL('assure/',self.registration.scope).pathname)&&!/\.(css|woff2)$/.test(u.pathname))return; /* इतर विभागांचे स्वतःचे sw.js */
  if(u.origin===location.origin)e.respondWith((async()=>{const c=await caches.open(C),m=await c.match(q,{ignoreSearch:true}),net=async()=>{const r=await fetch(q.mode==='navigate'?q.url:q,LIVE.test(u.pathname)?{cache:'no-cache'}:{});if(r.ok)await c.put(q.url.split('?')[0],r.clone());return r};
    if(m){if(LIVE.test(u.pathname))e.waitUntil(net().catch(()=>{}));return m}
    try{return await net()}catch(x){return (q.mode==='navigate'&&await c.match('index.html'))||Response.error()}})());
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(C).then(async c=>{const m=await c.match(q);if(m)return m;const r=await fetch(q);c.put(q,r.clone());return r}));
});
