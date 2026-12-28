
  const ico = p => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

  /* ---------- Services (Value-driven) ---------- */
  const services = [
    {
      icon: ico('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/>'),
      title: "طراحی سایت شرکتی و برندینگ",
      desc: "طراحی ظاهری مدرن و اختصاصی که اعتماد مشتریان را در همان نگاه اول جلب کرده و خدمات شما را حرفه‌ای نمایش می‌دهد.",
      benefit: "اعتبار بیشتر در نگاه اول مشتری"
    },
    {
      icon: ico('<path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6"/>'),
      title: "ساخت فروشگاه اینترنتی اختصاصی",
      desc: "پیاده‌سازی سیستم فروش آنلاین با مدیریت ساده محصولات، سبد خرید سریع، پنل کاربری و مسیر خرید بدون پیچیدگی.",
      benefit: "فروش ۲۴ ساعته بدون محدودیت قالب"
    },
    {
      icon: ico('<path d="M8 9l-4 4 4 4M16 9l4 4-4 4M13 5l-2 14"/>'),
      title: "توسعه بک‌اند و پنل با Django",
      desc: "ساخت سامانه‌های تحت وب، داشبوردهای مدیریتی و سیستم ورود و ثبت‌نام کاربران با رعایت اصول امنیتی استاندارد.",
      benefit: "امنیت استاندارد و قابلیت توسعه در آینده"
    },
    {
      icon: ico('<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'),
      title: "لندینگ‌پیج‌های پرتبدیل",
      desc: "طراحی صفحات فرود هدفمند برای کمپین‌های تبلیغاتی، معرفی محصول یا جذب سرنخ فروش با تمرکز بر سرعت و دعوت به اقدام.",
      benefit: "تمرکز کامل صفحه روی یک هدف: فروش یا جذب مشتری"
    },
    {
      icon: ico('<path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),
      title: "بازطراحی و مدرن‌سازی سایت",
      desc: "تبدیل وب‌سایت‌های قدیمی، کند یا غیرواکنش‌گرا به یک رابط کاربری امروزی، چشم‌نواز و سازگار با موبایل.",
      benefit: "بهبود تجربه کاربری و کاهش خروج کاربر"
    },
    {
      icon: ico('<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.1-3.1a6 6 0 01-7.9 7.9l-6.9 6.9a2 2 0 01-2.8-2.8l6.9-6.9a6 6 0 017.9-7.9z"/>'),
      title: "پشتیبانی فنی و توسعه امکانات",
      desc: "رفع خطا و کندی در پروژه‌های Django، بهینه‌سازی عملکرد و افزودن امکانات جدید به وب‌سایت فعلی شما.",
      benefit: "آرامش خاطر در نگهداری سیستم"
    }
  ];

  document.getElementById('servicesGrid').innerHTML = services.map((s, i) => `
    <div class="card">
      <span class="num">0${i + 1}</span>
      <div class="card-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <span class="card-benefit">✓ ${s.benefit}</span>
    </div>
  `).join('');

  /* ---------- Process ---------- */
  const steps = [
    { title: "جلسه نیازسنجی رایگان", desc: "بررسی اهداف کسب‌وکار، رقبا و امکانات مورد نیاز. خروجی: نقشه راه، برآورد هزینه و زمان‌بندی تحویل." },
    { title: "طراحی رابط و تجربه کاربری", desc: "چیدمان استاندارد صفحات با تمرکز بر زیبایی بصری، خوانایی فارسی و راحتی کاربر در موبایل. خروجی: طرح صفحات برای تأیید شما." },
    { title: "کدنویسی و توسعه Django", desc: "پیاده‌سازی بخش‌های فنی، پنل مدیریت اختصاصی، فرم‌ها و پایگاه داده با کد تمیز و ایمن. خروجی: نسخه آزمایشی برای بازبینی شما." },
    { title: "تست نهایی، تحویل و آموزش", desc: "بررسی سرعت و امنیت، انتشار روی هاست/سرور، آموزش کار با پنل و شروع دوره پشتیبانی. خروجی: سایت آماده و منتشرشده." }
  ];
  document.getElementById('processGrid').innerHTML = steps.map((s, i) => `
    <div class="process-step">
      <div class="process-num">0${i + 1}</div>
      <h4>${s.title}</h4>
      <p>${s.desc}</p>
    </div>
  `).join('');

  /* ---------- Portfolio Projects ---------- */
  const projects = [
    {
      cat: "وبلاگ",
      tag: "DJANGO · CONTENT PLATFORM",
      url: "neveshtar.ir",
      emoji: "✍️",
      title: "نوشتار | سامانه انتشار محتوا و وبلاگ",
      desc: "پلتفرم انتشار مقاله فارسی با سیستم دسته‌بندی، جست‌وجوی سریع، حساب کاربری نویسندگان، ثبت دیدگاه و پنل مدیریت محتوا." +
          " نسخه کامل و کاربردی پروژه در ویدیو نمایش داده شده است؛ دموی زنده فقط نسخه اولیه (نمایشی) طراحی است.",

      result: "ساختار سئوپسند و پنل فارسی",
      features: ["Django ORM", "سیستم احراز هویت", "جست‌وجوی پیشرفته", "طراحی واکنش‌گرا", "پنل مدیریت سفارشی"]
    },
    {
      cat: "فروشگاهی",
      tag: "DJANGO · E-COMMERCE",
      url: "persiankala.shop",
      emoji: "🛍️",
      title: "پرشین کالا | فروشگاه اینترنتی اختصاصی",
      desc: "فروشگاه آنلاین با مدیریت تنوع کالا، سبد خرید پویا، فرآیند ثبت سفارش مرحله‌ای، پروفایل مشتریان و داشبورد مدیریت فروش. نسخه کامل و کاربردی پروژه در ویدیو نمایش داده شده است؛ دموی زنده فقط نسخه اولیه (نمایشی) طراحی است.",
      result: "تجربه خرید سریع در موبایل",
      features: ["سبد خرید Session/DB", "مدیریت سفارش‌ها", "فیلتر محصولات", "احراز هویت کاربران", "معماری مقیاس‌پذیر"]
    },
    {
      cat: "بازارگاه",
      tag: "UI/UX & DJANGO · MARKETPLACE",
      url: "khanehara.ir",
      emoji: "🛋️",
      title: "خانه آرا | بازارگاه دکوراسیون داخلی",
      desc: "طراحی رابط کاربری مدرن و ساختار چندفروشندگی برای نمایش محصولات دکوراسیون با تمرکز بر جلوه بصری و دسته‌بندی هوشمند. نسخه کامل و کاربردی پروژه در ویدیو نمایش داده شده است؛ دموی زنده فقط نسخه اولیه (نمایشی) طراحی است.",
      result: "رابط کاربری مدرن و چشم‌نواز",
      features: ["طراحی رابط اختصاصی", "دسته‌بندی بصری", "معماری چندفروشندگی", "سازگار با موبایل"]
    }
  ];

  const portGrid = document.getElementById('portGrid');
  portGrid.innerHTML = projects.map((p, idx) => `
    <div class="port-card" data-cat="${p.cat}">
      <div class="port-thumb">
        <div class="port-mockup">
          <div class="mock-bar">
            <div class="mock-dots"><i></i><i></i><i></i></div>
            <span class="mock-url">${p.url}</span>
          </div>
          <div class="mock-content">
            <div class="mock-lines"><span></span><span></span><span></span></div>
            <div class="mock-box">${p.emoji}</div>
          </div>
        </div>
      </div>
      <div class="port-body">
        <div>
          <span class="port-tag">${p.tag}</span>
          <h4>${p.title}</h4>
          <p>${p.desc}</p>
        </div>
        <div class="port-footer">
          <span class="port-result">★ ${p.result}</span>
          <div class="port-actions">
            <button type="button" class="media-btn main" data-type="demo" data-idx="${idx}">دموی زنده</button>
            <button type="button" class="media-btn" data-type="video" data-idx="${idx}">ویدیو</button>
            <button type="button" class="port-btn" data-idx="${idx}">جزئیات پروژه</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  /* Filters */
  const cats = ["همه", "فروشگاهی", "وبلاگ", "بازارگاه"];
  const filtersEl = document.getElementById('filters');
  filtersEl.innerHTML = cats.map((c, i) => `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filtersEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.port-card').forEach(card => {
      card.classList.toggle('hide', cat !== "همه" && card.dataset.cat !== cat);
    });
  });

  /* Project Modal */
  const projectModal = document.getElementById('projectModal');
  portGrid.addEventListener('click', e => {
    const btn = e.target.closest('.port-btn');
    if (!btn) return;
    const p = projects[Number(btn.dataset.idx)];
    document.getElementById('mTag').textContent = p.tag;
    document.getElementById('mTitle').textContent = p.title;
    document.getElementById('mDesc').textContent = p.desc;
    document.getElementById('mFeatures').innerHTML = p.features.map(f => `<span>${f}</span>`).join('');
    document.getElementById('mOrderBtn').onclick = () => {
      projectModal.classList.remove('open');
      document.getElementById('fmsg').value = `سلام، علاقه‌مند به سفارش پروژه‌ای مشابه «${p.title}» هستم.`;
    };
    projectModal.classList.add('open');
  });
  ['closeProjectModal', 'mCloseBtn'].forEach(id => {
    document.getElementById(id).addEventListener('click', () => projectModal.classList.remove('open'));
  });
  projectModal.addEventListener('click', e => {
    if (e.target === projectModal) projectModal.classList.remove('open');
  });

  /* ---------- Demo / Video Window ---------- */
  /* فایل‌ها را کنار همین صفحه بگذارید:
     demos/neveshtar/neveshtar.html , demos/persiankala/persiankala.html , demos/khanehara/khanehara.html
     videos/neveshtar.mp4 , videos/persiankala.mp4 , videos/khanehara.mp4 */
  const mediaModal = document.getElementById('mediaModal');
  const mediaStage = document.getElementById('mediaStage');
  const mediaViews = document.getElementById('mediaViews');
  let mediaView = 'desktop', mediaRequest = 0;

  function fitDemo() {
    const frame = mediaStage.querySelector('iframe');
    if (!frame) return;
    const w = mediaStage.clientWidth, h = mediaStage.clientHeight;
    const base = mediaView === 'desktop' ? 1280 : Math.min(390, w);
    const scale = Math.min(1, w / base);
    frame.style.width = base + 'px';
    frame.style.height = (h / scale) + 'px';
    frame.style.left = ((w - base * scale) / 2) + 'px';
    frame.style.transform = `scale(${scale})`;
  }
  function setView(view) {
    mediaView = view;
    mediaViews.querySelectorAll('button').forEach(b => b.classList.toggle('main', b.dataset.view === view));
    fitDemo();
  }
  function mediaMessage(text) {
    mediaStage.innerHTML = `<p class="media-msg">${text}</p>`;
  }
  async function openMedia(type, p) {
    const request = ++mediaRequest;
    const slug = p.url.split('.')[0];
    const isDemo = type === 'demo';
    const src = isDemo
    ? `${STATIC_URL}demos/${slug}/${slug}.html`
    : `${STATIC_URL}videos/${slug}.mp4`;
    const soon = isDemo ? 'دموی این پروژه به‌زودی اضافه می‌شود.' : 'ویدیوی این پروژه به‌زودی اضافه می‌شود.';
    document.getElementById('mediaTitle').textContent = p.title.split('|')[0].trim() + (isDemo ? ' · نسخه نمایشی' : ' · ویدیو');
    mediaViews.hidden = !isDemo;
    mediaMessage('در حال بارگذاری…');
    mediaModal.classList.add('open');
    if (location.protocol.startsWith('http')) {
      const ok = await fetch(src, { method: 'HEAD' }).then(r => r.ok).catch(() => false);
      if (request !== mediaRequest) return;
      if (!ok) return mediaMessage(soon);
    }
    const el = document.createElement(isDemo ? 'iframe' : 'video');
    if (isDemo) {
      el.title = p.title;
      el.setAttribute('sandbox', 'allow-scripts allow-forms allow-same-origin');
    } else {
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.onerror = () => mediaMessage(soon);
    }
    el.src = src;
    mediaStage.replaceChildren(el);
    if (isDemo) setView(window.innerWidth < 700 ? 'mobile' : 'desktop');
  }
  function closeMedia() {
    mediaRequest++;
    mediaModal.classList.remove('open');
    mediaStage.replaceChildren();
  }
  portGrid.addEventListener('click', e => {
    const btn = e.target.closest('.media-btn');
    if (btn) openMedia(btn.dataset.type, projects[Number(btn.dataset.idx)]);
  });
  mediaViews.addEventListener('click', e => {
    const btn = e.target.closest('[data-view]');
    if (btn) setView(btn.dataset.view);
  });
  document.getElementById('mediaClose').addEventListener('click', closeMedia);
  mediaModal.addEventListener('click', e => { if (e.target === mediaModal) closeMedia(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMedia(); });
  window.addEventListener('resize', fitDemo);

  /* ---------- Bento Stack ---------- */
const bento = [
    { cls: "b1", big: true, icon: "🐍", title: "Python & Django", desc: "هسته اصلی توسعه پروژه‌ها؛ کدنویسی ساختارمند با بهره‌گیری از ابزارهای امنیتی داخلی Django در برابر آسیب‌پذیری‌های رایج وب و سرعت بالای توسعه." },
    { cls: "b2", icon: "🎨", title: "طراحی UI/UX مدرن و واکنش‌گرا", desc: "تجربه کاربری روان در موبایل، تبلت و دسکتاپ با تایپوگرافی استاندارد فارسی." },
    { cls: "b3", icon: "🗃️", title: "پایگاه داده و مدل‌سازی داده", desc: "مدل‌سازی دقیق داده‌ها برای سرعت بالای جست‌وجو و گزارش‌گیری." },
    { cls: "b4", icon: "⚡", title: "HTML5 / CSS3 / JS", desc: "تعاملات نرم، انیمیشن‌های سبک و رابط کاربری بدون افت سرعت." },
    { cls: "b5", icon: "🔍", title: "سئو فنی و بهینه‌سازی سرعت", desc: "ساختار استاندارد تگ‌ها، متادیتا و بهینه‌سازی منابع برای دیده‌شدن بهتر در گوگل." }
  ];
  document.getElementById('bentoGrid').innerHTML = bento.map(b => `
    <div class="bento-card ${b.cls}">
      <div style="font-size:26px;">${b.icon}</div>
      <div>
        ${b.big ? '<div class="big-num grad-text">DJANGO</div>' : ''}
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
      </div>
    </div>
  `).join('');

  /* ---------- FAQ ---------- */
  const faqs = [
    { q: "تفاوت سایت اختصاصی Django با سایت‌های آماده وردپرسی چیست؟", a: "قالب‌ها و افزونه‌های آماده امکانات زیادی دارند که شاید هرگز از آن‌ها استفاده نکنید و می‌توانند روی سرعت و امنیت اثر بگذارند. در توسعه اختصاصی با Django فقط همان چیزی ساخته می‌شود که کسب‌وکار شما نیاز دارد و هر امکان جدیدی در آینده بدون محدودیت قالب اضافه می‌شود." },
    { q: "زمان تحویل یک وب‌سایت چقدر است؟", a: "بسته به پکیج: لندینگ‌پیج ۷ تا ۱۰ روز، سایت شرکتی ۲ تا ۴ هفته و فروشگاه اینترنتی ۴ تا ۸ هفته. زمان دقیق پس از جلسه نیازسنجی و بر اساس امکانات مورد نظر شما اعلام می‌شود." },
    { q: "آیا بعد از تحویل سایت، خودم می‌توانم محتوا و محصولات را تغییر دهم؟", a: "بله، حتماً. یک پنل مدیریت فارسی و ساده در اختیار شما قرار می‌گیرد و نحوه افزودن مقاله، محصول یا تغییر تصاویر به‌طور کامل آموزش داده می‌شود." },
    { q: "هزینه طراحی سایت چطور محاسبه می‌شود؟", a: "قیمت شروع هر پکیج در بخش «پکیج‌ها و تعرفه» آمده است. هزینه نهایی بر اساس تعداد صفحات، امکانات اختصاصی (مثل درگاه پرداخت، پنل کاربری یا فرم‌های پیشرفته) و سطح طراحی محاسبه می‌شود و پس از ارسال فرم مشاوره، پیش‌فاکتور شفاف دریافت خواهید کرد." },
    { q: "آیا پس از تحویل سایت پشتیبانی هم دارید؟", a: "بله. پشتیبانی رایگان پس از تحویل ۲ هفته برای لندینگ‌پیج، ۱ ماه برای سایت شرکتی و ۲ ماه برای فروشگاه اینترنتی است. پس از آن، رفع مشکل یا افزودن بخش‌های جدید با توافق جداگانه انجام می‌شود." },
    { q: "برای شروع همکاری چه چیزی باید آماده کنم؟", a: "فقط یک توضیح کوتاه درباره کسب‌وکار و هدف سایت (در فرم مشاوره). اگر لوگو، متن یا تصاویر دارید آماده داشته باشید؛ مسیر تهیه بقیه موارد در جلسه نیازسنجی مشخص می‌شود." }
  ];
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = faqs.map(f => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false">
        <h4>${f.q}</h4>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');
  faqList.addEventListener('click', e => {
    const q = e.target.closest('.faq-q');
    if (!q) return;
    const item = q.parentElement, a = item.querySelector('.faq-a');
    const open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', open);
    a.style.maxHeight = open ? a.scrollHeight + 'px' : 0;
  });

  /* ---------- Marquee ---------- */
  const marqueeItems = ["Python", "Django", "UI/UX Design", "Responsive RTL", "E-Commerce", "SEO Ready", "PostgreSQL", "Clean Architecture"];
  document.getElementById('marquee').innerHTML = [0, 1, 2].map(() => marqueeItems.map(m => `<span><b>✦</b> ${m}</span>`).join('')).join('');

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    themeIcon.textContent = t === 'dark' ? '☀' : '☾';
    if (themeMeta) themeMeta.setAttribute('content', t === 'dark' ? '#070B14' : '#F5F8FE');
  }
  applyTheme('dark');
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  /* ---------- Scroll Spy & Progress ---------- */
  const header = document.getElementById('header');
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('toTop');
  const bottomLinks = document.querySelectorAll('#bottomNav a');
  const spyIds = ['top', 'services', 'portfolio', 'packages', 'process', 'faq', 'contact'];

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    toTop.classList.toggle('show', y > 450);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';

    let current = 'top';
    spyIds.forEach(id => {
      const el = document.getElementById(id);
      if (el && y >= el.offsetTop - 190) current = id;
    });
    document.querySelectorAll('.navlink').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    const map = { top: 'top', services: 'services', portfolio: 'portfolio', packages: 'packages', process: 'packages', faq: 'packages', contact: 'contact' };
    bottomLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === map[current]));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile Menu & Profile Card ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open) {
    burger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  const profileOverlay = document.getElementById('profileOverlay');
  document.getElementById('profileBtn').addEventListener('click', () => profileOverlay.classList.add('active'));
  document.getElementById('closeOverlay').addEventListener('click', () => profileOverlay.classList.remove('active'));
  document.getElementById('overlayCta').addEventListener('click', () => profileOverlay.classList.remove('active'));
  profileOverlay.addEventListener('click', e => { if (e.target === profileOverlay) profileOverlay.classList.remove('active'); });

  /* ---------- Reveal & Spotlight ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  revealEls.forEach(el => io.observe(el));

  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card, .bento-card, .price-card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---------- Interactive Code Typing ---------- */
  const codeLines = [
    `<span class="kw">from</span> django.shortcuts <span class="kw">import</span> render`,
    ``,
    `<span class="kw">def</span> <span class="fn">launch_business_site</span>(request):`,
    `    features = [<span class="str">"Fast UX"</span>, <span class="str">"SEO"</span>, <span class="str">"Admin Panel"</span>]`,
    `    <span class="kw">return</span> render(request, <span class="str">"modern_site.html"</span>, {`,
    `        <span class="str">"conversion_ready"</span>: <span class="kw">True</span>,`,
    `        <span class="str">"features"</span>: features`,
    `    })`
  ];
  const codeArea = document.getElementById('codeArea');
  const linesEl = document.getElementById('lines');
  const previewEl = document.getElementById('preview');
  let lineIdx = 0;
  function typeNextLine() {
    if (lineIdx >= codeLines.length) {
      setTimeout(() => previewEl.classList.add('show'), 250);
      return;
    }
    linesEl.innerHTML += (lineIdx > 0 ? '<br>' : '') + (lineIdx + 1);
    codeArea.innerHTML += (lineIdx > 0 ? '<br>' : '') + codeLines[lineIdx];
    lineIdx++;
    setTimeout(typeNextLine, 210);
  }
  typeNextLine();

  const tabCode = document.getElementById('tabCode'), tabPreview = document.getElementById('tabPreview');
  tabPreview.addEventListener('click', () => { tabPreview.classList.add('active'); tabCode.classList.remove('active'); previewEl.classList.add('show'); });
  tabCode.addEventListener('click', () => { tabCode.classList.add('active'); tabPreview.classList.remove('active'); });

  /* ---------- Plan Selection & Form Submission ---------- */
  document.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan;
      const select = document.getElementById('ftype');
      for (const opt of select.options) {
        if (opt.value.includes(plan) || opt.text.includes(plan)) {
          select.value = opt.value;
          break;
        }
      }
    });
  });

  document.getElementById('focusPhone').addEventListener('click', () => {
    setTimeout(() => document.getElementById('fphone').focus(), 400);
  });

  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const submitBtn = form.querySelector('button[type="submit"]');
  function showMsg(text, ok) {
    formMsg.textContent = text;
    formMsg.style.color = ok ? '' : '#ff6b6b';
    formMsg.classList.add('show');
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById('fname').value.trim();
    const type = document.getElementById('ftype').value;
    const btnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'در حال ارسال...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        credentials: 'same-origin'
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        showMsg(`سپاس ${name} عزیز! درخواست شما برای «${type}» ثبت شد. حداکثر ظرف ۲۴ ساعت از طریق شماره/پیام‌رسان با شما تماس می‌گیرم.`, true);
        form.reset();
      } else {
        showMsg(data.error || 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.', false);
      }
    } catch (err) {
      showMsg('ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.', false);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = btnText;
    }
  });

  /* ---------- Cursor Glow ---------- */
  const glow = document.getElementById('glow');
  if (window.matchMedia('(hover:hover)').matches) {
    let gx = 0, gy = 0, queued = false;
    window.addEventListener('mousemove', e => {
      gx = e.clientX; gy = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { glow.style.translate = `${gx}px ${gy}px`; queued = false; });
    }, { passive: true });
  }