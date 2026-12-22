// Pipe Petals storefront starter. Replace demo products, prices and WhatsApp number before launch.
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with the business WhatsApp number, country code included.
const products = [
  {id:1,name:"The Blush Bouquet",category:"Bouquets",price:899,tag:"Bestseller",emoji:"💐",tone:"#f1e1e2",desc:"A soft, romantic bunch for a thoughtful surprise."},
  {id:2,name:"Sunny Little Bloom",category:"Single blooms",price:249,tag:"Little joy",emoji:"🌼",tone:"#f3ead7",desc:"A cheerful single bloom to brighten their day."},
  {id:3,name:"Pastel Garden Set",category:"Gifts",price:1199,tag:"Gift favourite",emoji:"🌷",tone:"#e7e9df",desc:"A pretty gift set made for special moments."},
  {id:4,name:"Lavender Love",category:"Bouquets",price:999,tag:"Made with love",emoji:"🪻",tone:"#e9e4ef",desc:"A dreamy pastel bouquet with a gentle touch."},
  {id:5,name:"Peach Petal",category:"Single blooms",price:299,tag:"Handmade",emoji:"🌸",tone:"#f3e3da",desc:"A sweet little bloom for any occasion."},
  {id:6,name:"The Celebration Box",category:"Gifts",price:1499,tag:"Special",emoji:"🎁",tone:"#eee5dc",desc:"A keepsake-style gift for a moment worth remembering."},
  {id:7,name:"Everlasting Daisies",category:"Bouquets",price:1099,tag:"Customer pick",emoji:"🌻",tone:"#f2ead7",desc:"Bright, happy blooms to make someone smile."},
  {id:8,name:"Tiny Thank-you",category:"Gifts",price:499,tag:"Just because",emoji:"🌹",tone:"#f0e1e4",desc:"A small gesture with a whole lot of meaning."}
];
let cart = [];
const money = n => "₹" + n.toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
function renderProducts(category="All"){
  const shown = category==="All" ? products : products.filter(p=>p.category===category);
  grid.innerHTML = shown.map((p,i)=>`<article class="product-card" style="animation-delay:${i*70}ms">
    <div class="product-image" style="--tile:${p.tone}"><span class="product-tag">${p.tag}</span><span class="product-art" aria-hidden="true">${p.emoji}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
    <div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${money(p.price)}</span></div>
  </article>`).join("");
}
function updateCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("subtotal").textContent=money(total);
  const wrap=document.getElementById("cartItems");
  wrap.innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div class="cart-thumb">${x.emoji}</div><div><h4>${x.name}</h4><small>${money(x.price)} × ${x.qty}</small></div><button class="remove-item" data-remove="${x.id}">Remove</button></div>`).join(""):`<p class="empty-cart">Your bag is waiting for something lovely. ✿</p>`;
}
function addToCart(id){
  const p=products.find(x=>x.id===id), existing=cart.find(x=>x.id===id);
  if(existing) existing.qty++; else cart.push({...p,qty:1});
  updateCart();const toast=document.getElementById("toast");toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==Number(b.dataset.remove));updateCart()}});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Your bag is empty. Add something lovely first!");return}
  if(WHATSAPP_NUMBER.includes("X")){alert("Please add the business WhatsApp number in script.js before taking orders.");return}
  const lines=cart.map(x=>`${x.name} × ${x.qty} — ${money(x.price*x.qty)}`).join("\n");
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const msg=encodeURIComponent(`Hello Pipe Petals! I'd like to place an order:\n${lines}\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery charges and payment details.`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank","noopener");
});
document.getElementById("customWhatsApp").addEventListener("click",e=>{
  if(WHATSAPP_NUMBER.includes("X")){e.preventDefault();alert("Please add the business WhatsApp number in script.js first.");return}
  e.currentTarget.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Pipe Petals! I would like to enquire about a custom order.")}`;
});
document.querySelector(".menu-toggle").addEventListener("click",e=>{const nav=document.querySelector(".main-nav");nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",nav.classList.contains("open"))});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
document.getElementById("newsletterBtn").addEventListener("click",()=>{const email=document.getElementById("email");document.getElementById("newsletterMsg").textContent=email.validity.valid?"Thanks! Newsletter signup needs an email service connected before launch.":"Please enter a valid email address."});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));