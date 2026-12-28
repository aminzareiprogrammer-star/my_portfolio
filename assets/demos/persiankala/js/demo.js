(()=>{
'use strict';
const PRODUCTS={
 '1':{id:'1',name:'گوشی هوشمند نوا S24',price:32900000,emoji:'📱'},
 '2':{id:'2',name:'هدفون بی‌سیم پالس',price:4850000,emoji:'🎧'},
 '3':{id:'3',name:'ساعت هوشمند اوربیت',price:6200000,emoji:'⌚'}
};
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const safeRead=(key,fallback)=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch(_){return fallback}};
const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(_){}};
let cart=safeRead('pk_demo_cart',{}); if(!cart||typeof cart!=='object')cart={};
let orders=safeRead('pk_demo_orders',[]); if(!Array.isArray(orders))orders=[];
const toman=n=>Number(n||0).toLocaleString('fa-IR');
const total=()=>Object.entries(cart).reduce((sum,[id,q])=>sum+(PRODUCTS[id]?.price||0)*q,0);
const count=()=>Object.values(cart).reduce((sum,q)=>sum+Number(q||0),0);
const persist=()=>{safeWrite('pk_demo_cart',cart);safeWrite('pk_demo_orders',orders)};
function route(name){
  const allowed=['home','about','contact','register','cart','checkout','orders'];
  if(!allowed.includes(name))name='home';
  allowed.forEach(r=>{const el=$('#page-'+r);if(el)el.classList.toggle('hide',r!==name)});
  $$('#mainNav [data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===name));
  history.replaceState(null,'','#'+name);window.scrollTo({top:0,behavior:'instant'});
  if(name==='cart')renderCart();if(name==='checkout')renderCheckout();if(name==='orders')renderOrders();
}
function updateBadge(){const b=$('#cartBadge');if(!b)return;b.textContent=toman(count());b.classList.toggle('hide',count()===0)}
function renderCart(){
 const box=$('#demoCartItems');if(!box)return;
 const rows=Object.entries(cart).filter(([id,q])=>PRODUCTS[id]&&q>0);
 if(!rows.length){box.innerHTML='<div class="demo-empty"><span class="empty-icon">🛒</span><strong>سبد خریدت خالی است</strong><p>برای شروع خرید، محصولی به سبد اضافه کن.</p><button class="btn btn-primary" type="button" data-demo-route="home" style="margin-top:16px">مشاهده محصولات</button></div>'}
 else box.innerHTML=rows.map(([id,q])=>{const p=PRODUCTS[id];return `<article class="demo-cart-item"><span class="demo-product-emoji">${p.emoji}</span><div class="demo-cart-info"><strong>${p.name}</strong><small>${toman(p.price)} تومان</small></div><div class="demo-qty"><button type="button" data-qty="-1" data-id="${id}" aria-label="کاهش">−</button><b>${toman(q)}</b><button type="button" data-qty="1" data-id="${id}" aria-label="افزایش">+</button><button type="button" class="demo-remove" data-remove="${id}">حذف</button></div></article>`}).join('');
 $('#demoCartCount').textContent=toman(count());$('#demoCartTotal').textContent=toman(total())+' تومان';updateBadge();
}
function renderCheckout(){const list=$('#checkoutItems');if(!list)return;const rows=Object.entries(cart).filter(([id,q])=>PRODUCTS[id]&&q>0);list.innerHTML=rows.length?rows.map(([id,q])=>`<div class="demo-summary-row"><span>${PRODUCTS[id].name} × ${toman(q)}</span><strong>${toman(PRODUCTS[id].price*q)} تومان</strong></div>`).join(''):'<p class="demo-muted">سبد خرید خالی است.</p>';$('#checkoutTotal').textContent=toman(total())+' تومان';$('#checkoutGrand').textContent=toman(total())+' تومان';}
function renderOrders(){const box=$('#demoOrdersList');if(!box)return;if(!orders.length){box.innerHTML='<div class="demo-panel demo-empty"><span class="empty-icon">📦</span><strong>هنوز سفارشی ثبت نکرده‌ای</strong><p>بعد از ثبت سفارش، جزئیات آن اینجا نمایش داده می‌شود.</p><button class="btn btn-primary" data-demo-route="home" type="button" style="margin-top:16px">رفتن به فروشگاه</button></div>';return;}box.innerHTML=orders.map(o=>`<article class="demo-order-card"><div class="demo-order-top"><strong>سفارش ${o.number}</strong><span class="demo-order-status">ثبت‌شده (دمو)</span></div><p>تاریخ ثبت: ${o.date}</p><p>تعداد اقلام: ${toman(o.count)} | مبلغ: <strong>${toman(o.total)} تومان</strong></p><p>گیرنده: ${o.name} · ${o.phone}</p></article>`).join('')}
document.addEventListener('click',e=>{
 const add=e.target.closest('[data-demo-add]');if(add){const id=add.dataset.demoAdd;if(PRODUCTS[id]){cart[id]=(cart[id]||0)+1;persist();updateBadge();add.textContent='اضافه شد ✓';setTimeout(()=>{if(add.isConnected)add.textContent='افزودن به سبد'},1000)}return}
 const qty=e.target.closest('[data-qty]');if(qty){const id=qty.dataset.id;cart[id]=Math.max(0,(cart[id]||0)+Number(qty.dataset.qty));if(!cart[id])delete cart[id];persist();renderCart();return}
 const rem=e.target.closest('[data-remove]');if(rem){delete cart[rem.dataset.remove];persist();renderCart();return}
 const nav=e.target.closest('[data-demo-route]');if(nav){e.preventDefault();route(nav.dataset.demoRoute);return}
 if(e.target.closest('#cartBtn')){route('cart');return}
 if(e.target.closest('#accountBtn')){route('register');return}
 if(e.target.closest('#goCheckout')){if(!count()){route('home');return}route('checkout');return}
});
// Theme switch is deliberately the only theme-related interactive control.
const themeBtn=$('#themeToggle');const root=document.documentElement;
let theme='light';try{theme=localStorage.getItem('pk_demo_theme')||root.getAttribute('data-theme')||'light'}catch(_){}
root.setAttribute('data-theme',theme);
function setTheme(next){theme=next;root.setAttribute('data-theme',theme);try{localStorage.setItem('pk_demo_theme',theme)}catch(_){}if(themeBtn)themeBtn.title=theme==='dark'?'فعال‌سازی تم روشن':'فعال‌سازی تم تاریک'}
setTheme(theme);themeBtn?.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));
$('#demoRegisterForm')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const name=$('#regName').value.trim();$('#registerMessage').textContent=`ثبت‌نام نمایشی برای ${name} با موفقیت انجام شد.`;f.reset()});
$('#demoCheckoutForm')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;if(!count()){ $('#checkoutMessage').textContent='سبد خرید خالی است.';return;}const name=$('#shipName').value.trim(),phone=$('#shipPhone').value.trim();orders.unshift({number:'PK-'+String(Date.now()).slice(-7),date:new Date().toLocaleDateString('fa-IR'),name,phone,count:count(),total:total()});cart={};persist();updateBadge();$('#checkoutMessage').textContent='سفارش نمایشی با موفقیت ثبت شد.';f.reset();renderCheckout();setTimeout(()=>route('orders'),650)});
// Keep the initial route deterministic and support direct hash opening.
const initial=(location.hash||'#home').slice(1);route(['register','cart','checkout','orders','about','contact'].includes(initial)?initial:'home');updateBadge();
})();