const CACHE_NAME='matematikos-v31';
const CORE_URLS=[
  './',
  './index.html',
  './oblast.html',
  './lekcija.html',
  './pametno-vezbanje.html',
  './podsetnik.html',
  './takmicenje.html',
  './izvestaj.html',
  './grades-registry.js?v=20261222c',
  './grades/6/catalog.js?v=20261216m',
  './grades/7/catalog.js?v=20261222b',
  './grades/8/catalog.js?v=20261222i',
  './content.html?v=20261216h',
  './manifest.webmanifest',
  './favicon.svg',
  './og-card.png'
];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache=>cache.addAll(CORE_URLS).catch(()=>{}))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;

  const isHtml=req.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/');
  if(isHtml){
    event.respondWith(
      fetch(req)
        .then(res=>{
          if(res&&res.ok){
            const copy=res.clone();
            caches.open(CACHE_NAME).then(c=>c.put(req,copy)).catch(()=>{});
          }
          return res;
        })
        .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached=>{
      const net=fetch(req).then(res=>{
        if(res&&res.ok){
          const copy=res.clone();
          caches.open(CACHE_NAME).then(c=>c.put(req,copy)).catch(()=>{});
        }
        return res;
      }).catch(()=>cached);
      return cached||net;
    })
  );
});
