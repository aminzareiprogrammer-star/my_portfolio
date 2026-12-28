/* ================= ICONS ================= */
const ICON_STAR = (on)=>`<svg viewBox="0 0 24 24" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6" class="${on?'on':''}"><path d="m12 3 2.7 5.9 6.3.7-4.7 4.4 1.3 6.3L12 17.2 6.4 20.3l1.3-6.3L3 9.6l6.3-.7-4.7 4.4 1.3 6.3L12 17.2 17.6 20.3l-1.3-6.3L21 9.6l-6.3-.7Z" stroke-linejoin="round"/></svg>`;
const ICON_CART = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="21" r="1.4"/><circle cx="17" cy="21" r="1.4"/></svg>`;
const ICON_EYE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/></svg>`;
const ICON_HEART = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.1 21s-7.6-4.6-10-9.3C.5 8 2 4.5 5.6 4a5 5 0 0 1 6.5 2.7A5 5 0 0 1 18.6 4c3.6.5 5.1 4 3.5 7.7-2.4 4.7-10 9.3-10 9.3Z"/></svg>`;
const ICON_TRASH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13a1.5 1.5 0 0 0 1.5 1.4h5a1.5 1.5 0 0 0 1.5-1.4L18 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>`;
const ICON_MINUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14" stroke-linecap="round"/></svg>`;
const ICON_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m4 12 6 6L20 6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/></svg>`;
const ICON_BAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8h12l1 12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L6 8Z" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke-linecap="round"/></svg>`;



/* ================= STATE ================= */

let state = {
  route:'home',
  cart:{},
  wishlist:new Set((window.INITIAL_WISHLIST || []).map(Number)),
  filters:{
    search:new URLSearchParams(window.location.search).get('q') || '',
    cats:new Set(),
    brands:new Set(),
    maxPrice:60000000,
    minRating:0,
    onlyDiscount:new URLSearchParams(window.location.search).get('discount') === '1'
  },
  sort:new URLSearchParams(window.location.search).get('sort') === 'new' ? 'new' : 'pop',
  visibleCount:6,
};


/* ================= ROUTING ================= */

function goRoute(route){

  if (!document.getElementById('page-' + route)) {
    window.location.href = route === 'home' ? '/' : '/?page=' + encodeURIComponent(route);
    return;
  }

  state.route = route;

  ['home','about','contact'].forEach(r=>{
    const page = document.getElementById('page-'+r);

    if(page){
      page.classList.toggle('hide', r!==route);
    }
  });

  document.querySelectorAll('nav.main-nav a').forEach(a=>{
    a.classList.toggle(
      'active',
      a.dataset.route===route && !a.dataset.scroll
    );
  });

  window.scrollTo({
    top:0,
    behavior:'auto'
  });

  closeMobileNav();

  if(route==='about'){
    animateCounters();
  }
}


const pageParams = new URLSearchParams(window.location.search);
const initialPage = pageParams.get('page');
if (initialPage && ['home','about','contact'].includes(initialPage)) {
  state.route = initialPage;
  ['home','about','contact'].forEach(route => document.getElementById('page-' + route)?.classList.toggle('hide', route !== initialPage));
}

document.querySelectorAll('[data-route]').forEach(el=>{

  el.addEventListener('click',(e)=>{

    e.preventDefault();

    goRoute(el.dataset.route);

    if(el.dataset.scroll){

      setTimeout(()=>{
        document
          .getElementById(el.dataset.scroll)
          ?.scrollIntoView({behavior:'smooth'});
      },50);

    }

  });

});


/* ================= MOBILE NAV ================= */

const mobileNav = document.getElementById('mobileNav');
const overlay = document.getElementById('overlay');
const cartDrawer = document.getElementById('cartDrawer');
const wishDrawer = document.getElementById('wishDrawer');

const burgerBtn = document.getElementById('burgerBtn');

if(burgerBtn){

  burgerBtn.addEventListener('click',()=>{

    mobileNav?.classList.add('show');
    overlay?.classList.add('show');

  });

}


function closeMobileNav(){

  mobileNav?.classList.remove('show');

  if(
    !cartDrawer?.classList.contains('show') &&
    !wishDrawer?.classList.contains('show')
  ){

    overlay?.classList.remove('show');

  }

}


/* ================= CATEGORY STRIP ================= */

const catStrip = document.getElementById('catStrip');

if(catStrip){

  catStrip.innerHTML = (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []).map(c=>`
    <button class="cat-chip" data-cat="${c.id}">
      <span class="em">${c.em}</span>
      <b>${c.name}</b>
    </button>
  `).join('');

  catStrip.querySelectorAll('.cat-chip').forEach(chip=>{

    chip.addEventListener('click',()=>{

      const id = chip.dataset.cat;

      if(state.filters.cats.has(id)){

        state.filters.cats.delete(id);
        chip.classList.remove('active');

      }else{

        state.filters.cats.add(id);
        chip.classList.add('active');

      }

      state.visibleCount=6;

      renderProducts();

      document
        .getElementById('shop')
        ?.scrollIntoView({behavior:'smooth'});

    });

  });

}


/* ================= BRAND / RATING FILTERS ================= */

const brandWrap = document.getElementById('brandFilters');
if (brandWrap && typeof PRODUCTS !== 'undefined') {
  const brands = [...new Set(PRODUCTS.map(product => (product.brand || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fa'));
  brandWrap.innerHTML = brands.map((brand, index) => `
    <label class="chk-row" for="brand-filter-${index}">
      <input type="checkbox" id="brand-filter-${index}" data-brand="${brand.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}">
      <span>${brand.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>
    </label>
  `).join('');
  brandWrap.querySelectorAll('input[data-brand]').forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) state.filters.brands.add(input.dataset.brand);
      else state.filters.brands.delete(input.dataset.brand);
      state.visibleCount = 6;
      renderProducts();
    });
  });
}

const ratingWrap = document.getElementById('ratingFilters');

if(ratingWrap){

  [4.5,4,3.5,0].forEach(r=>{

    const row = document.createElement('label');

    row.className='chk-row';

    row.innerHTML = `
      <input type="radio" name="ratingF" ${r===0?'checked':''}>
      <span class="star-filter">
        ${[1,2,3,4,5]
          .map(i=>ICON_STAR(i<=Math.round(r)))
          .join('')}
      </span>
      ${r===0?'همه':'و بالاتر'}
    `;

    row.querySelector('input').addEventListener('change',()=>{

      state.filters.minRating=r;
      state.visibleCount=6;

      renderProducts();

    });

    ratingWrap.appendChild(row);

  });

}


/* ================= PRICE ================= */

const priceRange = document.getElementById('priceRange');

if(priceRange){

  priceRange.addEventListener('input',(e)=>{

    state.filters.maxPrice = Number(e.target.value);

    const value = document.getElementById('priceRangeVal');

    if(value){
      value.textContent =
        'تا '+toman(state.filters.maxPrice);
    }

    state.visibleCount=6;

    renderProducts();

  });

}


const onlyDiscount = document.getElementById('onlyDiscount');

if(onlyDiscount){
  onlyDiscount.checked = state.filters.onlyDiscount;

  onlyDiscount.addEventListener('change',(e)=>{

    state.filters.onlyDiscount = e.target.checked;

    state.visibleCount=6;

    renderProducts();

  });

}


const clearFilters = document.getElementById('clearFilters');

if(clearFilters){

  clearFilters.addEventListener('click',()=>{

    state.filters = {
      search:'',
      cats:new Set(),
      brands:new Set(),
      maxPrice:60000000,
      minRating:0,
      onlyDiscount:false
    };

    const searchInput =
      document.getElementById('searchInput');

    if(searchInput){
      searchInput.value='';
    }

    if(priceRange){
      priceRange.value=60000000;
    }

    const priceRangeVal =
      document.getElementById('priceRangeVal');

    if(priceRangeVal){
      priceRangeVal.textContent =
        'تا '+toman(60000000);
    }

    if(onlyDiscount){
      onlyDiscount.checked=false;
    }

    brandWrap?.querySelectorAll('input')
      .forEach(i=>i.checked=false);

    const ratingInputs =
      ratingWrap?.querySelectorAll('input');

    if(ratingInputs?.[3]){
      ratingInputs[3].checked=true;
    }

    catStrip?.querySelectorAll('.cat-chip')
      .forEach(c=>c.classList.remove('active'));

    state.visibleCount=6;

    renderProducts();

  });

}


/* ================= SORT / SEARCH ================= */

const sortSelect = document.getElementById('sortSelect');

if(sortSelect){
  sortSelect.value = state.sort;

  sortSelect.addEventListener('change',(e)=>{

    state.sort=e.target.value;

    renderProducts();

  });

}


const searchInput = document.getElementById('searchInput');

if(searchInput){
  searchInput.value = state.filters.search;
  searchInput.addEventListener('input',(e)=>{
    state.filters.search = e.target.value.trim();
    state.visibleCount = 6;
    if (typeof PRODUCTS === 'undefined') return;
    renderProducts();
    if(state.filters.search) document.getElementById('shop')?.scrollIntoView({behavior:'smooth'});
  });
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (typeof PRODUCTS === 'undefined') window.location.href = '/?q=' + encodeURIComponent(query) + '#shop';
      else document.getElementById('shop')?.scrollIntoView({behavior:'smooth'});
    }
  });

}


const loadMoreBtn = document.getElementById('loadMoreBtn');

if(loadMoreBtn){

  loadMoreBtn.addEventListener('click',()=>{

    state.visibleCount += 6;

    renderProducts();

  });

}


/* ================= PRODUCT RENDER ================= */

function getFiltered(){

  let list = PRODUCTS.filter(p=>{

    if(
      state.filters.search &&
      !(
        p.name.includes(state.filters.search) ||
        p.brand.includes(state.filters.search)
      )
    ){
      return false;
    }

    if(
      state.filters.cats.size &&
      !state.filters.cats.has(p.cat)
    ){
      return false;
    }

    if(
      state.filters.brands.size &&
      !state.filters.brands.has(p.brand)
    ){
      return false;
    }

    if(p.price > state.filters.maxPrice){
      return false;
    }

    if(p.rating < state.filters.minRating){
      return false;
    }

    if(
      state.filters.onlyDiscount &&
      !p.old
    ){
      return false;
    }

    return true;

  });


  switch(state.sort){

    case 'cheap':
      list.sort((a,b)=>a.price-b.price);
      break;

    case 'expensive':
      list.sort((a,b)=>b.price-a.price);
      break;

    case 'rating':
      list.sort((a,b)=>b.rating-a.rating);
      break;

    case 'new':
      list.sort((a,b)=>a.date-b.date);
      break;

    default:
      list.sort((a,b)=>b.pop-a.pop);

  }

  return list;

}


function starsHtml(rating){

  return `
    <div class="stars">
      ${[1,2,3,4,5]
        .map(i=>ICON_STAR(i<=Math.round(rating)))
        .join('')}
    </div>
  `;

}


function productCard(p){
  const discount = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const wished = state.wishlist.has(p.id);
  const category = CATEGORIES.find(c => String(c.id) === String(p.cat));

  return `
    <article class="pcard" data-id="${p.id}">
      <div class="pcard-media">
        <a href="${p.url || '#'}" aria-label="${p.name}" style="display:flex;width:100%;height:100%;align-items:center;justify-content:center">
          ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:contain;padding:12px;">` : `<span>${p.em || '📦'}</span>`}
        </a>
        <div class="pcard-badges">
          ${discount ? `<span class="tag tag-off">${discount}٪</span>` : ''}
          ${p.badge === 'new' ? '<span class="tag tag-new">جدید</span>' : ''}
        </div>
        <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="افزودن به علاقه‌مندی">${ICON_HEART}</button>
      </div>
      <div class="pcard-body">
        <span class="pcard-cat">${p.brand || ''} · ${category?.name || p.category_name || ''}</span>
        <a class="pcard-title" href="${p.url || '#'}">${p.name}</a>
        <div class="rating-row">${starsHtml(p.rating || 0)}<span>${p.rating || 0}</span></div>
        <div class="price-row">
          <span class="price-now mono">${toman(p.price)}</span>
          ${p.old ? `<span class="price-old mono">${toman(p.old)}</span>` : ''}
          <span class="price-unit">تومان</span>
        </div>
        <div class="pcard-actions">
          <button class="add-cart-btn" data-add="${p.id}" ${Number(p.stock || 0) <= 0 ? 'disabled' : ''}>${ICON_CART} افزودن به سبد</button>
          <button class="qv-btn" data-qv="${p.id}" aria-label="مشاهده سریع">${ICON_EYE}</button>
        </div>
      </div>
    </article>`;
}

function renderProducts(){

  const list = getFiltered();

  const shown =
    list.slice(0,state.visibleCount);

  const resultCount =
    document.getElementById('resultCount');

  if(resultCount){
    resultCount.textContent =
      list.length.toLocaleString('fa-IR');
  }

  const productGrid =
    document.getElementById('productGrid');

  if(productGrid){

    productGrid.innerHTML =
      shown.length
        ? shown.map(productCard).join('')
        :
        `
          <div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-dim);">
            <div style="font-size:40px;margin-bottom:10px;">🔍</div>
            محصولی با این فیلترها پیدا نشد.
          </div>
        `;

  }

  if(loadMoreBtn){

    loadMoreBtn.style.display =
      list.length > state.visibleCount
        ? 'inline-flex'
        : 'none';

  }

  bindProductEvents();

}


function bindProductEvents(){

  document.querySelectorAll('[data-add]')
    .forEach(btn=>{

      btn.addEventListener('click',()=>{

        addToCart(
          Number(btn.dataset.add)
        );

      });

    });


  document.querySelectorAll('[data-wish]')
    .forEach(btn=>{

      btn.addEventListener('click',()=>{

        toggleWishlist(
          Number(btn.dataset.wish)
        );

      });

    });


  document.querySelectorAll('[data-qv]')
    .forEach(btn=>{

      btn.addEventListener('click',()=>{

        openQuickView(
          Number(btn.dataset.qv)
        );

      });

    });

}



/* ================= CART - DJANGO SESSION ================= */

let cartItems = [];
let cartTotal = 0;
let cartCount = 0;

function getCSRFToken() {
  const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}

async function cartRequest(url, method = 'GET', data = null) {
  const options = {
    method,
    credentials: 'same-origin',
    headers: {
      'Accept': 'application/json'
    }
  };

  if (method !== 'GET') {
    options.headers['Content-Type'] = 'application/json';
    options.headers['X-CSRFToken'] = getCSRFToken();
    options.body = JSON.stringify(data || {});
  }

  const response = await fetch(url, options);
  const contentType = response.headers.get('content-type') || '';
  let result;
  if (contentType.includes('application/json')) {
    result = await response.json();
  } else {
    const raw = await response.text();
    console.error('پاسخ غیر JSON از سرور:', raw.slice(0, 300));
    result = {
      success: false,
      message: response.status === 403
        ? 'درخواست توسط CSRF مسدود شد؛ صفحه را تازه‌سازی کنید.'
        : `سرور پاسخ غیرمنتظره داد (HTTP ${response.status}).`
    };
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'خطا در ارتباط با سبد خرید');
  }

  return result;
}

function syncCart(data) {
  cartItems = data.items || [];
  cartTotal = Number(data.total || 0);
  cartCount = Number(data.count || 0);

  state.cart = {};

  cartItems.forEach(item => {
    state.cart[item.product_id ?? item.id] = item.quantity;
  });

  renderCart();
  renderCartPage();
  updateBadges();
}

window.syncCart = syncCart;

async function loadCart() {
  try {
    const data = await cartRequest(CART_URLS.detail);
    syncCart(data);
  } catch (error) {
    console.error('خطای دریافت سبد خرید:', error);
  }
}

async function addToCart(id, qty = 1) {
  try {
    const data = await cartRequest(CART_URLS.add, 'POST', {
      product_id: Number(id),
      quantity: Number(qty)
    });

    syncCart(data);

    const item = cartItems.find(p => Number(p.product_id ?? p.id) === Number(id));

    showToast(
      item ? `«${item.name}» به سبد اضافه شد` : 'محصول به سبد اضافه شد',
      ICON_CHECK
    );

  } catch (error) {
    showToast(error.message || 'افزودن محصول ناموفق بود', ICON_CLOSE);
  }
}

async function changeQty(id, delta) {
  const item = cartItems.find(p => Number(p.product_id ?? p.id) === Number(id));
  if (!item) return;

  const quantity = item.quantity + Number(delta);

  try {
    let data;

    if (quantity <= 0) {
      data = await cartRequest(CART_URLS.remove, 'POST', {
        product_id: Number(id)
      });
    } else {
      data = await cartRequest(CART_URLS.update, 'POST', {
        product_id: Number(id),
        quantity
      });
    }

    syncCart(data);

  } catch (error) {
    showToast(error.message || 'تغییر تعداد ناموفق بود', ICON_CLOSE);
  }
}

async function removeFromCart(id) {
  try {
    const data = await cartRequest(CART_URLS.remove, 'POST', {
      product_id: Number(id)
    });

    syncCart(data);

  } catch (error) {
    showToast(error.message || 'حذف محصول ناموفق بود', ICON_CLOSE);
  }
}


function renderCartPage() {
  const container = document.getElementById('cartPageItems');
  const total = document.getElementById('cartPageTotal');
  const count = document.getElementById('cartPageCount');
  if (!container) return;

  if (count) count.textContent = cartCount.toLocaleString('fa-IR');
  if (total) total.textContent = `${toman(cartTotal)} تومان`;

  if (!cartItems.length) {
    container.innerHTML = '<div class="drawer-empty"><p>سبد خرید شما خالی است.</p><a class="btn btn-primary" href="/">بازگشت به فروشگاه</a></div>';
    return;
  }

  container.innerHTML = cartItems.map(item => `
    <article class="cart-page-item">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<div class="em">📦</div>'}
      <div class="cart-page-info">
        <a href="${item.url || '#'}"><strong>${item.name}</strong></a>
        <span>${toman(item.price)} تومان</span>
        <small>جمع این کالا: ${toman(item.subtotal)} تومان · موجودی: ${Number(item.stock).toLocaleString('fa-IR')}</small>
      </div>
      <div class="qty-ctrl">
        <button data-page-qty="-1" data-id="${item.product_id ?? item.id}" aria-label="کاهش تعداد">−</button>
        <span>${Number(item.quantity).toLocaleString('fa-IR')}</span>
        <button data-page-qty="1" data-id="${item.product_id ?? item.id}" aria-label="افزایش تعداد" ${item.quantity >= item.stock ? 'disabled' : ''}>+</button>
      </div>
      <button class="remove-line" data-page-remove="${item.product_id ?? item.id}">حذف</button>
    </article>
  `).join('');

  container.querySelectorAll('[data-page-qty]').forEach(button => button.addEventListener('click', () => changeQty(Number(button.dataset.id), Number(button.dataset.pageQty))));
  container.querySelectorAll('[data-page-remove]').forEach(button => button.addEventListener('click', () => removeFromCart(Number(button.dataset.pageRemove))));
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');

  if (!body || !foot) return;

  if (!cartItems.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        ${ICON_BAG}
        <p>سبد خرید شما خالی است</p>
      </div>
    `;
    foot.innerHTML = '';
    return;
  }

  body.innerHTML = cartItems.map(item => `
    <div class="cart-line">
      ${
        item.image
          ? `<img src="${item.image}" alt=""
              style="width:64px;height:64px;object-fit:contain;border-radius:10px;">`
          : `<div class="em">${ICON_BAG}</div>`
      }

      <div class="cart-line-body">
        <a href="${item.url || '#'}"><b>${item.name}</b></a>

        <span class="price-now mono">
          ${toman(item.price)} تومان
        </span>

        <div class="qty-ctrl">
          <button data-qty="-1" data-id="${item.product_id ?? item.id}" aria-label="کاهش تعداد">
            ${ICON_MINUS}
          </button>

          <span>${Number(item.quantity).toLocaleString('fa-IR')}</span>

          <button
            data-qty="1"
            data-id="${item.product_id ?? item.id}"
            aria-label="افزایش تعداد"
            ${item.quantity >= item.stock ? 'disabled' : ''}
          >
            ${ICON_PLUS}
          </button>
        </div>
      </div>

      <button class="remove-line" data-remove="${item.product_id ?? item.id}" aria-label="حذف محصول">
        ${ICON_TRASH}
      </button>
    </div>
  `).join('');

  foot.innerHTML = `
    <div class="sum-row">
      <span>جمع کالاها</span>
      <span class="mono">${toman(cartTotal)} تومان</span>
    </div>

    <div class="sum-row">
      <span>هزینه ارسال</span>
      <span>محاسبه در مرحله سفارش</span>
    </div>

    <div class="sum-row total">
      <span>مبلغ کالاها</span>
      <b class="mono">${toman(cartTotal)} تومان</b>
    </div>

    <a class="btn btn-primary" href="/cart/page/" style="display:flex;width:100%;justify-content:center;margin-top:10px;">مشاهده سبد خرید کامل</a>
  `;

  body.querySelectorAll('[data-qty]').forEach(button => {
    button.addEventListener('click', () => {
      changeQty(Number(button.dataset.id), Number(button.dataset.qty));
    });
  });

  body.querySelectorAll('[data-remove]').forEach(button => {
    button.addEventListener('click', () => {
      removeFromCart(Number(button.dataset.remove));
    });
  });


}

// بازیابی سبد ذخیره‌شده در Session جنگو هنگام بارگذاری صفحه
loadCart();



/* ================= WISHLIST ================= */

async function toggleWishlist(id){
  const product = (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []).find(item => Number(item.id) === Number(id));
  if (!product?.wishlist_url) return;
  const token = document.querySelector('input[name="csrfmiddlewaretoken"]')?.value || (document.cookie.match(/(?:^|; )csrftoken=([^;]+)/)?.[1] || '');
  try {
    const response = await fetch(product.wishlist_url, {
      method: 'POST', credentials: 'same-origin',
      headers: {'X-CSRFToken': decodeURIComponent(token), 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json'}
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.message || 'تغییر علاقه‌مندی انجام نشد.');
    if (data.added) state.wishlist.add(Number(id)); else state.wishlist.delete(Number(id));
    renderProducts(); renderWishlist(); updateBadges();
    showToast(data.message || 'علاقه‌مندی‌ها به‌روزرسانی شد.', ICON_CHECK);
  } catch (error) {
    showToast(error.message || 'ارتباط با سرور برقرار نشد.', ICON_CLOSE);
  }
}


function renderWishlist(){

  const body =
    document.getElementById('wishBody');

  if(!body) return;


  if(!state.wishlist.size){

    body.innerHTML = `
      <div class="drawer-empty">
        ${ICON_HEART}
        <p>هنوز چیزی به علاقه‌مندی‌ها اضافه نکرده‌ای</p>
      </div>
    `;

    return;

  }


  body.innerHTML =
    [...state.wishlist].map(id=>{

      const p =
        PRODUCTS.find(x=>x.id===id);

      if(!p) return '';

      return `
        <div class="wish-line">

          <div
            class="em"
            style="
              width:56px;
              height:56px;
              border-radius:10px;
              background:var(--bg-elev);
              display:flex;
              align-items:center;
              justify-content:center;
              font-size:26px;
            "
          >
            ${p.em}
          </div>

          <div class="cart-line-body">

            <b>${p.name}</b>

            <span class="price-now mono">
              ${toman(p.price)} تومان
            </span>

          </div>

          <button
            class="btn btn-sm btn-ghost"
            data-wadd="${p.id}"
          >
            افزودن
          </button>

        </div>
      `;

    }).join('');


  body.querySelectorAll('[data-wadd]')
    .forEach(b=>{

      b.addEventListener('click',()=>{

        addToCart(
          Number(b.dataset.wadd)
        );

      });

    });

}



function updateBadges() {
  const wishCount = state.wishlist.size;

  const cb = document.getElementById('cartBadge');
  const wb = document.getElementById('wishBadge');

  if (cb) {
    cb.textContent = cartCount.toLocaleString('fa-IR');
    cb.classList.toggle('hide', cartCount === 0);
  }

  if (wb) {
    wb.textContent = wishCount.toLocaleString('fa-IR');
    wb.classList.toggle('hide', wishCount === 0);
  }
}



/* ================= DRAWERS ================= */

function openDrawer(d){

  if(!d) return;

  d.classList.add('show');

  overlay?.classList.add('show');

}


function closeDrawers(){

  cartDrawer?.classList.remove('show');
  wishDrawer?.classList.remove('show');
  mobileNav?.classList.remove('show');
  overlay?.classList.remove('show');

}


document
  .getElementById('cartBtn')
  ?.addEventListener(
    'click',
    ()=>openDrawer(cartDrawer)
  );


document
  .getElementById('wishlistBtn')
  ?.addEventListener('click', () => {
    if (typeof PRODUCTS === 'undefined') {
      window.location.href = '/wishlist/';
      return;
    }
    openDrawer(wishDrawer);
  });


document
  .getElementById('closeCart')
  ?.addEventListener(
    'click',
    closeDrawers
  );


document
  .getElementById('closeWish')
  ?.addEventListener(
    'click',
    closeDrawers
  );


overlay?.addEventListener(
  'click',
  closeDrawers
);


/* ================= QUICK VIEW ================= */

const qvOverlay =
  document.getElementById('qvOverlay');


function openQuickView(id){

  const p =
    PRODUCTS.find(x=>x.id===id);

  if(!p || !qvOverlay) return;

  const discount =
    p.old
      ? Math.round((1-p.price/p.old)*100)
      : 0;

  const category =
    CATEGORIES.find(c=>String(c.id)===String(p.cat));


  document.getElementById('qvBox').innerHTML = `

    <button
      class="icon-btn modal-close"
      id="qvClose"
    >
      ${ICON_CLOSE}
    </button>

    <div class="modal-media">
      ${p.em}
    </div>

    <div class="modal-info">

      <span class="eyebrow">
        ${p.brand} · ${category?.name || ''}
      </span>

      <h3>${p.name}</h3>

      <div class="rating-row">
        ${starsHtml(p.rating)}
        <span>${p.rating} از ${p.reviews} نظر</span>
      </div>

      <p class="modal-desc">
        این کالا با کیفیت ساخت بالا، گارانتی معتبر و ارسال سریع، یکی از پرطرفدارترین انتخاب‌های مشتریان نئوکالا در دسته خودش است.
        ${
          discount
            ? `هم‌اکنون با ${discount}٪ تخفیف ویژه در دسترس است.`
            : ''
        }
      </p>

      <div class="price-row">

        <span
          class="price-now mono"
          style="font-size:22px;"
        >
          ${toman(p.price)}
        </span>

        ${
          p.old
            ? `<span class="price-old mono">${toman(p.old)}</span>`
            : ''
        }

        <span class="price-unit">
          تومان
        </span>

      </div>

      <div class="modal-actions">

        <button
          class="btn btn-primary"
          id="qvAdd"
          style="flex:1;"
        >
          ${ICON_CART}
          افزودن به سبد خرید
        </button>

        <button
          class="icon-btn"
          id="qvWish"
        >
          ${ICON_HEART}
        </button>

      </div>

    </div>
  `;


  qvOverlay.classList.add('show');


  document
    .getElementById('qvClose')
    ?.addEventListener(
      'click',
      ()=>qvOverlay.classList.remove('show')
    );


  document
    .getElementById('qvAdd')
    ?.addEventListener('click',()=>{

      addToCart(id);

      qvOverlay.classList.remove('show');

    });


  document
    .getElementById('qvWish')
    ?.addEventListener('click',()=>{

      toggleWishlist(id);

      document
        .getElementById('qvWish')
        ?.classList.toggle('active');

    });

}


qvOverlay?.addEventListener('click',(e)=>{

  if(e.target===qvOverlay){

    qvOverlay.classList.remove('show');

  }

});


/* ================= TOAST ================= */

function showToast(msg,icon=''){

  const wrap =
    document.getElementById('toastWrap');

  if(!wrap) return;

  const t =
    document.createElement('div');

  t.className='toast';

  t.innerHTML =
    `<span>${msg}</span>${icon}`;

  wrap.appendChild(t);


  setTimeout(()=>{

    t.style.opacity='0';
    t.style.transform='translateY(10px)';
    t.style.transition='.25s';

    setTimeout(
      ()=>t.remove(),
      260
    );

  },2800);

}


/* ================= NEWSLETTER / CONTACT ================= */

async function submitFormWithJson(form, successFallback) {
  const response = await fetch(form.action, {
    method: 'POST', body: new FormData(form), credentials: 'same-origin',
    headers: {'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json'}
  });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(data.message || 'ارسال اطلاعات انجام نشد.');
  const successMessage = data.ticket_number
  ? `${data.message} کد پیگیری: ${data.ticket_number}`
  : (data.message || successFallback);

showToast(successMessage, ICON_CHECK);
  form.reset();
}

document.getElementById('nlForm')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try { await submitFormWithJson(form, 'عضویت شما ثبت شد.'); }
  catch (error) { showToast(error.message, ICON_CLOSE); }
  finally { if (button) button.disabled = false; }
});

document.getElementById('contactForm')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = {
    name: form.elements.name.value.trim(), email: form.elements.email.value.trim(),
    subject: form.elements.subject.value.trim(), message: form.elements.message.value.trim()
  };
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  toggleFieldError('f-name', fields.name.length > 1);
  toggleFieldError('f-email', emailOk);
  toggleFieldError('f-subject', fields.subject.length > 2);
  toggleFieldError('f-message', fields.message.length > 5);
  if (!(fields.name.length > 1 && emailOk && fields.subject.length > 2 && fields.message.length > 5)) return;
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try { await submitFormWithJson(form, 'پیام شما ثبت شد.'); }
  catch (error) { showToast(error.message, ICON_CLOSE); }
  finally { if (button) button.disabled = false; }
});

function toggleFieldError(id,ok){

  document
    .getElementById(id)
    ?.classList
    .toggle('invalid',!ok);

}


/* ================= FAQ ================= */

const faqList =
  document.getElementById('faqList');

if(faqList){

  faqList.innerHTML =
    (typeof FAQS !== 'undefined' ? FAQS : []).map((f,i)=>`

      <div
        class="faq-item"
        id="faq-${i}"
      >

        <button class="faq-q">
          ${f.q}
          ${ICON_PLUS}
        </button>

        <div class="faq-a">
          <p>${f.a}</p>
        </div>

      </div>

    `).join('');


  faqList
    .querySelectorAll('.faq-item')
    .forEach(item=>{

      const q =
        item.querySelector('.faq-q');

      const a =
        item.querySelector('.faq-a');


      q.addEventListener('click',()=>{

        const isOpen =
          item.classList.contains('open');


        faqList
          .querySelectorAll('.faq-item')
          .forEach(i=>{

            i.classList.remove('open');

            i.querySelector('.faq-a')
              .style.maxHeight=null;

          });


        if(!isOpen){

          item.classList.add('open');

          a.style.maxHeight =
            a.scrollHeight+'px';

        }

      });

    });

}


/* ================= COUNTDOWN ================= */

let dealEnd =
  Date.now() +
  1000*60*60*7 +
  1000*60*24;


function tickCountdown(){

  let diff =
    Math.max(
      0,
      dealEnd-Date.now()
    );

  const h =
    Math.floor(diff/3600000);

  diff -= h*3600000;

  const m =
    Math.floor(diff/60000);

  diff -= m*60000;

  const s =
    Math.floor(diff/1000);


  const cdH =
    document.getElementById('cdH');

  const cdM =
    document.getElementById('cdM');

  const cdS =
    document.getElementById('cdS');


  if(cdH){
    cdH.textContent =
      String(h).padStart(2,'0');
  }

  if(cdM){
    cdM.textContent =
      String(m).padStart(2,'0');
  }

  if(cdS){
    cdS.textContent =
      String(s).padStart(2,'0');
  }

}


setInterval(
  tickCountdown,
  1000
);

tickCountdown();


/* ================= LIVE USER COUNTER ================= */

setInterval(()=>{

  const el =
    document.getElementById('statUsers');

  if(!el) return;

  const base =
    218000 +
    Math.floor(Math.random()*400);

  el.textContent =
    Math.floor(base/1000)+'K+';

},4000);


/* ================= ABOUT COUNTERS ================= */

let countersAnimated=false;


function animateCounters(){

  if(countersAnimated) return;

  countersAnimated=true;


  document
    .querySelectorAll('.counter')
    .forEach(el=>{

      const target =
        Number(el.dataset.target);

      let cur=0;

      const step =
        Math.max(
          1,
          Math.round(target/60)
        );


      const iv =
        setInterval(()=>{

          cur += step;

          if(cur>=target){

            cur=target;

            clearInterval(iv);

          }

          el.textContent =
            cur.toLocaleString('fa-IR');

        },20);

    });

}


/* ================= AUTH + REGISTER OTP ================= */

document.addEventListener(
  "DOMContentLoaded",
  function(){

    const authOverlay =
      document.getElementById("authOverlay");

    const accountOverlay =
      document.getElementById("accountOverlay");

    const accountBtn =
      document.getElementById("accountBtn");

    const authClose =
      document.getElementById("authClose");

    const accountClose =
      document.getElementById("accountClose");

    const loginPanel =
      document.getElementById("loginPanel");

    const registerPanel =
      document.getElementById("registerPanel");

    const showRegister =
      document.getElementById("showRegister");

    const showLogin =
      document.getElementById("showLogin");

    const loginForm =
      document.getElementById("loginForm");

    const registerForm =
      document.getElementById("registerForm");


    /* ================= AUTH STATE ================= */

    function openLogin(){

      if(
        !authOverlay ||
        !loginPanel ||
        !registerPanel
      ){
        return;
      }

      accountOverlay?.classList.remove("show");

      loginPanel.classList.remove("hidden");
      registerPanel.classList.add("hidden");

      authOverlay.classList.add("show");

      document.body.style.overflow="hidden";

    }


    function openRegister(){

      if(
        !authOverlay ||
        !loginPanel ||
        !registerPanel
      ){
        return;
      }

      loginPanel.classList.add("hidden");
      registerPanel.classList.remove("hidden");

      authOverlay.classList.add("show");

      document.body.style.overflow="hidden";

    }


    function closeAuth(){

      authOverlay?.classList.remove("show");

      document.body.style.overflow="";

    }


    function openAccount(){

      if(!accountOverlay) return;

      authOverlay?.classList.remove("show");

      accountOverlay.classList.add("show");

      document.body.style.overflow="hidden";

    }


    function closeAccount(){

      accountOverlay?.classList.remove("show");

      document.body.style.overflow="";

    }



/* ================= ACCOUNT BUTTON ================= */

// دکمه حساب کاربری: ورود یا بازکردن پروفایل
accountBtn?.addEventListener("click", function (event) {
    event.preventDefault();

    // اگر کاربر وارد حساب شده، پنل پروفایل را باز کن
    const openUserPanel = document.getElementById("openUserPanel");

    if (openUserPanel) {
        openAccount();
    } else {
        // اگر وارد نشده، فرم ورود را نمایش بده
        openLogin();
    }
});

// دکمه مخصوص پنل کاربر واردشده
document.getElementById("openUserPanel")?.addEventListener("click", function (event) {
    event.preventDefault();
    openAccount();
});



    /* ================= PROFILE EDIT MODAL ================= */
    const profileOverlay = document.getElementById("profileEditOverlay");
    const profileOpen = document.getElementById("openProfileEditModal");
    const profileClose = document.getElementById("profileEditClose");
    const profileForm = document.getElementById("profileEditForm");
    const profileError = document.getElementById("profileEditError");

const closeProfile = () => {
    if (!profileOverlay) return;

    profileOverlay.classList.remove("show");
    profileOverlay.hidden = true;
    profileOverlay.style.display = "none";

    document.body.style.overflow =
        accountOverlay?.classList.contains("show") ? "hidden" : "";
};

profileOpen?.addEventListener("click", () => {
    if (!profileOverlay) return;

    profileOverlay.hidden = false;
    profileOverlay.style.display = "flex";
    profileOverlay.classList.add("show");

    document.body.style.overflow = "hidden";
});
   profileOpen?.addEventListener("click", () => {
      if (!profileOverlay) return;
      profileOverlay.hidden = false; profileOverlay.style.display = "flex"; document.body.style.overflow = "hidden";
    });
    profileClose?.addEventListener("click", closeProfile);
    profileOverlay?.addEventListener("click", event => { if (event.target === profileOverlay) closeProfile(); });
    profileForm?.addEventListener("submit", async event => {
      event.preventDefault();
      const submit = profileForm.querySelector('button[type="submit"]');
      if (submit) submit.disabled = true;
      if (profileError) profileError.textContent = "";
      try {
        const response = await fetch(profileForm.action, {method: "POST", body: new FormData(profileForm), credentials: "same-origin", headers: {"X-Requested-With": "XMLHttpRequest", "Accept": "application/json"}});
        const data = await response.json();
        if (!response.ok || !data.success) {
          const messages = data.errors ? Object.values(data.errors).flat().map(item => item.message).join(" ") : data.message;
          throw new Error(messages || "ذخیره اطلاعات انجام نشد.");
        }
        const nameNode = document.querySelector(".account-user h2");
        const emailNode = document.querySelector(".account-user p");
        if (nameNode) nameNode.textContent = data.full_name;
        if (emailNode) emailNode.textContent = data.email || "ایمیل ثبت نشده";
        const accountInfoEmail = document.getElementById("accountInfoEmail");
        if (accountInfoEmail) accountInfoEmail.textContent = data.email || "ثبت نشده";
        showToast(data.message, ICON_CHECK);
        closeProfile();
      } catch (error) {
        if (profileError) profileError.textContent = error.message;
        else showToast(error.message, ICON_CLOSE);
      } finally { if (submit) submit.disabled = false; }
    });

    /* ================= SWITCH ================= */

    showRegister?.addEventListener(
      "click",
      openRegister
    );


    showLogin?.addEventListener(
      "click",
      openLogin
    );


    /* ================= CLOSE ================= */

    authClose?.addEventListener(
      "click",
      closeAuth
    );

    accountClose?.addEventListener(
      "click",
      closeAccount
    );


    authOverlay?.addEventListener(
      "click",
      function(event){

        if(event.target===authOverlay){
          closeAuth();
        }

      }
    );


    accountOverlay?.addEventListener(
      "click",
      function(event){

        if(event.target===accountOverlay){
          closeAccount();
        }

      }
    );


    /* ================= ESC ================= */

    document.addEventListener(
      "keydown",
      function(event){

        if(event.key==="Escape"){

          closeAuth();
          closeAccount();
          closeProfile();

        }

      }
    );


    /* ================= PASSWORD TOGGLE ================= */

    document
      .querySelectorAll(".password-toggle")
      .forEach(button=>{

        button.addEventListener(
          "click",
          function(){

            const targetId =
              button.getAttribute("data-target");

            const input =
              document.getElementById(targetId);

            if(!input) return;


            if(input.type==="password"){

              input.type="text";

              button.style.color="#ff6b00";

            }else{

              input.type="password";

              button.style.color="";

            }

          }
        );

      });





/* ================= REGISTER OTP - DJANGO ================= */

const phoneInput = document.getElementById("phoneInput");
const otpInput = document.getElementById("otpInput");
const registerPhone = document.getElementById("registerPhone");

const phoneStep = document.getElementById("phoneStep");
const otpStep = document.getElementById("otpStep");
const completeRegisterStep =
    document.getElementById("completeRegisterStep");

const sendCodeBtn = document.getElementById("sendCodeBtn");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");
const resendBtn = document.getElementById("resendBtn");
const phoneError = document.getElementById("phoneError");

function getCsrfToken() {
    return (
        document.querySelector("[name=csrfmiddlewaretoken]")?.value ||
        document.cookie
            .split("; ")
            .find(row => row.startsWith("csrftoken="))
            ?.split("=")[1] ||
        ""
    );
}

async function postForm(url, values) {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "X-CSRFToken": getCsrfToken(),
            "X-Requested-With": "XMLHttpRequest"
        },
        body: new URLSearchParams(values).toString(),
        credentials: "same-origin"
    });

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error(
            `پاسخ سرور معتبر نیست. کد وضعیت: ${response.status}`
        );
    }

    if (!response.ok || data.status !== "success") {
        throw new Error(
            data.message || `درخواست ناموفق بود (${response.status}).`
        );
    }

    return data;
}

function showPhoneError(message) {
    if (!phoneError) return;

    phoneError.textContent = message;
    phoneError.style.display = "block";
}

function hidePhoneError() {
    if (phoneError) {
        phoneError.style.display = "none";
    }
}

phoneInput?.addEventListener("input", hidePhoneError);

function showOtpStep(phone) {
    if (registerPhone) {
        registerPhone.value = phone;
    }

    if (phoneStep) {
        phoneStep.style.display = "none";
    }

    if (otpStep) {
        otpStep.style.display = "block";
    }

    if (completeRegisterStep) {
        completeRegisterStep.style.display = "none";
    }

    if (otpInput) {
        otpInput.value = "";
        otpInput.focus();
    }
}

/* ارسال کد پیامکی */

sendCodeBtn?.addEventListener("click", async function (event) {
    event.preventDefault();

    const phone = phoneInput?.value.trim() || "";

    if (!/^09\d{9}$/.test(phone)) {
        showPhoneError("لطفاً یک شماره موبایل صحیح وارد کنید؛ مثال: 09123456789");
        phoneInput?.focus();
        return;
    }

    hidePhoneError();
    sendCodeBtn.disabled = true;

    try {
        const data = await postForm("/account/send-code/", {
            phone: phone
        });

        showOtpStep(phone);
        startOtpTimer(120);

        showToast(
            data.message || "کد تأیید ارسال شد.",
            ICON_CHECK
        );

    } catch (error) {
        console.error("Send SMS code error:", error);

        showToast(
            error.message || "ارسال کد پیامکی ناموفق بود.",
            ICON_CHECK
        );

    } finally {
        sendCodeBtn.disabled = false;
    }
});

/* تأیید کد پیامکی در سرور */

verifyOtpBtn?.addEventListener("click", async function (event) {
    event.preventDefault();

    const phone = registerPhone?.value.trim() || "";
    const code = otpInput?.value.trim() || "";

    if (!phone) {
        showToast("شماره موبایل پیدا نشد؛ دوباره شماره را وارد کنید.", ICON_CHECK);
        return;
    }

    if (!/^\d{5}$/.test(code)) {
        showToast("لطفاً کد پیامکی ۵ رقمی را وارد کنید.", ICON_CHECK);
        otpInput?.focus();
        return;
    }

    verifyOtpBtn.disabled = true;

    try {
        const data = await postForm("/account/verify-code/", {
            phone: phone,
            code: code
        });

        if (otpStep) {
            otpStep.style.display = "none";
        }

        if (completeRegisterStep) {
            completeRegisterStep.style.display = "block";
        }

        showToast(
            data.message || "شماره موبایل تأیید شد.",
            ICON_CHECK
        );

        document.getElementById("registerFirstName")?.focus();

    } catch (error) {
        console.error("Verify SMS code error:", error);

        showToast(
            error.message || "تأیید کد انجام نشد.",
            ICON_CHECK
        );

        otpInput?.focus();

    } finally {
        verifyOtpBtn.disabled = false;
    }
});

/* ارسال مجدد کد از طریق Django */

resendBtn?.addEventListener("click", async function (event) {
    event.preventDefault();

    if (resendBtn.disabled) return;

    const phone = registerPhone?.value.trim() || "";

    if (!/^09\d{9}$/.test(phone)) {
        showToast("شماره موبایل معتبر نیست؛ دوباره وارد کنید.", ICON_CHECK);
        return;
    }

    resendBtn.disabled = true;

    try {
        const data = await postForm("/account/send-code/", {
            phone: phone
        });

        if (otpInput) {
            otpInput.value = "";
            otpInput.focus();
        }

        startOtpTimer(120);

        showToast(
            data.message || "کد جدید ارسال شد.",
            ICON_CHECK
        );

    } catch (error) {
        console.error("Resend SMS code error:", error);

        showToast(
            error.message || "ارسال مجدد کد ناموفق بود.",
            ICON_CHECK
        );

        // اگر سرور به دلیل محدودیت زمانی درخواست را رد کرد،
        // دکمه پس از ۵ ثانیه دوباره فعال می‌شود.
        setTimeout(() => {
            if (resendBtn) {
                resendBtn.disabled = false;
            }
        }, 5000);
    }
});

/* ================= END REGISTER OTP ================= */

/* ================= REGISTER FORM - DJANGO ================= */

registerForm?.addEventListener("submit", async function (event) {
    event.preventDefault();

    const firstName =
        document.getElementById("registerFirstName")?.value.trim() || "";

    const lastName =
        document.getElementById("registerLastName")?.value.trim() || "";

    const email =
        document.getElementById("registerEmail")?.value.trim() || "";

    const password =
        document.getElementById("registerPassword")?.value || "";

    const phone = registerPhone?.value.trim() || "";

    if (!firstName || !lastName) {
        showToast("نام و نام خانوادگی را وارد کنید.", ICON_CHECK);
        return;
    }

    if (!email) {
        showToast("ایمیل را وارد کنید.", ICON_CHECK);
        return;
    }

    if (password.length < 8) {
        showToast("رمز عبور باید حداقل ۸ کاراکتر باشد.", ICON_CHECK);
        return;
    }

    if (!phone) {
        showToast("شماره موبایل تأییدشده پیدا نشد.", ICON_CHECK);
        return;
    }

    const csrfToken =
        document.querySelector("[name=csrfmiddlewaretoken]")?.value ||
        document.cookie
            .split("; ")
            .find(row => row.startsWith("csrftoken="))
            ?.split("=")[1];

    const body = new URLSearchParams({
        phone: phone,
        first_name: firstName,
        last_name: lastName,
        email: email,
        password: password
    });

    try {
        const response = await fetch("/account/register/", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "X-CSRFToken": csrfToken || "",
                "X-Requested-With": "XMLHttpRequest"
            },
            body: body.toString(),
            credentials: "same-origin"
        });

        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            showToast(
                data.message || "ثبت‌نام انجام نشد.",
                ICON_CHECK
            );
            return;
        }

        showToast(data.message || "ثبت‌نام موفق بود!", ICON_CHECK);

        if (data.redirect) {
            window.location.href = data.redirect;
        }

    } catch (error) {
        console.error("Registration error:", error);
        showToast("ارتباط با سرور برقرار نشد.", ICON_CHECK);
    }
});
});


/* ================= OTP TIMER ================= */

let otpTimer=null;


function startOtpTimer(seconds){

  const timer =
    document.getElementById("timer");

  const resendBtn =
    document.getElementById("resendBtn");


  if(!timer || !resendBtn){
    return;
  }


  if(otpTimer){
    clearInterval(otpTimer);
  }


  resendBtn.disabled=true;


  function updateTimer(){

    const minutes =
      Math.floor(seconds/60);

    const secs =
      seconds%60;


    timer.textContent =
      String(minutes).padStart(2,"0") +
      ":" +
      String(secs).padStart(2,"0");


    if(seconds<=0){

      clearInterval(otpTimer);

      otpTimer=null;

      timer.textContent="00:00";

      resendBtn.disabled=false;

      return;

    }


    seconds--;

  }


  updateTimer();

  otpTimer =
    setInterval(
      updateTimer,
      1000
    );

}

function toman(amount) {
    return Number(amount || 0).toLocaleString('fa-IR');
}
/* ================= INIT ================= */

if (typeof PRODUCTS !== 'undefined') {
  renderProducts();
}
renderCart();
renderWishlist();
updateBadges();

/* NEO-KALA THEME SWITCHER */

(() => {
    const root = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');

    const savedTheme = localStorage.getItem('neokala_theme');

    const systemDark = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);

        localStorage.setItem('neokala_theme', theme);

        if (icon) {
            icon.innerHTML = theme === 'dark'
                ? `<path d="M21 12.8A9 9 0 0 1 11.2 3
                    9 9 0 1 0 21 12.8Z"/>`
                : `<circle cx="12" cy="12" r="4"/>
                   <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42
                   m11.3 11.3 1.42 1.42M2 12h2m16 0h2
                   M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>`;
        }

        if (toggle) {
            toggle.setAttribute(
                'aria-label',
                theme === 'dark' ? 'فعال‌سازی تم روشن' : 'فعال‌سازی تم تاریک'
            );
        }
    }

    setTheme(savedTheme || (systemDark ? 'dark' : 'light'));

    toggle?.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
    });
})();
