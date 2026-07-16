/* ---------- Data ---------- */
const photo=id=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;
const products=[
  {name:"Aso Oke Power Blazer",cat:"work",price:98000,badge:"Tailored",img:photo(2842761),desc:"Structured blazer with woven Yoruba-inspired texture and clean boardroom lines.",colors:["#e8d5a3","#5f2436","#111"],sizes:["S","M","L","XL"],rating:4.8,reviews:126,stock:6},
  {name:"Ankara Midi Set",cat:"casual",price:76000,badge:"Weekend",img:photo(8060452),desc:"Two-piece Ankara-inspired set for brunch, creative meetings, and Lagos weekend movement.",colors:["#c4a96e","#587f55","#9b5639"],sizes:["XS","S","M","L"],rating:4.6,reviews:98,stock:14},
  {name:"Owambe Gold Gown",cat:"occasion",price:145000,badge:"Owambe",img:photo(19809165),desc:"Statement occasion look with sculpted shine and wedding guest energy.",colors:["#e8d5a3","#f4efe1","#5f2436"],sizes:["S","M","L"],rating:4.9,reviews:203,stock:3},
  {name:"Lagos Linen Co-ord",cat:"casual",price:62000,badge:"Soft life",img:photo(17729679),desc:"Breathable co-ord for sunny errands, gallery visits, and casual Fridays.",colors:["#f2ede7","#c4a96e","#587f55"],sizes:["S","M","L","XL"],rating:4.5,reviews:64,stock:20},
  {name:"Boardroom Wrap Dress",cat:"work",price:84000,badge:"Work edit",img:photo(17125152),desc:"Presentation-ready wrap dress with a refined neckline and confident fit.",colors:["#111","#5f2436","#e8d5a3"],sizes:["XS","S","M","L","XL"],rating:4.7,reviews:87,stock:9},
  {name:"Asoebi Satin Set",cat:"occasion",price:118000,badge:"Party",img:photo(18783213),desc:"Elegant satin set for reception entrances, birthdays, and evening events.",colors:["#9b5639","#e8d5a3","#2f1a12"],sizes:["S","M","L"],rating:4.8,reviews:151,stock:4},
  {name:"Adire Resort Shirt",cat:"casual",price:54000,badge:"Adire",img:photo(18958576),desc:"Relaxed adire-inspired shirt with bold pattern language and resort styling.",colors:["#17395c","#f2ede7","#111"],sizes:["S","M","L","XL"],rating:4.6,reviews:72,stock:17},
  {name:"Heritage Beaded Bag",cat:"occasion",price:36000,badge:"Accessory",img:photo(20270776),desc:"Hand-finished statement accessory styling designed to lift simple outfits instantly.",colors:["#e8d5a3","#587f55","#5f2436"],sizes:["One size"],rating:4.9,reviews:58,stock:11}
];

/* Nigerian delivery network: state, fee in NGN, delivery window */
const states=[
  {name:"Lagos",fee:2500,days:"1-2 working days"},
  {name:"FCT - Abuja",fee:3500,days:"2-3 working days"},
  {name:"Ogun",fee:3000,days:"2-3 working days"},
  {name:"Oyo",fee:3500,days:"2-4 working days"},
  {name:"Rivers",fee:4000,days:"3-4 working days"},
  {name:"Kano",fee:4500,days:"3-5 working days"},
  {name:"Enugu",fee:4000,days:"3-4 working days"},
  {name:"Delta",fee:4000,days:"3-4 working days"},
  {name:"Kaduna",fee:4500,days:"3-5 working days"},
  {name:"Edo",fee:3800,days:"2-4 working days"},
  {name:"Anambra",fee:4000,days:"3-4 working days"},
  {name:"Other state",fee:5000,days:"4-6 working days"}
];

const promoCodes={
  ASOLUXE18:{type:"percent",value:18,label:"18% off your order"},
  BOARDROOM10:{type:"percent",value:10,label:"10% off your order"},
  SOFTLIFE12:{type:"percent",value:12,label:"12% off your order"},
  LAGOSDROP:{type:"shipping",value:0,label:"Free delivery on this order"}
};

const testimonials=[
  {name:"Chioma A.",city:"Lekki, Lagos",quote:"My Owambe Gold Gown arrived two days before the wedding and it fit like it was made for me. Guests were asking where I bought it before I even sat down.",rating:5},
  {name:"Tunde O.",city:"Abuja",quote:"Ordered the Aso Oke Power Blazer for a client pitch. Quality is no be here-and-there thing, it's genuinely boardroom-ready.",rating:5},
  {name:"Ifeoma N.",city:"Port Harcourt",quote:"The Adire Resort Shirt pattern is even richer in person. Delivery to PH took three days, tracking was straightforward.",rating:4},
  {name:"Bolaji K.",city:"Ibadan",quote:"I've bought three asoebi sets from here for different owambes this year. No wahala, consistent quality every time.",rating:5}
];

const money=n=>"NGN "+n.toLocaleString();
const cart=JSON.parse(localStorage.getItem("asoCart")||"[]");
const wishlist=JSON.parse(localStorage.getItem("asoWishlist")||"[]");
let selectedState=localStorage.getItem("asoState")||"Lagos";
let appliedPromo=localStorage.getItem("asoPromo")||"";
let recentlyViewed=JSON.parse(localStorage.getItem("asoRecent")||"[]");
const qs=s=>document.querySelector(s);
const qsa=s=>document.querySelectorAll(s);

function save(){
  localStorage.setItem("asoCart",JSON.stringify(cart));
  localStorage.setItem("asoWishlist",JSON.stringify(wishlist));
  localStorage.setItem("asoState",selectedState);
  localStorage.setItem("asoPromo",appliedPromo);
  localStorage.setItem("asoRecent",JSON.stringify(recentlyViewed));
  updateCount();
}
function updateCount(){
  const totalItems=cart.reduce((a,b)=>a+b.qty,0);
  qsa("#cartCount").forEach(el=>el.textContent=totalItems);
}
function toast(text){
  let t=qs(".toast");
  if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
  t.textContent=text;t.classList.add("show");
  clearTimeout(t._timer);
  t._timer=setTimeout(()=>t.classList.remove("show"),2200);
}
function stars(rating){
  const full=Math.round(rating);
  return `<span class="stars" aria-label="${rating} out of 5 stars">${"★".repeat(full)}${"☆".repeat(5-full)}</span>`;
}

/* ---------- Product cards ---------- */
function card(p){
  const low=p.stock<=6;
  return `<article class="product" data-cat="${p.cat}">
    <div class="product-media">
      <img src="${p.img}" alt="${p.name} on a Black/African fashion model" loading="lazy">
      <span class="badge">${p.badge}</span>
      ${low?`<span class="stock-flag">Only ${p.stock} left</span>`:""}
      <button class="wish" data-wish="${p.name}" aria-label="Wishlist ${p.name}">${wishlist.includes(p.name)?"Saved":"Save"}</button>
    </div>
    <div class="product-copy">
      <h3>${p.name}</h3>
      <div class="rating-row">${stars(p.rating)}<span class="rating-count">${p.rating} (${p.reviews})</span></div>
      <p>${p.desc}</p>
      <div class="meta"><span class="chip">${p.cat}</span><span class="chip">${p.sizes.join(" / ")}</span></div>
      <div class="swatches">${p.colors.map(c=>`<span class="swatch" style="background:${c}"></span>`).join("")}</div>
      <div class="price">${money(p.price)}</div>
      <div class="product-actions"><button data-add="${p.name}">Add to bag</button><button class="secondary" data-view="${p.name}">Quick view</button></div>
    </div>
  </article>`;
}

function currentProducts(){
  let list=[...products];
  const active=qs(".filter.active");
  if(active&&active.dataset.filter!=="all")list=list.filter(p=>p.cat===active.dataset.filter);
  const search=qs("#searchInput");
  if(search&&search.value.trim()){
    const term=search.value.toLowerCase();
    list=list.filter(p=>(p.name+p.desc+p.cat).toLowerCase().includes(term));
  }
  const sort=qs("#sortSelect");
  if(sort){
    if(sort.value==="low")list.sort((a,b)=>a.price-b.price);
    if(sort.value==="high")list.sort((a,b)=>b.price-a.price);
    if(sort.value==="occasion")list.sort((a,b)=>a.cat==="occasion"?-1:b.cat==="occasion"?1:0);
    if(sort.value==="rated")list.sort((a,b)=>b.rating-a.rating);
  }
  return list;
}

function renderProducts(){
  const grid=qs("[data-products]");
  if(!grid)return;
  const mode=grid.dataset.products;
  const list=mode==="featured"?products.slice(0,3):currentProducts();
  grid.innerHTML=list.map(card).join("")||'<article class="product empty"><h3>No pieces found</h3><p>Try another search or category — or check back, we restock weekly from our Lagos atelier.</p></article>';
  renderRecentlyViewed();
}

/* ---------- Search suggestions ---------- */
function renderSuggestions(){
  const input=qs("#searchInput");
  const box=qs("#searchSuggest");
  if(!input||!box)return;
  const term=input.value.trim().toLowerCase();
  if(!term){box.classList.remove("open");box.innerHTML="";return}
  const matches=products.filter(p=>(p.name+p.desc+p.cat).toLowerCase().includes(term)).slice(0,4);
  if(!matches.length){box.classList.remove("open");box.innerHTML="";return}
  box.innerHTML=matches.map(p=>`<button type="button" data-suggest="${p.name}"><img src="${p.img}" alt=""><span><strong>${p.name}</strong><em>${money(p.price)}</em></span></button>`).join("");
  box.classList.add("open");
}

/* ---------- Recently viewed ---------- */
function pushRecentlyViewed(name){
  recentlyViewed=recentlyViewed.filter(n=>n!==name);
  recentlyViewed.unshift(name);
  recentlyViewed=recentlyViewed.slice(0,4);
  save();
  renderRecentlyViewed();
}
function renderRecentlyViewed(){
  const wrap=qs("#recentlyViewed");
  if(!wrap)return;
  const items=recentlyViewed.map(n=>products.find(p=>p.name===n)).filter(Boolean);
  if(!items.length){wrap.closest(".recent-strip")?.classList.add("hidden");return}
  wrap.closest(".recent-strip")?.classList.remove("hidden");
  wrap.innerHTML=items.map(p=>`<button class="recent-card" data-view="${p.name}"><img src="${p.img}" alt="${p.name}"><span>${p.name}</span></button>`).join("");
}

/* ---------- Cart ---------- */
function stateInfo(){return states.find(s=>s.name===selectedState)||states[0]}
function subtotal(){return cart.reduce((a,b)=>a+b.price*b.qty,0)}
function discountAmount(sub){
  const promo=promoCodes[appliedPromo];
  if(!promo||promo.type!=="percent")return 0;
  return Math.round(sub*promo.value/100);
}
function deliveryFee(sub){
  const promo=promoCodes[appliedPromo];
  if(promo&&promo.type==="shipping"&&sub>=120000)return 0;
  return stateInfo().fee;
}
function renderCart(){
  const wrap=qs("#cartItems");
  if(!wrap)return;
  if(!cart.length){
    wrap.innerHTML='<div class="cart-item empty"><strong>Your cart is empty.</strong><p>Nothing dey inside yet — go pick your look.</p><a class="btn primary" href="shop.html">Start shopping</a></div>';
  }else{
    wrap.innerHTML=cart.map((item,i)=>`<div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div><strong>${item.name}</strong><p>${money(item.price)}</p></div>
      <div class="qty-stepper">
        <button data-qty="dec" data-index="${i}" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button data-qty="inc" data-index="${i}" aria-label="Increase quantity">+</button>
      </div>
      <button class="remove-item" data-remove="${i}" aria-label="Remove ${item.name}">Remove</button>
    </div>`).join("");
  }
  const sub=subtotal();
  const disc=discountAmount(sub);
  const fee=cart.length?deliveryFee(sub):0;
  const total=Math.max(sub-disc,0)+fee;

  const stateSelect=qs("#stateSelect");
  if(stateSelect&&!stateSelect.dataset.filled){
    stateSelect.innerHTML=states.map(s=>`<option value="${s.name}" ${s.name===selectedState?"selected":""}>${s.name}</option>`).join("");
    stateSelect.dataset.filled="1";
  }
  const deliveryNote=qs("#deliveryNote");
  if(deliveryNote)deliveryNote.textContent=cart.length?`Delivering to ${selectedState} — ${stateInfo().days}`:"Add items to see delivery estimate";

  const promoNote=qs("#promoNote");
  if(promoNote)promoNote.textContent=appliedPromo&&promoCodes[appliedPromo]?`Code ${appliedPromo} applied — ${promoCodes[appliedPromo].label}`:"";

  const breakdown=qs("#cartBreakdown");
  if(breakdown){
    breakdown.innerHTML=`
      <div class="line"><span>Subtotal</span><span>${money(sub)}</span></div>
      ${disc?`<div class="line discount"><span>Discount</span><span>-${money(disc)}</span></div>`:""}
      <div class="line"><span>Delivery (${selectedState})</span><span>${fee===0&&cart.length?"Free":money(fee)}</span></div>
    `;
  }
  const totalEl=qs("#cartTotal");
  if(totalEl)totalEl.textContent=money(total);

  const waBtn=qs("#waOrder");
  if(waBtn){
    if(cart.length){
      const lines=cart.map(i=>`- ${i.name} x${i.qty} (${money(i.price*i.qty)})`).join("%0A");
      const msg=`Hello Aso Luxe, I'd like to order:%0A${lines}%0A%0ADelivery state: ${selectedState}%0ATotal: ${money(total)}`;
      waBtn.href=`https://wa.me/2348000000000?text=${msg}`;
      waBtn.classList.remove("disabled");
    }else{
      waBtn.classList.add("disabled");
      waBtn.removeAttribute("href");
    }
  }
}

function addToCart(name){
  const existing=cart.find(i=>i.name===name);
  if(existing){existing.qty+=1}
  else{
    const p=products.find(x=>x.name===name);
    if(!p)return;
    cart.push({name:p.name,price:p.price,img:p.img,qty:1});
  }
  save();
  renderCart();
  toast(`${name} added to your bag — no wahala!`);
}

/* ---------- Quick view modal ---------- */
function openModal(name){
  const p=products.find(x=>x.name===name);
  if(!p)return;
  pushRecentlyViewed(name);
  let modal=qs(".modal");
  if(!modal){modal=document.createElement("div");modal.className="modal";document.body.appendChild(modal)}
  modal.innerHTML=`<div class="modal-card">
    <img src="${p.img}" alt="${p.name}">
    <div class="modal-body">
      <button class="close-modal">Close</button>
      <p class="eyebrow">${p.badge}</p>
      <h2>${p.name}</h2>
      <div class="rating-row">${stars(p.rating)}<span class="rating-count">${p.rating} (${p.reviews} reviews)</span></div>
      <p>${p.desc}</p>
      <div class="price">${money(p.price)}</div>
      <p class="stock-note">${p.stock<=6?`Only ${p.stock} left in this style`:"In stock"}</p>
      <div class="size-row" data-sizes>${p.sizes.map(s=>`<button type="button" data-size="${s}">${s}</button>`).join("")}</div>
      <div class="swatches">${p.colors.map(c=>`<span class="swatch" style="background:${c}"></span>`).join("")}</div>
      <button class="btn primary" data-add="${p.name}">Add to cart</button>
      <p class="size-hint">Nigerian sizing runs true — see our size guide on the About page if you're between sizes.</p>
    </div>
  </div>`;
  modal.classList.add("open");
}

/* ---------- Drop timer ---------- */
function tickDrop(){
  const el=qs("#dropTimer");
  if(!el)return;
  const end=new Date();end.setHours(23,59,59,999);
  const ms=end-new Date();
  const h=String(Math.floor(ms/36e5)).padStart(2,"0");
  const m=String(Math.floor(ms%36e5/6e4)).padStart(2,"0");
  const s=String(Math.floor(ms%6e4/1000)).padStart(2,"0");
  el.textContent=`${h}:${m}:${s}`;
}

/* ---------- Testimonials ---------- */
function renderTestimonials(){
  const wrap=qs("#testimonials");
  if(!wrap)return;
  wrap.innerHTML=testimonials.map(t=>`<article class="testimonial">
    ${stars(t.rating)}
    <p>"${t.quote}"</p>
    <strong>${t.name}</strong><span>${t.city}</span>
  </article>`).join("");
}

/* ---------- Mobile nav ---------- */
function initNav(){
  const toggle=qs("#navToggle");
  const nav=qs(".site-header nav");
  if(!toggle||!nav)return;
  toggle.addEventListener("click",()=>{
    nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded",nav.classList.contains("open"));
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
}

/* ---------- Global events ---------- */
document.addEventListener("click",e=>{
  const add=e.target.dataset.add;
  if(add){addToCart(add);e.target.textContent="Added"}

  const view=e.target.dataset.view;
  if(view)openModal(view);

  const suggest=e.target.closest("[data-suggest]");
  if(suggest)openModal(suggest.dataset.suggest);

  const wish=e.target.dataset.wish;
  if(wish){
    const i=wishlist.indexOf(wish);
    if(i>=0){wishlist.splice(i,1);toast("Removed from wishlist")}
    else{wishlist.push(wish);toast("Saved to wishlist")}
    save();renderProducts();
  }

  if(e.target.classList.contains("filter")){
    qsa(".filter").forEach(b=>b.classList.remove("active"));
    e.target.classList.add("active");
    renderProducts();
  }

  if(e.target.classList.contains("close-modal")||e.target.classList.contains("modal"))qs(".modal")?.classList.remove("open");

  if(e.target.dataset.code){
    navigator.clipboard?.writeText(e.target.dataset.code);
    toast(`Copied ${e.target.dataset.code} — paste it at checkout`);
  }

  const qtyBtn=e.target.closest("[data-qty]");
  if(qtyBtn){
    const idx=+qtyBtn.dataset.index;
    if(qtyBtn.dataset.qty==="inc")cart[idx].qty+=1;
    else{cart[idx].qty-=1;if(cart[idx].qty<=0)cart.splice(idx,1)}
    save();renderCart();
  }

  const removeBtn=e.target.closest("[data-remove]");
  if(removeBtn){
    cart.splice(+removeBtn.dataset.remove,1);
    save();renderCart();
    toast("Removed from bag");
  }

  const sizeBtn=e.target.closest("[data-size]");
  if(sizeBtn){
    sizeBtn.parentElement.querySelectorAll("button").forEach(b=>b.classList.remove("active"));
    sizeBtn.classList.add("active");
  }

  if(!e.target.closest("#searchSuggest")&&!e.target.closest("#searchInput")){
    qs("#searchSuggest")?.classList.remove("open");
  }
});

document.addEventListener("submit",e=>{
  if(e.target.id==="promoForm"){
    e.preventDefault();
    const input=qs("#promoInput");
    const code=input.value.trim().toUpperCase();
    if(promoCodes[code]){appliedPromo=code;toast(`${code} applied!`)}
    else{appliedPromo="";toast("That code isn't valid — try ASOLUXE18, BOARDROOM10, SOFTLIFE12, or LAGOSDROP")}
    save();renderCart();
  }
  if(e.target.id==="newsletterForm"){
    e.preventDefault();
    toast("You're on the list — watch out for the next drop!");
    e.target.reset();
  }
});

["input","change"].forEach(evt=>document.addEventListener(evt,e=>{
  if(e.target.id==="searchInput"){renderProducts();renderSuggestions()}
  if(e.target.id==="sortSelect")renderProducts();
  if(e.target.id==="stateSelect"){selectedState=e.target.value;save();renderCart()}
}));

renderProducts();
renderCart();
renderTestimonials();
updateCount();
initNav();
tickDrop();
setInterval(tickDrop,1000);