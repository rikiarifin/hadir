// Supaya halaman scan di hadir/namasekolah/scan tetap bisa dibuka saat internet putus. Halaman lain tidak disentuh.
const NAMA='hadir-ofl-1',TETAP=['/hadir/logo.webp','/hadir/utama/huruf.css','/hadir/utama/ikon.svg','https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
const SCAN=/^\/hadir\/[a-z0-9]+\/scan\/?$/i,kunci=p=>p.replace(/\/$/,'')||'/';
// alamat sekolah pembeli dijawab lewat 404.html; isinya tetap halaman pembuka yang sama
const simpan=async(c,p,j)=>{if(j.ok||SCAN.test(p)&&j.status===404)await c.put(kunci(p),new Response(await j.blob(),{status:200,headers:{'Content-Type':j.headers.get('Content-Type')||'text/html; charset=utf-8'}}))};
self.addEventListener('install',e=>e.waitUntil(caches.open(NAMA).then(c=>c.addAll(TETAP.concat('/hadir/scan/index.html','/hadir/utama/sekolah.js','/hadir/utama/tampil.js','/hadir/utama/tanda.js'))).then(async()=>{
 // halaman scan yang sedang terbuka ikut disimpan, supaya langsung bisa dibuka tanpa internet
 const c=await caches.open(NAMA),w=await self.clients.matchAll({includeUncontrolled:true,type:'window'});
 for(const x of w){const u=new URL(x.url);if(SCAN.test(u.pathname))await fetch(u.pathname).then(j=>simpan(c,u.pathname,j)).catch(()=>{})}
 return self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hadir-ofl-')&&n!==NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(TETAP.includes(r.url)||u.origin===location.origin&&TETAP.includes(u.pathname))return e.respondWith(caches.match(TETAP.includes(r.url)?r.url:u.pathname).then(j=>j||fetch(r)));
 if(u.origin!==location.origin)return;
 // tampilan scan bernomor versi tidak pernah berubah isinya, jadi yang tersimpan langsung dipakai
 if(/^\/hadir\/scan\/v\d+\.html$/.test(u.pathname))return e.respondWith(caches.match(u.pathname).then(j=>j||fetch(r).then(j=>{const s=j.clone();if(j.ok)e.waitUntil(caches.open(NAMA).then(c=>c.put(u.pathname,s)));return j})));
 const p=u.pathname;if(!(r.mode==='navigate'&&SCAN.test(p)||/^\/hadir\/(uji\/)?(scan\/index\.html|utama\/(sekolah|tampil|tanda)\.js)$/.test(p)))return;
 e.respondWith(fetch(r).then(j=>{const s=j.clone();e.waitUntil(caches.open(NAMA).then(c=>simpan(c,p,s)));return j}).catch(async()=>await caches.match(kunci(p))||Response.error()));
});
