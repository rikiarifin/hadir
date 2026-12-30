// Daftar sekolah pemakai HADIR. Sekolah pertama dipakai bila alamatnya tidak memuat ?s=kode
// Kode lain ditanyakan ke Pusat Pantau, lalu diingat supaya tetap terbuka saat internet putus.
window.SKL=(()=>{
 const D={
  smpn3septim:{nama:'SMP Negeri 3 Sepatan Timur',api:'https://script.google.com/macros/s/AKfycbzHIf1peqRAMlKpdjsBsYDO7jU90L5f-c2iuLUpwQ_SZ9cienruW_7E3a37JjPAnZJF/exec',kartu:'https://rikiarifin.github.io/hadir/'},
  master:{nama:'SMP Negeri 1 Contoh',api:'https://script.google.com/macros/s/AKfycbyiGEay5cVxo3OzNnbCIAol9XOqp9RH3MnV98Z9imH09gXIHsg2KHYlj8tR32qBikVn6A/exec'}
 };
 const PUSAT='https://script.google.com/macros/s/AKfycbwFq0p1rMFub6JwlGGYOAmg0ZCPvqoO_KYJA56B02Fm-16ZShkPPuwftD1Mp_FoHLYcKA/exec';
 const s=(window.HADIR_KODE||new URLSearchParams(location.search).get('s')||'').toLowerCase(),a=Object.keys(D)[0];
 if(!s||s===a)return D[a];
 let x=Object.prototype.hasOwnProperty.call(D,s)?D[s]:null;
 if(!x&&/^[a-z0-9]{3,30}$/.test(s)){
  const K='hadir-api-'+s;let api='';
  try{api=localStorage.getItem(K)||''}catch(e){}
  if(!api)try{
   const r=new XMLHttpRequest();r.open('GET',PUSAT+'?buka=hadir&sekolah='+s,false);r.send();
   const j=JSON.parse(r.responseText);
   if(j.ok&&/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(j.link)){api=j.link;try{localStorage.setItem(K,api)}catch(e){}}
  }catch(e){}
  if(api)x={nama:'',api:api};
 }
 return x?{...x,lain:s+'.',kartu:D[a].kartu+'?s='+s}:{};
})();
