/* ── PAGES ── */
const PAGES=['home','stock','service','finance','about','contact','confirm'];
function showPage(id){
  PAGES.forEach(p=>{
    const el=document.getElementById('page-'+p);
    const nl=document.getElementById('nl-'+p);
    if(el) el.classList.toggle('active',p===id);
    if(nl) nl.classList.toggle('active',p===id);
  });
  window.scrollTo({top:0,behavior:'smooth'});
  if(id==='stock'){
    activeFilter='all';
    document.querySelectorAll('.filter-btn').forEach((b,i)=>{
      b.classList.toggle('active',i===0);
      b.style.background='';b.style.color='';b.style.borderColor='';
    });
    buildStockGrid('all');
  }
}

/* ── SCROLL SHADOW ── */
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>20);
});

/* ── MOBILE MENU ── */
function toggleMenu(){
  const m=document.getElementById('mobile-menu');
  m.style.display=m.style.display==='none'?'block':'none';
}

/* ── STOCK DATA (40 cars) ── */
// categories: 'new' | 'approved' | types: 'suv' | 'sports' | 'saloon' | 'open'
const STOCK=[
  // ── FERRARI ──
  {make:'Ferrari',model:'488 Pista',spec:'720 bhp · V8 Twin-Turbo · 0–100 in 2.85s · Rosso Corsa',price:'AED 1,150,000',img:'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&q=75',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Ferrari',model:'SF90 Stradale',spec:'1,000 bhp · PHEV V8 · 0–100 in 2.5s · Rosso Fuoco',price:'AED 2,400,000',img:'https://exoticcars.ae/uploads/cars/ferrari-sf90-stradale-assetto-fiorano/main109707.jpg',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Ferrari',model:'F8 Tributo',spec:'720 bhp · 3.9L V8 · 0–100 in 2.9s · Giallo Modena',price:'AED 980,000',img:'https://scontent.fdxb3-1.fna.fbcdn.net/v/t39.30808-6/470659616_18326809813081055_6095569960284358103_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_ohc=dI7ABqvSHj4Q7kNvwH9HwHv&_nc_oc=Adn4o1_Ob8vGAb7wHywWII72aaVpaH7-Vna386Yp-MXsAYNSg1ZVz4RuY1PJ38D5i1E4dLcag7iqUSPohO3Tmw8q&_nc_zt=23&_nc_ht=scontent.fdxb3-1.fna&_nc_gid=XqlV1uJBBoZ19AgaZdWs1w&_nc_ss=8&oh=00_Afx3iZDLoGnW0JOI2hZGbcQZlZqzzYCI-kFoXRreoPYCDA&oe=69C0C388',tag:'Elite Approved',cat:'approved',type:'sports'},
  {make:'Ferrari',model:'Roma Spider',spec:'620 bhp · V8 · 0–100 in 3.4s · Blu Corsa · Convertible',price:'AED 1,320,000',img:'https://hips.hearstapps.com/hmg-prod/images/ferrari-roma-spider-4-64137a8fda02d.jpg?crop=0.606xw:0.461xh;0.171xw,0.303xh&resize=1200:*',tag:'Brand New',cat:'new',type:'open'},

  // ── LAMBORGHINI ──
  {make:'Lamborghini',model:'Urus S',spec:'650 bhp · 4.0L V8 · 0–100 in 3.5s · Verde Mantis',price:'AED 960,000',img:'https://img-ik.cars.co.za/news-site-za/images/2022/09/ususs-1.jpg?tr=w-1200,h-800',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Lamborghini',model:'Huracán EVO',spec:'640 bhp · 5.2L V10 · 0–100 in 2.9s · Arancio Borealis',price:'AED 1,080,000',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB4NcNXHM-M9mfUJw7xw4YhgtEaIKvm4K0Qw&s',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Lamborghini',model:'Urus Performante',spec:'666 bhp · V8 · 0–100 in 3.3s · Grigio Lynx',price:'AED 1,100,000',img:'https://www.dubicars.com/images/568d23/r_960x540/generations/generation_64a6696eaa778_lamborghini-urus-exterior-front-left-angled.jpg?6',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Lamborghini',model:'Huracán STO',spec:'640 bhp · V10 · 0–100 in 3.0s · Bianco Monocerus',price:'AED 1,350,000',img:'https://scontent.fdxb3-4.fna.fbcdn.net/v/t39.30808-6/487404505_9443306029038755_4563986515916098156_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_ohc=bzITjKSsm08Q7kNvwEyeupk&_nc_oc=AdmDV7nFzdMJRmRqyBwvNEL8HpMzEkBm9WeejxG6foJptV-b1PrQdb4LFh9qWczutkEuxjMQNEJUyRIRYxOOwpEF&_nc_zt=23&_nc_ht=scontent.fdxb3-4.fna&_nc_gid=Sy9MyP1X09v0-4M7wfjxlQ&_nc_ss=8&oh=00_AfydY8TreyYt3n11Q8gZa84Dz8ycu-un7ZkYFTc-_6FWzg&oe=69C0A3A0',tag:'Elite Approved',cat:'approved',type:'sports'},

  // ── ROLLS-ROYCE ──
  {make:'Rolls-Royce',model:'Ghost',spec:'563 bhp · V12 · 0–100 in 4.8s · Arctic White',price:'AED 2,100,000',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE5OkrZmYDzzx7LbgeNwe4nwq_NrHKvCqfOA&s',tag:'Elite Approved',cat:'approved',type:'saloon'},
  {make:'Rolls-Royce',model:'Cullinan',spec:'563 bhp · V12 · 0–100 in 5.2s · Gunmetal Grey',price:'AED 2,850,000',img:'https://img.jamesedition.com/listing_images/2025/12/04/16/58/31/50cf7b5d-0d96-4094-86f0-d2165bbf8861/je/1100xxs.jpg',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Rolls-Royce',model:'Spectre',spec:'577 bhp · Electric · 0–100 in 4.5s · Black Diamond',price:'AED 3,200,000',img:'https://redrent.ae/wp-content/uploads/2025/07/rolls-royce-spectre-1.webp',tag:'Brand New',cat:'new',type:'saloon'},
  {make:'Rolls-Royce',model:'Dawn',spec:'563 bhp · V12 · 0–100 in 4.9s · Andalucian White · Convertible',price:'AED 2,400,000',img:'https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&q=75',tag:'Elite Approved',cat:'approved',type:'open'},

  // ── BENTLEY ──
  {make:'Bentley',model:'Continental GT',spec:'542 bhp · 6.0L W12 · 0–100 in 3.7s · Midnight Emerald',price:'AED 1,350,000',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGTLsE5S-MqCt56DqHkU2L2IJhAyCq4tcOWg&s',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Bentley',model:'Bentayga EWB',spec:'542 bhp · W12 · 0–100 in 4.5s · Beluga Black',price:'AED 1,620,000',img:'https://www.topgear.com/sites/default/files/cars-car/image/2025/06/1-Bentley-Bentayga-Speed-review-2025-UK_0.jpg',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Bentley',model:'Flying Spur',spec:'542 bhp · W12 · 0–100 in 3.8s · Glacier White',price:'AED 1,180,000',img:'https://scontent.fdxb3-2.fna.fbcdn.net/v/t39.30808-6/480594819_646883164697532_1370039747488155447_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=100&ccb=1-7&_nc_sid=e06c5d&_nc_ohc=6SAOES1di3wQ7kNvwFB3dEA&_nc_oc=Adr9XeKlzs3QQhzXbGwNEfcS4ZiEqpjPUSFegARV8vFMnxxEVSTgXddpE2q4tQG8OjUujp9Lni9ggavclHtndHfe&_nc_zt=23&_nc_ht=scontent.fdxb3-2.fna&_nc_gid=4zlOFRFN9qghgHwaeWfH0g&_nc_ss=8&oh=00_AfzHkX7Pgc458RRocy7KzQlDySTZ81TXvJn7q6oIGhz9aQ&oe=69C0A12F',tag:'Brand New',cat:'new',type:'saloon'},
  {make:'Bentley',model:'GTC Speed',spec:'659 bhp · 6.0L W12 · 0–100 in 3.6s · Viridian · Convertible',price:'AED 1,750,000',img:'https://scontent.fdxb3-2.fna.fbcdn.net/v/t39.30808-6/495362082_9975051812541522_3492315284159967195_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=100&ccb=1-7&_nc_sid=e06c5d&_nc_ohc=bFUAin4zUF0Q7kNvwFsmFKD&_nc_oc=AdohV0KDlbAP-iB_qdVjgdrg-e-aod2whcoDKlahBmn0fjxzJIB89KvkOg7BGfVDuz6TK1rjpPim7sdihNyibWkn&_nc_zt=23&_nc_ht=scontent.fdxb3-2.fna&_nc_gid=EzIUtQ_iVns68m3AIkLTcA&_nc_ss=8&oh=00_Afyqv69xo6P7_zuUGCU-jhoJHfzt-tPIBdgfjvB80OMjdg&oe=69C0C087',tag:'Elite Approved',cat:'approved',type:'open'},

  // ── PORSCHE ──
  {make:'Porsche',model:'911 Turbo S',spec:'650 bhp · 3.8L Flat-6 · 0–100 in 2.7s · GT Silver',price:'AED 780,000',img:'https://images.unsplash.com/photo-1617814065893-9eaa1b55a92d?w=800&q=80',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Porsche',model:'Cayenne Turbo GT',spec:'640 bhp · V8 · 0–100 in 3.3s · Jet Black Metallic',price:'AED 620,000',img:'https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Porsche',model:'Panamera Turbo S',spec:'620 bhp · V8 · 0–100 in 3.1s · Carmine Red',price:'AED 580,000',img:'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&q=80',tag:'Brand New',cat:'new',type:'saloon'},
  {make:'Porsche',model:'911 GT3 RS',spec:'525 bhp · 4.0L Flat-6 · 0–100 in 3.2s · Python Green',price:'AED 960,000',img:'https://images.unsplash.com/photo-1669221090279-bc3cbbeb5397?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'sports'},
  {make:'Porsche',model:'Taycan Turbo S',spec:'761 bhp · Electric · 0–100 in 2.8s · Frozen Blue',price:'AED 590,000',img:'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80',tag:'Brand New',cat:'new',type:'saloon'},

  // ── ASTON MARTIN ──
  {make:'Aston Martin',model:'DB12',spec:'671 bhp · V8 Twin-Turbo · 0–100 in 3.5s · Onyx Black',price:'AED 1,050,000',img:'https://images.unsplash.com/photo-1692288046490-6dfc6a3c6d3b?w=800&q=80',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Aston Martin',model:'DBX707',spec:'707 bhp · V8 · 0–100 in 3.3s · Satin Xenon Grey',price:'AED 1,200,000',img:'https://images.unsplash.com/photo-1669214668570-cfd6a8d36c2d?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Aston Martin',model:'Vantage F1 Edition',spec:'528 bhp · V8 · 0–100 in 3.6s · Lime Essence',price:'AED 760,000',img:'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'sports'},

  // ── MERCEDES-BENZ ──
  {make:'Mercedes-Benz',model:'G63 AMG',spec:'585 bhp · V8 Biturbo · 0–100 in 4.5s · Obsidian Black',price:'AED 680,000',img:'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Mercedes-Benz',model:'S63 AMG',spec:'612 bhp · V8 PHEV · 0–100 in 3.3s · High-Tech Silver',price:'AED 540,000',img:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',tag:'Brand New',cat:'new',type:'saloon'},
  {make:'Mercedes-Benz',model:'AMG GT 63 S',spec:'630 bhp · V8 · 0–100 in 3.2s · Selenite Grey',price:'AED 620,000',img:'https://images.unsplash.com/photo-1583267746897-2cf415887172?w=800&q=80',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Mercedes-Benz',model:'GLS 63 AMG',spec:'604 bhp · V8 · 0–100 in 4.2s · Designo Diamond White',price:'AED 490,000',img:'https://images.unsplash.com/photo-1592853625601-bb9d23da12a5?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'suv'},
  {make:'Mercedes-Benz',model:'SL 63 AMG',spec:'585 bhp · V8 · 0–100 in 3.6s · Patagonia Red · Roadster',price:'AED 720,000',img:'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',tag:'Brand New',cat:'new',type:'open'},

  // ── BMW ──
  {make:'BMW',model:'M8 Competition',spec:'625 bhp · 4.4L V8 · 0–100 in 3.0s · Frozen Arctic Grey',price:'AED 480,000',img:'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'sports'},
  {make:'BMW',model:'X7 M60i',spec:'530 bhp · V8 · 0–100 in 4.7s · Mineral White',price:'AED 390,000',img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'BMW',model:'M5 CS',spec:'635 bhp · V8 · 0–100 in 3.0s · Frozen Deep Green',price:'AED 520,000',img:'https://images.unsplash.com/photo-1617814065893-9eaa1b55a92d?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'saloon'},

  // ── MASERATI ──
  {make:'Maserati',model:'GranTurismo Trofeo',spec:'550 bhp · 3.0L V6 Nettuno · 0–100 in 3.5s · Rosso Vincente',price:'AED 620,000',img:'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80',tag:'Brand New',cat:'new',type:'sports'},
  {make:'Maserati',model:'Grecale Trofeo',spec:'530 bhp · V6 · 0–100 in 3.8s · Blu Emozione',price:'AED 420,000',img:'https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Maserati',model:'Quattroporte Trofeo',spec:'580 bhp · V8 · 0–100 in 4.5s · Grigio Maratea',price:'AED 480,000',img:'https://images.unsplash.com/photo-1583267746897-2cf415887172?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'saloon'},

  // ── LAND ROVER ──
  {make:'Land Rover',model:'Range Rover SV',spec:'530 bhp · V8 · 0–100 in 5.1s · Batumi Gold',price:'AED 560,000',img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},
  {make:'Land Rover',model:'Defender 110 V8',spec:'525 bhp · V8 · 0–100 in 5.0s · Santorini Black',price:'AED 380,000',img:'https://images.unsplash.com/photo-1592853625601-bb9d23da12a5?w=800&q=80',tag:'Elite Approved',cat:'approved',type:'suv'},

  // ── LINCOLN ──
  {make:'Lincoln',model:'Navigator Black Label',spec:'440 bhp · 3.5L V6 · 0–100 in 5.8s · Infinite Black',price:'AED 340,000',img:'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=800&q=80',tag:'Brand New',cat:'new',type:'suv'},

  // ── FIAT ──
  {make:'Fiat',model:'500 Abarth',spec:'165 bhp · 1.4L Turbo · 0–100 in 6.7s · Scorpione Black',price:'AED 95,000',img:'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80',tag:'Brand New',cat:'new',type:'sports'},
];
// ── ACTIVE FILTER STATE ──
let activeFilter='all';

function buildStockGrid(filter){
  if(filter!==undefined) activeFilter=filter;
  const g=document.getElementById('stock-grid');
  if(!g) return;

  const filtered=STOCK.filter(c=>{
    if(activeFilter==='all') return true;
    if(activeFilter==='new') return c.cat==='new';
    if(activeFilter==='approved') return c.cat==='approved';
    return c.type===activeFilter; // suv | sports | saloon | open
  });

  if(filtered.length===0){
    g.innerHTML=`<div style="grid-column:1/-1;padding:80px;text-align:center;background:var(--white)">
      <div style="font-family:'Cormorant Garamond',serif;font-size:28px;color:var(--stone);margin-bottom:8px">No vehicles found</div>
      <p style="font-size:13px;color:var(--sand)">Try a different filter or contact us to source your vehicle.</p>
    </div>`;
  } else {
    g.innerHTML=filtered.map(c=>`
      <div class="car-card" onclick="openOrderModal('${c.make} ${c.model}','${c.price}','${c.img}','${c.spec}')">
        <div class="car-thumb">
          <img src="${c.img}" alt="${c.make} ${c.model}" loading="lazy">
          <div class="car-badge-tag${c.tag==='Elite Approved'?' approved':''}">${c.tag}</div>
        </div>
        <div class="car-body">
          <div class="car-make">${c.make}</div>
          <div class="car-model">${c.model}</div>
          <div class="car-specs">${c.spec}</div>
          <div class="car-footer">
            <div class="car-price">${c.price}</div>
            <span class="car-link">Enquire →</span>
          </div>
        </div>
      </div>`).join('');
  }

  const total=STOCK.length;
  const shown=filtered.length;
  document.getElementById('stock-count').textContent=
    activeFilter==='all'
      ? `Showing all ${total} vehicles`
      : `Showing ${shown} of ${total} vehicles`;
}

/* ── FILTER ── */
function setFilter(btn, filterKey){
  document.querySelectorAll('.filter-btn').forEach(b=>{
    b.classList.remove('active','fa');
    b.style.background='';b.style.color='';b.style.borderColor='';
  });
  btn.classList.add('active');
  buildStockGrid(filterKey);
}

/* ── ORDER MODAL ── */
function openOrderModal(name,price,img,spec){
  document.getElementById('modal-name').textContent=name;
  document.getElementById('modal-price').textContent=price;
  document.getElementById('modal-img').src=img;
  document.getElementById('modal-img').alt=name;
  document.getElementById('order-modal').classList.add('open');
}
function closeOrderModal(){document.getElementById('order-modal').classList.remove('open')}
document.getElementById('order-modal').addEventListener('click',e=>{if(e.target===document.getElementById('order-modal'))closeOrderModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOrderModal()});

/* ── CONFIRM ── */
function showConfirm(){
  document.getElementById('conf-num').textContent=String(Math.floor(1000+Math.random()*8999));
  showPage('confirm');
}

/* init */
buildStockGrid('all');