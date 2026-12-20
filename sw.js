/* Oyunlar: çevrimdışı önbellek (service worker) */
const V='oyunlar-68b93f7028';
const FILES=["./", "tamirhane/", "muayenehane/", "sanayi/", "manifest.webmanifest", "fonts/fonts.css", "fonts/jetbrains-mono-latin-500-normal.woff2", "fonts/jetbrains-mono-latin-700-normal.woff2", "fonts/jetbrains-mono-latin-ext-500-normal.woff2", "fonts/jetbrains-mono-latin-ext-700-normal.woff2", "fonts/rubik-latin-400-normal.woff2", "fonts/rubik-latin-500-normal.woff2", "fonts/rubik-latin-700-normal.woff2", "fonts/rubik-latin-800-normal.woff2", "fonts/rubik-latin-900-normal.woff2", "fonts/rubik-latin-ext-400-normal.woff2", "fonts/rubik-latin-ext-500-normal.woff2", "fonts/rubik-latin-ext-700-normal.woff2", "fonts/rubik-latin-ext-800-normal.woff2", "fonts/rubik-latin-ext-900-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "muayenehane/chars/ayse_happy.webp", "muayenehane/chars/ayse_neutral.webp", "muayenehane/chars/ayse_warn.webp", "muayenehane/chars/burak_angry.webp", "muayenehane/chars/burak_back.webp", "muayenehane/chars/burak_happy.webp", "muayenehane/chars/burak_neutral.webp", "muayenehane/chars/cemil_angry.webp", "muayenehane/chars/cemil_back.webp", "muayenehane/chars/cemil_happy.webp", "muayenehane/chars/cemil_neutral.webp", "muayenehane/chars/defne_angry.webp", "muayenehane/chars/defne_back.webp", "muayenehane/chars/defne_happy.webp", "muayenehane/chars/defne_neutral.webp", "muayenehane/chars/deniz_angry.webp", "muayenehane/chars/deniz_back.webp", "muayenehane/chars/deniz_exam.webp", "muayenehane/chars/deniz_happy.webp", "muayenehane/chars/deniz_neutral.webp", "muayenehane/chars/elif_angry.webp", "muayenehane/chars/elif_back.webp", "muayenehane/chars/elif_happy.webp", "muayenehane/chars/elif_neutral.webp", "muayenehane/chars/fatma.webp", "muayenehane/chars/hatice_angry.webp", "muayenehane/chars/hatice_back.webp", "muayenehane/chars/hatice_happy.webp", "muayenehane/chars/hatice_neutral.webp", "muayenehane/chars/husnu.webp", "muayenehane/chars/kerem_angry.webp", "muayenehane/chars/kerem_back.webp", "muayenehane/chars/kerem_happy.webp", "muayenehane/chars/kerem_neutral.webp", "muayenehane/chars/lal_angry.webp", "muayenehane/chars/lal_back.webp", "muayenehane/chars/lal_happy.webp", "muayenehane/chars/lal_neutral.webp", "muayenehane/chars/mert_angry.webp", "muayenehane/chars/mert_back.webp", "muayenehane/chars/mert_happy.webp", "muayenehane/chars/mert_neutral.webp", "muayenehane/chars/zehra_angry.webp", "muayenehane/chars/zehra_back.webp", "muayenehane/chars/zehra_happy.webp", "muayenehane/chars/zehra_neutral.webp", "muayenehane/img/blood0.webp", "muayenehane/img/blood1.webp", "muayenehane/img/blood2.webp", "muayenehane/img/blood3.webp", "muayenehane/img/inj0.webp", "muayenehane/img/inj1.webp", "muayenehane/img/inj2.webp", "muayenehane/img/inj3.webp", "muayenehane/img/oto_ext.webp", "muayenehane/img/oto_ok.webp", "muayenehane/img/oto_om.webp", "muayenehane/img/xr_chest.webp", "muayenehane/img/xr_wrist.webp", "muayenehane/img/xroom.webp", "sanayi/cars/cabin.webp", "sanayi/cars/dolmus.webp", "sanayi/cars/engine.webp", "sanayi/cars/hatch.webp", "sanayi/cars/klasik.webp", "sanayi/cars/panelvan.webp", "sanayi/cars/sedan.webp", "sanayi/cars/suv.webp", "sanayi/cars/taksi.webp", "sanayi/chars/ayse_angry.webp", "sanayi/chars/ayse_happy.webp", "sanayi/chars/ayse_neutral.webp", "sanayi/chars/burak_angry.webp", "sanayi/chars/burak_happy.webp", "sanayi/chars/burak_neutral.webp", "sanayi/chars/cemil_angry.webp", "sanayi/chars/cemil_happy.webp", "sanayi/chars/cemil_neutral.webp", "sanayi/chars/deniz_angry.webp", "sanayi/chars/deniz_happy.webp", "sanayi/chars/deniz_neutral.webp", "sanayi/chars/emre_angry.webp", "sanayi/chars/emre_happy.webp", "sanayi/chars/emre_neutral.webp", "sanayi/chars/haluk_angry.webp", "sanayi/chars/haluk_happy.webp", "sanayi/chars/haluk_neutral.webp", "sanayi/chars/hatice_angry.webp", "sanayi/chars/hatice_happy.webp", "sanayi/chars/hatice_neutral.webp", "sanayi/chars/kaan_angry.webp", "sanayi/chars/kaan_happy.webp", "sanayi/chars/kaan_neutral.webp", "sanayi/chars/lilith_angry.webp", "sanayi/chars/lilith_happy.webp", "sanayi/chars/lilith_neutral.webp", "sanayi/chars/nermin_angry.webp", "sanayi/chars/nermin_happy.webp", "sanayi/chars/nermin_neutral.webp", "sanayi/chars/rifat_angry.webp", "sanayi/chars/rifat_happy.webp", "sanayi/chars/rifat_neutral.webp", "sanayi/chars/riza_angry.webp", "sanayi/chars/riza_happy.webp", "sanayi/chars/riza_neutral.webp", "sanayi/chars/selin_angry.webp", "sanayi/chars/selin_happy.webp", "sanayi/chars/selin_neutral.webp", "sanayi/chars/zehra_angry.webp", "sanayi/chars/zehra_happy.webp", "sanayi/chars/zehra_neutral.webp", "sanayi/chars/zeynep_angry.webp", "sanayi/chars/zeynep_happy.webp", "sanayi/chars/zeynep_neutral.webp", "tamirhane/chars/ayse_angry.webp", "tamirhane/chars/ayse_happy.webp", "tamirhane/chars/ayse_neutral.webp", "tamirhane/chars/burak_angry.webp", "tamirhane/chars/burak_happy.webp", "tamirhane/chars/burak_neutral.webp", "tamirhane/chars/cemil_angry.webp", "tamirhane/chars/cemil_happy.webp", "tamirhane/chars/cemil_neutral.webp", "tamirhane/chars/deniz_angry.webp", "tamirhane/chars/deniz_happy.webp", "tamirhane/chars/deniz_neutral.webp", "tamirhane/chars/efe_angry.webp", "tamirhane/chars/efe_happy.webp", "tamirhane/chars/efe_neutral.webp", "tamirhane/chars/haluk_angry.webp", "tamirhane/chars/haluk_happy.webp", "tamirhane/chars/haluk_neutral.webp", "tamirhane/chars/hatice_angry.webp", "tamirhane/chars/hatice_happy.webp", "tamirhane/chars/hatice_neutral.webp", "tamirhane/chars/kaan_angry.webp", "tamirhane/chars/kaan_happy.webp", "tamirhane/chars/kaan_neutral.webp", "tamirhane/chars/lilith_angry.webp", "tamirhane/chars/lilith_happy.webp", "tamirhane/chars/lilith_neutral.webp", "tamirhane/chars/nermin_angry.webp", "tamirhane/chars/nermin_happy.webp", "tamirhane/chars/nermin_neutral.webp", "tamirhane/chars/riza_angry.webp", "tamirhane/chars/riza_happy.webp", "tamirhane/chars/riza_neutral.webp", "tamirhane/chars/selin_angry.webp", "tamirhane/chars/selin_happy.webp", "tamirhane/chars/selin_neutral.webp", "tamirhane/chars/zehra_angry.webp", "tamirhane/chars/zehra_happy.webp", "tamirhane/chars/zehra_neutral.webp", "tamirhane/chars/zeynep_angry.webp", "tamirhane/chars/zeynep_happy.webp", "tamirhane/chars/zeynep_neutral.webp"];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k.startsWith('oyunlar-')&&k!==V).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

/* Sayfalar: önce internet (güncel sürüm), 4 sn içinde gelmezse ya da internet yoksa önbellek.
   Resim, yazı tipi vb.: önce önbellek. */
function pageFirstNet(req){
  return new Promise(resolve=>{
    let done=false;
    const fromCache=()=>caches.match(req,{ignoreSearch:true});
    const t=setTimeout(()=>fromCache().then(m=>{if(m&&!done){done=true;resolve(m);}}),4000);
    fetch(req).then(res=>{
      clearTimeout(t);
      if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));}
      if(!done){done=true;resolve(res);}
    }).catch(()=>{
      clearTimeout(t);
      fromCache().then(m=>{if(!done){done=true;resolve(m||Response.error());}});
    });
  });
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin!==location.origin)return;
  const isPage=req.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  if(isPage){e.respondWith(pageFirstNet(req));return;}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(m=>m||fetch(req).then(res=>{
    if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));}
    return res;
  })));
});
