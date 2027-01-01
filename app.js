const WA='6280000000000';
const MENU=[
{id:'ks',name:'Kopi susu senja',cat:'kopi',price:18000,img:'assets/menu-kopi.webp',tag:'Paling laku',desc:'Espresso double, susu segar, gula aren tipis. Manisnya di belakang, kopinya tetap terasa.',meta:['Es','Double shot'],descEn:"Double espresso, fresh milk, a touch of palm sugar. Sweet at the back, coffee up front.",tagEn:"Best seller",metaEn:["Iced", "Double shot"]},
{id:'mb',name:'Manual brew harian',cat:'kopi',price:22000,img:'assets/galeri-seduh.jpg',tag:'Biji minggu ini',desc:'Biji berganti tiap minggu dari roaster lokal. Tanya barista hari ini lagi seduh apa.',meta:['Panas','V60'],descEn:"Beans rotate weekly from a local roaster. Ask the barista what's brewing today.",tagEn:"This week's beans",metaEn:["Hot", "V60"]},
{id:'am',name:'Americano',cat:'kopi',price:16000,img:'assets/hero-kopi.webp',desc:'Espresso dan air, bersih tanpa gula. Buat yang mau rasa bijinya apa adanya.',meta:['Panas / es'],descEn:"Espresso and water, clean with no sugar. For tasting the beans as they are.",metaEn:["Hot / iced"]},
{id:'lt',name:'Cafe latte',cat:'kopi',price:20000,img:'assets/galeri-tuang.webp',desc:'Susu steamed lembut, latte art sederhana. Nggak terlalu manis, nggak pahit.',meta:['Panas / es'],descEn:"Soft steamed milk, simple latte art. Not too sweet, never bitter.",metaEn:["Hot / iced"]},
{id:'tb',name:'Kopi tubruk',cat:'kopi',price:12000,img:'assets/galeri-biji.jpg',desc:'Cara lama, rasa penuh. Gula bisa dipisah kalau mau atur sendiri.',meta:['Panas','Klasik'],descEn:"The old way, full flavour. Sugar on the side if you like it your way.",metaEn:["Hot", "Classic"]},
{id:'mt',name:'Matcha latte',cat:'nonkopi',price:22000,img:'assets/menu-nonkopi.webp',tag:'Favorit sore',desc:'Matcha premium di-whisk per pesanan, susu segar, manis ringan.',meta:['Es','Non-kopi'],descEn:"Premium matcha whisked to order, fresh milk, lightly sweet.",tagEn:"Afternoon favourite",metaEn:["Iced", "Non-coffee"]},
{id:'ck',name:'Cokelat hangat',cat:'nonkopi',price:19000,img:'assets/galeri-jendela.webp',desc:'Cokelat pekat, susu hangat, sedikit garam laut di atasnya.',meta:['Panas'],descEn:"Rich chocolate, warm milk, a pinch of sea salt on top.",metaEn:["Hot"]},
{id:'te',name:'Teh melati es',cat:'nonkopi',price:10000,img:'assets/galeri-teras.webp',desc:'Teh melati diseduh dingin semalaman. Segar, nggak manis berlebihan.',meta:['Es'],descEn:"Jasmine tea cold-brewed overnight. Fresh, never too sweet.",metaEn:["Iced"]},
{id:'rd',name:'Red velvet latte',cat:'nonkopi',price:21000,img:'assets/galeri-ceri.webp',desc:'Manis lembut warna merah bata, buat yang lagi nggak mau kafein.',meta:['Es'],descEn:"Soft sweetness in brick red, for when you skip the caffeine.",metaEn:["Iced"]},
{id:'rb',name:'Roti bakar mentega gula',cat:'makanan',price:15000,img:'assets/menu-makanan.webp',desc:'Roti tebal dibakar mentega, taburan gula pasir. Teman kopi paling jujur.',meta:['Panas'],descEn:"Thick toast with butter and a dusting of sugar. Coffee's most honest friend.",metaEn:["Hot"]},
{id:'pg',name:'Pisang goreng keju',cat:'makanan',price:16000,img:'assets/galeri-bar.webp',desc:'Pisang kepok goreng tepung tipis, parutan keju dan susu kental.',meta:['Panas','Buat berdua'],descEn:"Kepok banana in thin batter, grated cheese and condensed milk.",metaEn:["Hot", "For two"]},
{id:'ns',name:'Nasi ayam sambal matah',cat:'makanan',price:28000,img:'assets/tentang-kedai.webp',tag:'Kenyang',desc:'Ayam goreng suwir, sambal matah segar, nasi pulen, kerupuk.',meta:['Pedas sedang'],descEn:"Shredded fried chicken, fresh sambal matah, fluffy rice, crackers.",tagEn:"Filling",metaEn:["Medium spicy"]},
{id:'mi',name:'Mie goreng kedai',cat:'makanan',price:24000,img:'assets/galeri-jendela.jpg',desc:'Mie goreng telur, sayur, bawang goreng. Level pedas bisa request.',meta:['Pedas pilih'],descEn:"Fried noodles with egg, vegetables, fried shallots. Spice level on request.",metaEn:["Spice your way"]},
{id:'cr',name:'Croissant mentega',cat:'makanan',price:18000,img:'assets/galeri-teras.jpg',desc:'Berlapis, renyah di luar, lembut di dalam. Dipanggang tiap pagi.',meta:['Pagi'],descEn:"Flaky outside, soft inside. Baked every morning.",metaEn:["Morning"]},
{id:'p1',name:'Paket pagi: roti + kopi',cat:'paket',price:25000,img:'assets/menu-makanan.webp',tag:'Sampai 11.00',desc:'Roti bakar mentega gula plus kopi tubruk atau kopi susu.',meta:['08.00–11.00'],descEn:"Butter-sugar toast plus tubruk coffee or milk coffee.",tagEn:"Until 11.00",metaEn:["08.00\u201311.00"]},
{id:'p2',name:'Paket berdua senja',cat:'paket',price:45000,img:'assets/hero-kopi.jpg',desc:'Dua kopi susu senja dan pisang goreng keju buat dibagi.',meta:['Buat berdua'],descEn:"Two Kopi Susu Senja and cheese fried banana to share.",metaEn:["For two"]},
{id:'p3',name:'Paket kerja: latte + croissant',cat:'paket',price:34000,img:'assets/galeri-tuang.webp',desc:'Cafe latte dan croissant mentega. Wifi dan colokan sudah termasuk senyum kasir.',meta:['Buat kerja'],descEn:"Cafe latte and butter croissant. Wifi and outlets included, cashier's smile too.",metaEn:["For work"]},
{id:'p4',name:'Paket keluarga',cat:'paket',price:89000,img:'assets/tentang-kedai.jpg',desc:'Empat minuman bebas pilih dan dua makanan ringan. Buat meja panjang.',meta:['4 orang'],descEn:"Four drinks of your choice and two snacks. For the long table.",metaEn:["4 people"]},
];
const CATS={semua:'Semua',kopi:'Kopi',nonkopi:'Non-kopi',makanan:'Makanan',paket:'Paket'};

/* i18n */
let LANG=new URLSearchParams(location.search).get('lang')==='en'||(!new URLSearchParams(location.search).get('lang')&&localStorage.getItem('senja-lang')==='en')?'en':'id';
const EN={"Beranda": "Home", "Galeri": "Gallery", "Reservasi": "Reservations", "Tentang": "About", "Keranjang": "Cart", "Kopi enak,": "Good coffee,", "senja": "sunset", "pelan-pelan.": "slowly.", "Kedai kecil buat kerja, ngobrol, dan pulang lebih lambat. Biji diseduh per pesanan, wifi kencang, colokan di tiap meja.": "A small cafe for working, talking, and heading home a little later. Beans brewed to order, fast wifi, outlets at every table.", "Lihat menu & pesan": "See menu & order", "Reservasi meja": "Reserve a table", "Jam buka": "Opening hours", "Sen–Kam 08.00–22.00 · Jum–Min s.d. 23.00": "Mon–Thu 08.00–22.00 · Fri–Sun until 23.00", "Lokasi": "Location", "Gratis, tanya kasir": "Free, ask the cashier", "dari 320 ulasan": "from 320 reviews", "18rb": "18k", "kopi susu senja": "sunset milk coffee", "5 mnt": "5 min", "rata-rata sajian": "average serve time", "Promo minggu ini": "This week’s promo", "Beli 2 kopi susu senja,": "Buy 2 Kopi Susu Senja,", "gratis 1 pisang goreng.": "get 1 fried banana free.", "Berlaku tiap hari sampai Minggu malam, makan di tempat atau bawa pulang. Sebut kode": "Every day until Sunday night, dine in or take away. Mention code", "di kasir atau WhatsApp.": "at the counter or on WhatsApp.", "Ambil promonya": "Claim the promo", "Menu andalan,": "House favourites,", "bukan menu panjang.": "not a long menu.", "Tiga yang paling sering dipesan, bisa langsung masuk keranjang. Menu lengkapnya ada di halaman menu.": "The three most ordered, straight into your cart. The full menu lives on the menu page.", "Espresso double, susu segar, gula aren tipis. Manisnya di belakang, kopinya tetap terasa.": "Double espresso, fresh milk, a touch of palm sugar. Sweet at the back, coffee up front.", "/ gelas": "/ glass", "+ Keranjang": "+ Cart", "Manual brew harian": "Daily manual brew", "Biji berganti tiap minggu dari roaster lokal. Tanya barista hari ini lagi seduh apa.": "Beans rotate weekly from a local roaster. Ask the barista what's brewing today.", "/ cangkir": "/ cup", "Paket pagi: roti + kopi": "Morning bundle: toast + coffee", "Sampai jam 11. Roti bakar mentega gula, kopi tubruk atau kopi susu.": "Until 11. Butter-sugar toast, tubruk coffee or milk coffee.", "/ paket": "/ bundle", "Kata yang": "Words from", "sudah mampir.": "those who dropped by.", "Ulasan pelanggan dari meja-meja kami.": "Customer reviews from our tables.", "“Wifi kencang, kopinya nggak kalah. Jadi kantor kedua tiap sore.”": "“Fast wifi, coffee to match. My second office every afternoon.”", "kerja remote, langganan": "remote worker, regular", "“Kopi susu senjanya pas, nggak kemanisan. Terasnya enak buat ngobrol lama.”": "“The sunset milk coffee is just right, not too sweet. The terrace is great for long talks.”", "datang bareng teman": "came with friends", "“Reservasi lewat WA cepat dibalas. Meja jendela jam lima sore itu juara.”": "“WhatsApp reservations get quick replies. The window table at five is unbeatable.”", "reservasi akhir pekan": "weekend reservation", "Paket buat": "Bundles for", "yang sering datang.": "frequent visitors.", "Bayar di kasir, kartu paket disimpan atas nama kamu.": "Pay at the counter, your bundle card is kept under your name.", "Singgah": "Drop-in", "Rp75rb": "Rp75k", "5 kopi susu": "5 milk coffees", "Berlaku 30 hari": "Valid 30 days", "Bisa dibagi teman": "Shareable with friends", "Ambil Singgah": "Get Drop-in", "Nongkrong": "Hangout", "Rp140rb": "Rp140k", "10 minuman apa saja": "10 drinks of any kind", "Berlaku 60 hari": "Valid 60 days", "Gratis 1 roti bakar": "Free 1 toast", "Ambil Nongkrong": "Get Hangout", "Paling laku": "Best seller", "Langganan": "Regular", "Rp250rb": "Rp250k", "20 minuman apa saja": "20 drinks of any kind", "Berlaku 90 hari": "Valid 90 days", "Meja prioritas sore": "Priority table in the afternoon", "Gratis manual brew bulanan": "Free monthly manual brew", "Ambil Langganan": "Get Regular", "Menu lengkap,": "Full menu,", "pilih, masukkan,": "pick, add,", "kirim.": "send.", "Klik item buat detail dan pilihan gula/suhu. Checkout langsung ke WhatsApp, bayar di kasir atau QRIS.": "Tap an item for details and sugar/temperature options. Checkout goes straight to WhatsApp, pay at the counter or QRIS.", "Semua": "All", "Kopi": "Coffee", "Non-kopi": "Non-coffee", "Makanan": "Food", "Paket": "Bundles", "Suasananya": "The vibe", "begini.": "looks like this.", "Teras, bar seduh, meja jendela. Datang sore, cahaya jendelanya paling bagus.": "Terrace, brew bar, window tables. Come in the afternoon, the window light is best.", "Teras": "Terrace", "luar ruang": "outdoors", "Bar seduh": "Brew bar", "duduk dekat barista": "sit near the barista", "Jendela": "Window", "spot kerja favorit": "favourite work spot", "Biji minggu ini": "This week's beans", "ganti tiap Senin": "changes every Monday", "Tuang susu": "Milk pour", "latte art sederhana": "simple latte art", "Ruang dalam": "Indoors", "AC, tenang": "AC, quiet", "Mau duduk di spot jendela?": "Want the window spot?", "Reservasi dulu, mejanya kami simpan 15 menit dari jam yang kamu pilih.": "Reserve first, we hold your table 15 minutes past your chosen time.", "Reservasi meja,": "Reserve a table,", "tanpa antre.": "no queue.", "Isi formnya, kirim ke WhatsApp kami. Konfirmasi dibalas di jam buka, biasanya di bawah 15 menit.": "Fill the form, send it to our WhatsApp. Confirmation replies during opening hours, usually under 15 minutes.", "Nama": "Name", "Tanggal": "Date", "Jam": "Time", "Pilih jam": "Pick a time", "Jumlah orang": "Guests", "Area": "Area", "Ruang dalam (AC)": "Indoors (AC)", "Meja jendela": "Window table", "Dekat bar": "Near the bar", "Catatan (opsional)": "Notes (optional)", "Kirim reservasi via WhatsApp": "Send reservation via WhatsApp", "Sore akhir pekan cepat penuh. Reservasi minimal 2 jam sebelumnya ya.": "Weekend afternoons fill fast. Please reserve at least 2 hours ahead.", "Parkir motor di depan, mobil di lahan samping. Gratis buat pelanggan.": "Motorbikes out front, cars in the side lot. Free for customers.", "Buka di Google Maps": "Open in Google Maps", "Kedai kecil,": "Small cafe,", "niatnya besar.": "big intentions.", "Mulai dari gerobak kopi di pinggir jalan, sekarang punya teras, bar seduh, dan langganan yang hafal pesanannya sendiri.": "Started as a roadside coffee cart, now with a terrace, brew bar, and regulars who know their order by heart.", "Kami percaya kopi enak nggak harus mahal, dan tempat nongkrong enak nggak harus berisik.": "We believe good coffee should not be expensive, and a good hangout spot should not be loud.", "Biji kami ambil dari roaster lokal, disangrai kecil-kecilan supaya selalu segar. Menu ditulis pendek karena kami lebih suka sedikit tapi benar-benar dikuasai. Wifi kencang dan colokan di tiap meja karena banyak langganan kami kerja dari sini.": "Our beans come from local roasters, roasted in small batches to stay fresh. The menu is short because we prefer a few things done properly. Fast wifi and outlets at every table, because many regulars work from here.", "mulai dari gerobak": "started as a cart", "meja, 3 area duduk": "tables, 3 seating areas", "ulasan bintang lima": "five-star reviews", "Lihat menu": "See menu", "Chat kami": "Chat with us", "Yang sering": "Frequently", "ditanyakan.": "asked.", "Nggak ketemu jawabannya? Chat saja, dibalas jam buka.": "No answer here? Just chat, replies during opening hours.", "Chat WhatsApp": "Chat on WhatsApp", "Ada wifi dan colokan?": "Is there wifi and outlets?", "Ada. Wifi gratis buat pelanggan, colokan di hampir semua meja. Password tanya kasir.": "Yes. Free wifi for customers, outlets at almost every table. Ask the cashier for the password.", "Bisa reservasi meja?": "Can I reserve a table?", "Bisa, lewat halaman reservasi atau chat WhatsApp minimal 2 jam sebelumnya. Sore akhir pekan cepat penuh.": "Yes, via the reservations page or WhatsApp at least 2 hours ahead. Weekend afternoons fill fast.", "Parkir motor dan mobil?": "Motorbike and car parking?", "Motor di depan kedai, mobil di lahan samping. Gratis buat pelanggan.": "Motorbikes in front, cars in the side lot. Free for customers.", "Bisa bayar QRIS?": "Can I pay with QRIS?", "Bisa, semua e-wallet dan bank lewat QRIS. Tunai juga diterima.": "Yes, all e-wallets and banks via QRIS. Cash accepted too.", "Boleh bawa laptop lama-lama?": "Can I work on my laptop for hours?", "Boleh. Ambil paket Langganan kalau hampir tiap hari, jatuhnya lebih murah.": "Of course. Take the Regular bundle if you come almost daily, it works out cheaper.", "Bisa pesan buat acara?": "Can I book for an event?", "Bisa, area teras muat 20 orang. Chat kami buat paket acara dan menu khusus.": "Yes, the terrace fits 20 people. Chat with us for event bundles and a special menu.", "Senja ini,": "This sunset,", "ngopi di sini?": "coffee here?", "Pesan sekarang": "Order now", "Sen–Kam 08.00–22.00": "Mon–Thu 08.00–22.00", "Jum–Min 08.00–23.00": "Fri–Sun 08.00–23.00", "Jelajahi": "Explore", "Menu lengkap": "Full menu", "Galeri suasana": "Gallery", "Tentang kami": "About us", "Pesan": "Order", "QRIS · tunai · transfer": "QRIS · cash · transfer", "Ikuti": "Follow", "Biji baru tiap Senin": "New beans every Monday", "Contoh karya template · data & harga contoh · foto lisensi pihak ketiga": "Template sample · sample data & prices · third-party licensed photos", "Ke atas ↑": "Back to top ↑", "Keranjangmu": "Your cart", "Tipe": "Type", "Makan di tempat": "Dine in", "Bawa pulang": "Take away", "Ambil sendiri": "Pickup", "Pesanan diteruskan ke WhatsApp kedai. Bayar di kasir, QRIS, atau transfer setelah dikonfirmasi.": "Your order goes to the cafe WhatsApp. Pay at the counter, QRIS, or transfer after confirmation.", "Suhu": "Temperature", "Es": "Iced", "Panas": "Hot", "Level gula": "Sugar level", "Tanpa gula": "No sugar", "Sedikit": "Less", "Normal": "Normal", "+ Masuk keranjang": "+ Add to cart", "Cari menu… mis. matcha": "Search menu… e.g. matcha", "Cari menu": "Search menu", "Nama kamu": "Your name", "Mis. butuh colokan, ulang tahun, bawa anak…": "E.g. need an outlet, birthday, bringing kids…", "Tutup": "Close", "Detail menu": "Menu detail", "Kurangi": "Decrease", "Tambah": "Increase", "Navigasi bawah": "Bottom navigation", "Secangkir kopi di meja kedai": "A cup of coffee on the cafe table", "Kopi susu": "Milk coffee", "Seduh manual": "Manual brew", "Roti bakar": "Toast", "Teras kedai": "Cafe terrace", "Meja dekat jendela": "Window table", "Biji kopi": "Coffee beans", "Menuang susu": "Pouring milk", "Interior kedai": "Cafe interior", "Interior Kopi Senja": "Kopi Senja interior"};
const CATS_EN={semua:'All',kopi:'Coffee',nonkopi:'Non-coffee',makanan:'Food',paket:'Bundles'};
const _origText=new WeakMap(),_origAttr=new WeakMap();
function tr(s){return LANG==='en'?(EN[s]||s):s}
function applyLang(){
  document.documentElement.lang=LANG;
  document.title=LANG==='en'?'Kopi Senja — Coffee Shop & Slow Space':'Kopi Senja — Kedai Kopi & Ruang Santai';
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    if(n.parentElement&&n.parentElement.closest('.lang-toggle,.lang-nav,#menu-grid,#cart-items,.live-status,#hours,#cd'))return;
    if(!_origText.has(n))_origText.set(n,n.nodeValue);
    const orig=_origText.get(n),key=orig.trim();
    n.nodeValue=LANG==='en'&&EN[key]?orig.replace(key,EN[key]):orig;
  });
  $$('[placeholder],[aria-label],[alt]').forEach(el=>{
    if(!_origAttr.has(el))_origAttr.set(el,{});
    const store=_origAttr.get(el);
    ['placeholder','aria-label','alt'].forEach(a=>{
      if(!el.hasAttribute(a))return;
      if(!(a in store))store[a]=el.getAttribute(a);
      el.setAttribute(a,LANG==='en'?(EN[store[a]]||store[a]):store[a]);
    });
  });
  $$('.lang-toggle button').forEach(b=>{b.classList.toggle('on',b.dataset.lang===LANG);b.setAttribute('aria-pressed',b.dataset.lang===LANG)});
  $$('.lang-nav-label').forEach(el=>el.textContent=LANG==='en'?'ID':'EN');
  $$('a[href*="wa.me"][href*="text="]').forEach(a=>{
    if(!a.dataset.hrefId)a.dataset.hrefId=a.getAttribute('href');
    a.setAttribute('href',LANG==='en'?a.dataset.hrefId.replace(/text=[^&]*/,'text='+encodeURIComponent('Hi Kopi Senja, I would like the '+a.textContent.replace(/^Get /,'')+' bundle')):a.dataset.hrefId);
  });
  renderMenu();renderCart();status();countdown();
}
function setLang(l){LANG=l;localStorage.setItem('senja-lang',l);applyLang()}
function toggleLang(){setLang(LANG==='en'?'id':'en')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b)setLang(b.dataset.lang)});
function noteEn(note){return note.replace('Es','Iced').replace('Panas','Hot').replace('gula tanpa gula','no sugar').replace('gula sedikit','less sugar').replace('gula normal','normal sugar')}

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
  const items=MENU.filter(m=>(cat==='semua'||m.cat===cat)&&(m.name+' '+m.desc+' '+(m.descEn||'')).toLowerCase().includes(query));
  $('#menu-grid').innerHTML=items.length?items.map(m=>`
  <article class="item">
    <div class="ph" onclick="openDetail('${m.id}')"><img src="${m.img}" alt="${m.name}" loading="lazy">${m.tag?`<span class="badge tag">${LANG==='en'?(m.tagEn||m.tag):m.tag}</span>`:''}</div>
    <div class="body"><h3 onclick="openDetail('${m.id}')">${m.name}</h3><p>${LANG==='en'?(m.descEn||m.desc):m.desc}</p>
    <div class="meta">${(LANG==='en'?(m.metaEn||m.meta):m.meta).map(x=>`<span class="chip">${x}</span>`).join('')}</div>
    <div class="foot"><span class="amt">${rp(m.price)}</span><button class="add" onclick="addCart('${m.id}')">+ Keranjang</button></div></div>
  </article>`).join(''):`<div class="empty" style="grid-column:1/-1">${LANG==='en'?'<b>Not found.</b>Try another word, or ask the cashier — the handwritten menu is sometimes longer.':'<b>Nggak ketemu.</b>Coba kata lain, atau tanya kasir — menu tulis tangan kadang lebih panjang.'}</div>`;
  $('#menu-count').textContent=items.length+(LANG==='en'?' items':' item');
}
$$('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('#cats button').forEach(x=>x.classList.toggle('on',x===b));renderMenu()});
$('#search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();renderMenu()});
/* detail modal */
let detailId=null,detailQty=1,detailOpts={};
function openDetail(id){
  const m=MENU.find(x=>x.id===id);detailId=id;detailQty=1;detailOpts={suhu:'Es',gula:'Normal'};
  $('#d-img').src=m.img;$('#d-name').textContent=m.name;$('#d-desc').textContent=LANG==='en'?(m.descEn||m.desc):m.desc;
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
  saveCart();toast(MENU.find(m=>m.id===id).name+(LANG==='en'?' added to cart':' masuk keranjang'));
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
  <div class="ci"><img src="${m.img}" alt=""><div><b>${m.name}</b><span>${rp(m.price)}${c.note?' · '+(LANG==='en'?noteEn(c.note):c.note):''}</span>
  <div class="qty"><button onclick="setQty('${c.key}',-1)" aria-label="Kurangi">−</button><b>${c.qty}</b><button onclick="setQty('${c.key}',1)" aria-label="Tambah">+</button></div></div>
  <b>${rp(m.price*c.qty)}</b></div>`}).join('')
  :`<div class="cart-empty">${LANG==='en'?'<b>Your cart is empty.</b>The favourites are waiting on the menu page.':'<b>Keranjang kosong.</b>Menu andalannya nunggu di halaman menu.'}<br><br><button class="btn small" data-go="menu" onclick="closeCart()">${LANG==='en'?'See menu':'Lihat menu'}</button></div>`;
  $('#cart-total').textContent=rp(cartTotal());
  $('#checkout').disabled=!cart.length;
}
function openCart(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeCart(){$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))$('#scrim').classList.remove('on')}
$('#scrim').onclick=()=>{closeCart();closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal()}});
$('#checkout').onclick=()=>{
  const name=$('#co-name').value.trim(),type=$('#co-type').value;
  const typeEn={'Makan di tempat':'Dine in','Bawa pulang':'Take away','Ambil sendiri':'Pickup'}[type]||type;
  const lines=cart.map(c=>{const m=MENU.find(x=>x.id===c.id);return`- ${m.name} x${c.qty}${c.note?' ('+(LANG==='en'?noteEn(c.note):c.note)+')':''} = ${rp(m.price*c.qty)}`});
  const msg=LANG==='en'?`Hi Kopi Senja, I would like to order (${typeEn}):\n${lines.join('\n')}\nTotal: ${rp(cartTotal())}${name?'\nName: '+name:''}`:`Halo Kopi Senja, saya mau pesan (${type}):\n${lines.join('\n')}\nTotal: ${rp(cartTotal())}${name?'\nNama: '+name:''}`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
};
/* toast */
let toastT;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2400)}
/* live status + hours */
const HOURS=[[8,22],[8,22],[8,22],[8,22],[8,22],[8,23],[8,23]]; // Sen..Min
const DAYS=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];const DAYS_EN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function status(){
  const now=new Date();const idx=(now.getDay()+6)%7;const[o,c]=HOURS[idx];
  const h=now.getHours()+now.getMinutes()/60;const open=h>=o&&h<c;
  const txt=LANG==='en'?(open?`Open now · closes ${String(c).padStart(2,'0')}.00`:`Closed · opens ${String(o).padStart(2,'0')}.00`):(open?`Buka sekarang · tutup ${String(c).padStart(2,'0')}.00`:`Tutup · buka ${String(o).padStart(2,'0')}.00`);
  $$('.live-status').forEach(el=>{el.innerHTML=`<span class="dot${open?'':' closed'}"></span>${txt}`});
  $('#hours').innerHTML=DAYS.map((d,i)=>`<div class="${i===idx?'today':''}"><span>${LANG==='en'?DAYS_EN[i]:d}${i===idx?(LANG==='en'?' · today':' · hari ini'):''}</span><span>${String(HOURS[i][0]).padStart(2,'0')}.00–${String(HOURS[i][1]).padStart(2,'0')}.00</span></div>`).join('');
}
status();setInterval(status,60000);
/* promo countdown to Sunday 23:00 */
function countdown(){
  const now=new Date();const end=new Date(now);end.setDate(now.getDate()+((7-now.getDay())%7));end.setHours(23,0,0,0);
  if(end<now)end.setDate(end.getDate()+7);
  let s=Math.max(0,Math.floor((end-now)/1000));
  const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;
  $('#cd').innerHTML=[[d,LANG==='en'?'days':'hari'],[h,LANG==='en'?'hrs':'jam'],[m,LANG==='en'?'min':'menit'],[ss,LANG==='en'?'sec':'detik']].map(([v,l])=>`<div><b>${String(v).padStart(2,'0')}</b><span>${l}</span></div>`).join('');
}
countdown();setInterval(countdown,1000);
/* reservasi */
let seats=2;
$$('#seats button').forEach(b=>b.onclick=()=>{seats=+b.dataset.n;$$('#seats button').forEach(x=>x.classList.toggle('on',x===b))});
$('#res-date').min=new Date().toISOString().slice(0,10);
$('#res-form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#res-name').value.trim(),date=$('#res-date').value,time=$('#res-time').value,area=$('#res-area').value,note=$('#res-note').value.trim();
  if(!name||!date||!time){toast(LANG==='en'?'Please fill in name, date, and time first':'Isi nama, tanggal, dan jam dulu ya');return}
  const tgl=new Date(date+'T00:00').toLocaleDateString(LANG==='en'?'en-GB':'id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const areaEn={'Ruang dalam (AC)':'Indoors (AC)','Teras':'Terrace','Meja jendela':'Window table','Dekat bar':'Near the bar'}[area]||area;
  const msg=LANG==='en'?`Hi Kopi Senja, I would like to reserve a table:\nName: ${name}\nDate: ${tgl}\nTime: ${time}\nGuests: ${seats}\nArea: ${areaEn}${note?'\nNotes: '+note:''}`:`Halo Kopi Senja, saya mau reservasi meja:\nNama: ${name}\nTanggal: ${tgl}\nJam: ${time}\nJumlah: ${seats} orang\nArea: ${area}${note?'\nCatatan: '+note:''}`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
  toast(LANG==='en'?'Reservation ready in WhatsApp':'Reservasi disiapkan di WhatsApp');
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
applyLang();
const start=(location.hash||'#beranda').slice(1);
go(['beranda','menu','galeri','reservasi','tentang'].includes(start)?start:'beranda');
if(location.search.includes('demo-cart')){cart=[{key:'ks|Es · gula normal',id:'ks',qty:2,note:'Es · gula normal'},{key:'pg|',id:'pg',qty:1,note:''}];renderCart();document.querySelector('.drawer').style.transition='none';openCart()}
/* footer wordmark: warm glow + letters near pointer rise, subtle */
(function(){
  const wm=document.querySelector('.wordmark');if(!wm)return;
  const letters=[...wm.textContent].map(ch=>{const sp=document.createElement('span');sp.textContent=ch===' '?' ':ch;return sp});
  wm.textContent='';letters.forEach(sp=>wm.appendChild(sp));
  const clock=document.querySelector('#foot-clock');
  const tick=()=>{if(clock)clock.textContent='Bintan '+new Date().toLocaleTimeString(LANG==='en'?'en-GB':'id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.')};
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
