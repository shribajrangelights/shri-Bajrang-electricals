const PRODUCTS = [
 {id:1,name:"LED Bulb 9W",category:"Lights",price:85,icon:"💡",desc:"Energy-saving everyday lighting"},
 {id:2,name:"LED Panel Light",category:"Lights",price:250,icon:"✨",desc:"Clean, modern ceiling illumination"},
 {id:3,name:"Decorative LED Strip",category:"Lights",price:180,icon:"〰️",desc:"Accent lighting for your space"},
 {id:4,name:"Ceiling Fan",category:"Fans",price:1499,icon:"🌀",desc:"Reliable airflow for everyday comfort"},
 {id:5,name:"Exhaust Fan",category:"Fans",price:899,icon:"🛞",desc:"Ventilation for kitchens and bathrooms"},
 {id:6,name:"Copper Wire (sample)",category:"Wiring",price:650,icon:"〽️",desc:"Electrical wire — confirm size and length"},
 {id:7,name:"Modular Switch",category:"Switches",price:45,icon:"🔘",desc:"Simple, practical modular switch"},
 {id:8,name:"Switch Socket Plate",category:"Switches",price:120,icon:"▦",desc:"Modern switchboard fitting"},
 {id:9,name:"MCB (sample)",category:"Protection",price:180,icon:"⚡",desc:"Circuit protection — confirm rating"},
 {id:10,name:"Distribution Box",category:"Protection",price:550,icon:"▣",desc:"Electrical distribution enclosure"},
 {id:11,name:"Wire Clips / Pins Pack",category:"Wiring",price:40,icon:"📎",desc:"Useful wiring accessories"},
 {id:12,name:"Ceiling Hook",category:"Wiring",price:60,icon:"⌁",desc:"Ceiling mounting accessory"}
];
const WA_NUMBER = "916387407920";
let cart = JSON.parse(localStorage.getItem("sbe-cart") || "[]");
let activeCategory = "All";
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const el = id => document.getElementById(id);
function saveCart(){localStorage.setItem("sbe-cart",JSON.stringify(cart));renderCart();}
function renderProducts(){
 const q=el("searchInput").value.toLowerCase();
 const list=PRODUCTS.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.desc+" "+p.category).toLowerCase().includes(q));
 el("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-art"><span>${p.icon}</span></div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><div class="product-desc">${p.desc}</div><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" aria-label="Add ${p.name} to cart" onclick="addToCart(${p.id})">+</button></div></div></article>`).join(""):`<p>No matching products. Try another search.</p>`;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();toast("Added to your cart");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function total(){return cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);}
function renderCart(){
 el("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);el("cartTotal").textContent=money(total());el("checkoutTotal").textContent=money(total());
 el("cartItems").innerHTML=cart.length?cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `<div class="cart-line"><div class="cart-thumb">${p.icon}</div><div><b>${p.name}</b><small>${money(p.price)} each</small><div class="qty"><button onclick="changeQty(${p.id},-1)" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)" aria-label="Increase quantity">+</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(""):`<div class="empty-cart">Your cart is empty.<br><br>Add a few products to get started.</div>`;
}
function openCart(){el("cartDrawer").classList.add("open");el("overlay").classList.add("show");el("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){el("cartDrawer").classList.remove("open");el("overlay").classList.remove("show");el("cartDrawer").setAttribute("aria-hidden","true");}
function toast(msg){const t=el("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
el("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
el("searchInput").addEventListener("input",renderProducts);
el("cartOpen").addEventListener("click",openCart);el("cartClose").addEventListener("click",closeCart);el("overlay").addEventListener("click",closeCart);
el("checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your cart is empty");return;}closeCart();el("checkoutModal").classList.add("show");el("checkoutModal").setAttribute("aria-hidden","false");});
function closeCheckout(){el("checkoutModal").classList.remove("show");el("checkoutModal").setAttribute("aria-hidden","true");}
el("checkoutClose").addEventListener("click",closeCheckout);
el("checkoutModal").addEventListener("click",e=>{if(e.target===el("checkoutModal"))closeCheckout();});
el("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){toast("Your cart is empty");closeCheckout();return;}
 const f=new FormData(e.target);const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`;}).join("\n");
 const msg=`Hello Shri Bajrang Electricals & Lights, I would like to place an order:\n\n${lines}\n\nEstimated total: ${money(total())}\n\nName: ${f.get("name")}\nMobile: ${f.get("phone")}\nAddress: ${f.get("address")}\nNote: ${f.get("note")||"None"}\n\nPlease confirm availability, final price and payment/delivery details.`;
 window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
el("menuToggle").addEventListener("click",()=>el("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>el("mainNav").classList.remove("open")));
el("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
