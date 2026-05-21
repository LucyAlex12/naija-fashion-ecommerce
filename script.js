const products=[
  {name:"Aso Oke Power Blazer",cat:"work",price:98000,img:"https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=700&q=80",desc:"Structured blazer with woven Nigerian detail."},
  {name:"Ankara Midi Set",cat:"casual",price:76000,img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=80",desc:"Soft two-piece set for brunch and weekend plans."},
  {name:"Owambe Gold Gown",cat:"occasion",price:145000,img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80",desc:"Statement evening look for wedding guest energy."},
  {name:"Lagos Linen Co-ord",cat:"casual",price:62000,img:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80",desc:"Clean everyday fit with city polish."},
  {name:"Boardroom Wrap Dress",cat:"work",price:84000,img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80",desc:"Presentation-ready dress with a tailored waist."},
  {name:"Asoebi Satin Set",cat:"occasion",price:118000,img:"https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=700&q=80",desc:"Elegant party co-ord with premium shine."}
];
const money=n=>"NGN "+n.toLocaleString();
const cart=JSON.parse(localStorage.getItem("asoCart")||"[]");
function save(){localStorage.setItem("asoCart",JSON.stringify(cart));updateCount()}
function updateCount(){document.querySelectorAll("#cartCount").forEach(el=>el.textContent=cart.length)}
function renderProducts(list=products){const grid=document.querySelector("[data-products]");if(!grid)return;const mode=grid.dataset.products;const items=mode==="featured"?products.slice(0,3):list;grid.innerHTML=items.map(p=>`<article class="product" data-cat="${p.cat}"><img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div><button data-add="${p.name}">Add to cart</button></article>`).join("")}
function renderCart(){const wrap=document.getElementById("cartItems");if(!wrap)return;if(!cart.length){wrap.innerHTML='<div class="cart-item"><strong>Your cart is empty.</strong><a href="shop.html">Start shopping</a></div>'}else{wrap.innerHTML=cart.map(item=>`<div class="cart-item"><div><strong>${item.name}</strong><p>${money(item.price)}</p></div><span>Ready</span></div>`).join("")}document.getElementById("cartTotal").textContent=money(cart.reduce((a,b)=>a+b.price,0))}
document.addEventListener("click",e=>{const name=e.target.dataset.add;if(name){const item=products.find(p=>p.name===name);cart.push(item);save();e.target.textContent="Added"}if(e.target.classList.contains("filter")){document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");const cat=e.target.dataset.filter;renderProducts(cat==="all"?products:products.filter(p=>p.cat===cat))}});
renderProducts();renderCart();updateCount();
