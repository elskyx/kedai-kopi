const WA='6280000000000';
const MENU=[
{id:'ks',name:'Kopi susu senja',cat:'kopi',price:18000,img:'assets/menu-kopi.webp',tag:'Paling laku',desc:'Espresso double, susu segar, gula aren tipis. Manisnya di belakang, kopinya tetap terasa.',meta:['Es','Double shot']},
{id:'mb',name:'Manual brew harian',cat:'kopi',price:22000,img:'assets/galeri-seduh.jpg',tag:'Biji minggu ini',desc:'Biji berganti tiap minggu dari roaster lokal. Tanya barista hari ini lagi seduh apa.',meta:['Panas','V60']},
{id:'am',name:'Americano',cat:'kopi',price:16000,img:'assets/hero-kopi.webp',desc:'Espresso dan air, bersih tanpa gula. Buat yang mau rasa bijinya apa adanya.',meta:['Panas / es']},
{id:'lt',name:'Cafe latte',cat:'kopi',price:20000,img:'assets/galeri-tuang.webp',desc:'Susu steamed lembut, latte art sederhana. Nggak terlalu manis, nggak pahit.',meta:['Panas / es']},
{id:'tb',name:'Kopi tubruk',cat:'kopi',price:12000,img:'assets/galeri-biji.jpg',desc:'Cara lama, rasa penuh. Gula bisa dipisah kalau mau atur sendiri.',meta:['Panas','Klasik']},
{id:'mt',name:'Matcha latte',cat:'nonkopi',price:22000,img:'assets/menu-nonkopi.webp',tag:'Favorit sore',desc:'Matcha premium di-whisk per pesanan, susu segar, manis ringan.',meta:['Es','Non-kopi']},
{id:'ck',name:'Cokelat hangat',cat:'nonkopi',price:19000,img:'assets/galeri-jendela.webp',desc:'Cokelat pekat, susu hangat, sedikit garam laut di atasnya.',meta:['Panas']},
{id:'te',name:'Teh melati es',cat:'nonkopi',price:10000,img:'assets/galeri-teras.webp',desc:'Teh melati diseduh dingin semalaman. Segar, nggak manis berlebihan.',meta:['Es']},
{id:'rd',name:'Red velvet latte',cat:'nonkopi',price:21000,img:'assets/galeri-ceri.webp',desc:'Manis lembut warna merah bata, buat yang lagi nggak mau kafein.',meta:['Es']},
{id:'rb',name:'Roti bakar mentega gula',cat:'makanan',price:15000,img:'assets/menu-makanan.webp',desc:'Roti tebal dibakar mentega, taburan gula pasir. Teman kopi paling jujur.',meta:['Panas']},
{id:'pg',name:'Pisang goreng keju',cat:'makanan',price:16000,img:'assets/galeri-bar.webp',desc:'Pisang kepok goreng tepung tipis, parutan keju dan susu kental.',meta:['Panas','Buat berdua']},
{id:'ns',name:'Nasi ayam sambal matah',cat:'makanan',price:28000,img:'assets/tentang-kedai.webp',tag:'Kenyang',desc:'Ayam goreng suwir, sambal matah segar, nasi pulen, kerupuk.',meta:['Pedas sedang']},
{id:'mi',name:'Mie goreng kedai',cat:'makanan',price:24000,img:'assets/galeri-jendela.jpg',desc:'Mie goreng telur, sayur, bawang goreng. Level pedas bisa request.',meta:['Pedas pilih']},
{id:'cr',name:'Croissant mentega',cat:'makanan',price:18000,img:'assets/galeri-teras.jpg',desc:'Berlapis, renyah di luar, lembut di dalam. Dipanggang tiap pagi.',meta:['Pagi']},
{id:'p1',name:'Paket pagi: roti + kopi',cat:'paket',price:25000,img:'assets/menu-makanan.webp',tag:'Sampai 11.00',desc:'Roti bakar mentega gula plus kopi tubruk atau kopi susu.',meta:['08.00–11.00']},
{id:'p2',name:'Paket berdua senja',cat:'paket',price:45000,img:'assets/hero-kopi.jpg',desc:'Dua kopi susu senja dan pisang goreng keju buat dibagi.',meta:['Buat berdua']},
{id:'p3',name:'Paket kerja: latte + croissant',cat:'paket',price:34000,img:'assets/galeri-tuang.webp',desc:'Cafe latte dan croissant mentega. Wifi dan colokan sudah termasuk senyum kasir.',meta:['Buat kerja']},
{id:'p4',name:'Paket keluarga',cat:'paket',price:89000,img:'assets/tentang-kedai.jpg',desc:'Empat minuman bebas pilih dan dua makanan ringan. Buat meja panjang.',meta:['4 orang']},
];
const CATS={semua:'Semua',kopi:'Kopi',nonkopi:'Non-kopi',makanan:'Makanan',paket:'Paket'};
const rp=n=>'Rp'+n.toLocaleString('id-ID');
let cart=JSON.parse(localStorage.getItem('senja-cart')||'[]');
let cat='semua',query='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* views */
function go(v){
  $$('.view').forEach(x=>x.classList.toggle('on',x.id==='view-'+v));
  $$('[data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===v));
  location.hash=v;window.scrollTo({top:0,behavior:'instant'});
  revealInit();
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g)go(g.dataset.go);
});
/* menu render */
function renderMenu(){
  const items=MENU.filter(m=>(cat==='semua'||m.cat===cat)&&(m.name+' '+m.desc).toLowerCase().includes(query));
  $('#menu-grid').innerHTML=items.length?items.map(m=>`
  <article class="item">
    <div class="ph" onclick="openDetail('${m.id}')"><img src="${m.img}" alt="${m.name}" loading="lazy">${m.tag?`<span class="badge tag">${m.tag}</span>`:''}</div>
    <div class="body"><h3 onclick="openDetail('${m.id}')">${m.name}</h3><p>${m.desc}</p>
    <div class="meta">${m.meta.map(x=>`<span class="chip">${x}</span>`).join('')}</div>
    <div class="foot"><span class="amt">${rp(m.price)}</span><button class="add" onclick="addCart('${m.id}')">+ Keranjang</button></div></div>
  </article>`).join(''):`<div class="empty" style="grid-column:1/-1"><b>Nggak ketemu.</b>Coba kata lain, atau tanya kasir — menu tulis tangan kadang lebih panjang.</div>`;
  $('#menu-count').textContent=items.length+' item';
}
$$('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('#cats button').forEach(x=>x.classList.toggle('on',x===b));renderMenu()});
$('#search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();renderMenu()});
/* detail modal */
let detailId=null,detailQty=1,detailOpts={};
function openDetail(id){
  const m=MENU.find(x=>x.id===id);detailId=id;detailQty=1;detailOpts={suhu:'Es',gula:'Normal'};
  $('#d-img').src=m.img;$('#d-name').textContent=m.name;$('#d-desc').textContent=m.desc;
  $('#d-price').textContent=rp(m.price);$('#d-qty').textContent=1;
  $$('#d-opts .opts button').forEach(b=>b.classList.toggle('on',Object.values(detailOpts).includes(b.dataset.v)));
  $('#modal').classList.add('on');$('#scrim').classList.add('on');
}
function closeModal(){$('#modal').classList.remove('on');if(!$('#drawer').classList.contains('on'))$('#scrim').classList.remove('on')}
$$('#d-opts .opts').forEach(g=>g.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  detailOpts[g.dataset.k]=b.dataset.v;
  [...g.children].forEach(x=>x.classList.toggle('on',x===b));
}));
$('#d-minus').onclick=()=>{detailQty=Math.max(1,detailQty-1);$('#d-qty').textContent=detailQty};
$('#d-plus').onclick=()=>{detailQty=Math.min(20,detailQty+1);$('#d-qty').textContent=detailQty};
$('#d-add').onclick=()=>{addCart(detailId,detailQty,detailOpts.suhu+' · gula '+detailOpts.gula.toLowerCase());closeModal()};
/* cart */
function saveCart(){localStorage.setItem('senja-cart',JSON.stringify(cart));renderCart()}
function addCart(id,qty=1,note=''){
  const key=id+'|'+note;const ex=cart.find(c=>c.key===key);
  if(ex)ex.qty=Math.min(20,ex.qty+qty);else cart.push({key,id,qty,note});
  saveCart();toast(MENU.find(m=>m.id===id).name+' masuk keranjang');
}
function setQty(key,d){
  const it=cart.find(c=>c.key===key);if(!it)return;
  it.qty+=d;if(it.qty<1)cart=cart.filter(c=>c.key!==key);
  saveCart();
}
function cartTotal(){return cart.reduce((s,c)=>s+MENU.find(m=>m.id===c.id).price*c.qty,0)}
function cartCount(){return cart.reduce((s,c)=>s+c.qty,0)}
function renderCart(){
  const n=cartCount();
  $$('.cart-count').forEach(el=>{el.textContent=n;el.style.display=n?'grid':'none'});
  $('#cart-items').innerHTML=cart.length?cart.map(c=>{const m=MENU.find(x=>x.id===c.id);return`
  <div class="ci"><img src="${m.img}" alt=""><div><b>${m.name}</b><span>${rp(m.price)}${c.note?' · '+c.note:''}</span>
  <div class="qty"><button onclick="setQty('${c.key}',-1)" aria-label="Kurangi">−</button><b>${c.qty}</b><button onclick="setQty('${c.key}',1)" aria-label="Tambah">+</button></div></div>
  <b>${rp(m.price*c.qty)}</b></div>`}).join('')
  :`<div class="cart-empty"><b>Keranjang kosong.</b>Menu andalannya nunggu di halaman menu.<br><br><button class="btn small" data-go="menu" onclick="closeCart()">Lihat menu</button></div>`;
  $('#cart-total').textContent=rp(cartTotal());
  $('#checkout').disabled=!cart.length;
}
function openCart(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeCart(){$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))$('#scrim').classList.remove('on')}
$('#scrim').onclick=()=>{closeCart();closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal()}});
$('#checkout').onclick=()=>{
  const name=$('#co-name').value.trim(),type=$('#co-type').value;
  const lines=cart.map(c=>{const m=MENU.find(x=>x.id===c.id);return`- ${m.name} x${c.qty}${c.note?' ('+c.note+')':''} = ${rp(m.price*c.qty)}`});
  const msg=`Halo Kopi Senja, saya mau pesan (${type}):\n${lines.join('\n')}\nTotal: ${rp(cartTotal())}${name?'\nNama: '+name:''}`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
};
/* toast */
let toastT;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2400)}
/* live status + hours */
const HOURS=[[8,22],[8,22],[8,22],[8,22],[8,22],[8,23],[8,23]]; // Sen..Min
const DAYS=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
function status(){
  const now=new Date();const idx=(now.getDay()+6)%7;const[o,c]=HOURS[idx];
  const h=now.getHours()+now.getMinutes()/60;const open=h>=o&&h<c;
  const txt=open?`Buka sekarang · tutup ${String(c).padStart(2,'0')}.00`:`Tutup · buka ${String(o).padStart(2,'0')}.00`;
  $$('.live-status').forEach(el=>{el.innerHTML=`<span class="dot${open?'':' closed'}"></span>${txt}`});
  $('#hours').innerHTML=DAYS.map((d,i)=>`<div class="${i===idx?'today':''}"><span>${d}${i===idx?' · hari ini':''}</span><span>${String(HOURS[i][0]).padStart(2,'0')}.00–${String(HOURS[i][1]).padStart(2,'0')}.00</span></div>`).join('');
}
status();setInterval(status,60000);
/* promo countdown to Sunday 23:00 */
function countdown(){
  const now=new Date();const end=new Date(now);end.setDate(now.getDate()+((7-now.getDay())%7));end.setHours(23,0,0,0);
  if(end<now)end.setDate(end.getDate()+7);
  let s=Math.max(0,Math.floor((end-now)/1000));
  const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;
  $('#cd').innerHTML=[[d,'hari'],[h,'jam'],[m,'menit'],[ss,'detik']].map(([v,l])=>`<div><b>${String(v).padStart(2,'0')}</b><span>${l}</span></div>`).join('');
}
countdown();setInterval(countdown,1000);
/* reservasi */
let seats=2;
$$('#seats button').forEach(b=>b.onclick=()=>{seats=+b.dataset.n;$$('#seats button').forEach(x=>x.classList.toggle('on',x===b))});
$('#res-date').min=new Date().toISOString().slice(0,10);
$('#res-form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#res-name').value.trim(),date=$('#res-date').value,time=$('#res-time').value,area=$('#res-area').value,note=$('#res-note').value.trim();
  if(!name||!date||!time){toast('Isi nama, tanggal, dan jam dulu ya');return}
  const tgl=new Date(date+'T00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const msg=`Halo Kopi Senja, saya mau reservasi meja:\nNama: ${name}\nTanggal: ${tgl}\nJam: ${time}\nJumlah: ${seats} orang\nArea: ${area}${note?'\nCatatan: '+note:''}`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
  toast('Reservasi disiapkan di WhatsApp');
});
/* reveal */
document.documentElement.classList.add('js');
let io;
function revealInit(){
  io&&io.disconnect();
  if(!('IntersectionObserver' in window)){$$('.reveal').forEach(el=>el.classList.add('in'));return}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  $$('.view.on .reveal:not(.in),.site-foot .reveal:not(.in)').forEach(el=>io.observe(el));
}
/* faq accordion: smooth height, one open */
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function faqToggle(d,open){
  const p=d.querySelector('p');
  if(reduceMotion||!d.animate){d.open=open;return}
  if(d.dataset.anim)return;
  d.dataset.anim='1';
  const start=d.offsetHeight;
  if(open)d.open=true;
  const end=open?d.scrollHeight+1:d.querySelector('summary').offsetHeight+45;
  if(p)p.animate([{opacity:open?0:1,transform:`translateY(${open?-6:0}px)`},{opacity:open?1:0,transform:`translateY(${open?0:-6}px)`}],{duration:300,easing:'ease-out',fill:'both'});
  const anim=d.animate([{height:start+'px'},{height:end+'px'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
  anim.onfinish=()=>{if(!open)d.open=false;delete d.dataset.anim};
}
$$('.faq details').forEach(d=>{
  d.querySelector('summary').addEventListener('click',e=>{
    e.preventDefault();
    const willOpen=!d.open;
    if(willOpen)$$('.faq details[open]').forEach(o=>{if(o!==d)faqToggle(o,false)});
    faqToggle(d,willOpen);
  });
});
renderMenu();renderCart();
const start=(location.hash||'#beranda').slice(1);
go(['beranda','menu','galeri','reservasi','tentang'].includes(start)?start:'beranda');
if(location.search.includes('demo-cart')){cart=[{key:'ks|Es · gula normal',id:'ks',qty:2,note:'Es · gula normal'},{key:'pg|',id:'pg',qty:1,note:''}];renderCart();document.querySelector('.drawer').style.transition='none';openCart()}
/* footer wordmark: warm glow + letters near pointer rise, subtle */
(function(){
  const wm=document.querySelector('.wordmark');if(!wm)return;
  const letters=[...wm.textContent].map(ch=>{const sp=document.createElement('span');sp.textContent=ch===' '?' ':ch;return sp});
  wm.textContent='';letters.forEach(sp=>wm.appendChild(sp));
  const clock=document.querySelector('#foot-clock');
  const tick=()=>{if(clock)clock.textContent='Bintan '+new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.')};
  tick();setInterval(tick,30000);
  if(reduceMotion)return;
  let raf=null;
  wm.parentElement.addEventListener('pointermove',e=>{
    if(raf)return;raf=requestAnimationFrame(()=>{raf=null;
      const r=wm.getBoundingClientRect();
      wm.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
      wm.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
      letters.forEach(sp=>{const lr=sp.getBoundingClientRect();const d=Math.abs(e.clientX-(lr.left+lr.width/2));const f=Math.max(0,1-d/260);sp.style.transform=`translateY(${(-12*f*f).toFixed(1)}px)`});
    });
  },{passive:true});
  wm.parentElement.addEventListener('pointerleave',()=>letters.forEach(sp=>sp.style.transform=''));
})();
