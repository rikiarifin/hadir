// Tanda MASTER / UJI COBA: pita di atas halaman, judul tab, dan titik di ikon tab. Sama dengan SATU, SIAP BK, dan TUNTAS.
// Jenis tanda dikirim server HADIR (TANDA_APP_). Di sekolah pemakai kosong, jadi tidak ada yang berubah.
window.TANDA=(()=>{
const ISI={'master-data-contoh':['MASTER','MASTER, data contoh','#6A4BD8','#FFFFFF','#6A4BD8'],'sekolah-uji-coba':['UJI COBA','SEKOLAH UJI COBA','#F2B705','#3A2A00','#E08A00']};
const KUNCI='hadir.tanda.'+((window.SKL||{}).lain||'');
let kini='',jaga=null,ikonAsal=[];
const judul=a=>{const P=a+' \u00b7 ';if(document.title&&!document.title.startsWith(P))document.title=P+document.title};
function ikon(w){
 const l=[...document.querySelectorAll('link[rel~=icon]')].filter(x=>!x.dataset.tanda),a=l[0];if(!a)return;
 const m=new Image();m.onload=()=>{try{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=64;x.drawImage(m,0,0,60,60);x.beginPath();x.arc(48,48,14,0,7);x.fillStyle=w;x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();const n=document.createElement('link');n.rel='icon';n.type='image/png';n.href=c.toDataURL();n.dataset.tanda='1';ikonAsal=l;l.forEach(k=>k.remove());document.head.append(n)}catch(e){}};m.src=a.href;
}
function lepas(){
 if(!kini)return;const P=ISI[kini][0]+' \u00b7 ';kini='';if(jaga)jaga.disconnect();
 document.querySelectorAll('#pitaTanda,#gayaTanda,link[data-tanda]').forEach(e=>e.remove());ikonAsal.forEach(e=>document.head.append(e));ikonAsal=[];
 if(document.title.startsWith(P))document.title=document.title.slice(P.length);
}
function pasang(j){
 j=ISI[j]?j:'';try{j?localStorage.setItem(KUNCI,j):localStorage.removeItem(KUNCI)}catch(e){}
 if(j===kini)return;lepas();if(!j)return;kini=j;const t=ISI[j];
 const g=document.createElement('style');g.id='gayaTanda';
 g.textContent='#pitaTanda{position:fixed;left:0;right:0;top:0;height:22px;z-index:2147483000;display:flex;align-items:center;justify-content:center;font:700 12px/1 system-ui,sans-serif;letter-spacing:.06em;background:'+t[2]+';color:'+t[3]+';pointer-events:none}@media print{#pitaTanda{display:none!important}}@media screen{:root{--pt:22px!important}body{padding-top:22px!important}#masuk,.layar{min-height:calc(100vh - 22px)!important;min-height:calc(100dvh - 22px)!important}#pop{top:22px!important}}';
 document.head.append(g);const p=document.createElement('div');p.id='pitaTanda';p.textContent=t[1];document.body.append(p);
 judul(t[0]);jaga=new MutationObserver(()=>judul(t[0]));jaga.observe(document.head,{childList:true,subtree:true,characterData:true});ikon(t[4]);
}
try{const a=localStorage.getItem(KUNCI);if(a)pasang(a)}catch(e){} // langsung tampil, lalu dicocokkan dengan server
return{pasang};
})();
