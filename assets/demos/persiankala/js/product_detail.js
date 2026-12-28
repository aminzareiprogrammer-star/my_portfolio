document.addEventListener("DOMContentLoaded", () => {
  // Product information tabs
  const tabButtons = [...document.querySelectorAll(".tab-btn")];
  const tabPanels = [...document.querySelectorAll(".tab-panel")];

  function activateTab(index) {
    tabButtons.forEach((button, i) => {
      button.classList.toggle("active", i === index);
      button.setAttribute("aria-selected", String(i === index));
    });
    tabPanels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => activateTab(index));
  });
  if (tabButtons.length) activateTab(0);

  // Thumbnail gallery
  const mainImage = document.querySelector("#mainProductImage");
  const thumbnails = document.querySelectorAll("[data-image-url]");
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      if (!mainImage) return;
      const url = thumbnail.dataset.imageUrl;
      if (url) mainImage.src = url;
      thumbnails.forEach((item) => item.classList.toggle("active", item === thumbnail));
    });
  });

  // Quantity selector
  const quantityInput = document.querySelector("[data-product-quantity]");
  document.querySelectorAll("[data-quantity-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!quantityInput) return;
      const min = Number(quantityInput.min || 1);
      const max = Number(quantityInput.max || 9999);
      const current = Number(quantityInput.value || min);
      quantityInput.value = String(
        button.dataset.quantityAction === "increase"
          ? Math.min(current + 1, max)
          : Math.max(current - 1, min)
      );
      quantityInput.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  if (quantityInput) {
    quantityInput.addEventListener("change", () => {
      const min = Number(quantityInput.min || 1);
      const max = Number(quantityInput.max || 9999);
      let value = Number.parseInt(quantityInput.value, 10);
      if (!Number.isFinite(value)) value = min;
      quantityInput.value = String(Math.min(Math.max(value, min), max));
    });
  }

  // AJAX wishlist; if the server doesn't return JSON, normal Django response remains usable.
  const wishlistForm = document.querySelector("#wishlistForm");
  const wishlistButton = document.querySelector("#wishlistButton");
  const toast = document.querySelector("#productToast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  if (wishlistForm) {
    wishlistForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (wishlistButton) wishlistButton.disabled = true;

      try {
        const response = await fetch(wishlistForm.action, {
          method: "POST",
          body: new FormData(wishlistForm),
          credentials: "same-origin",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            "Accept": "application/json"
          }
        });

        if (response.redirected) {
          window.location.assign(response.url);
          return;
        }

        const data = await response.json();
        if (!response.ok || data.success === false) {
          throw new Error(data.message || "عملیات انجام نشد.");
        }

        const added = Boolean(data.added);
        if (wishlistButton) {
          wishlistButton.textContent = added ? "♥ حذف از علاقه‌مندی‌ها" : "♡ افزودن به علاقه‌مندی‌ها";
          wishlistButton.setAttribute("aria-pressed", String(added));
        }
        showToast(data.message || (added ? "به علاقه‌مندی‌ها اضافه شد." : "از علاقه‌مندی‌ها حذف شد."));
      } catch (error) {
        showToast(error.message || "خطا در ارتباط با سرور.");
      } finally {
        if (wishlistButton) wishlistButton.disabled = false;
      }
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addToCartForm');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const quantityInput = form.querySelector('[name="quantity"]');
    const csrfInput = form.querySelector('[name="csrfmiddlewaretoken"]');

    const productId = Number(form.dataset.productId);
    const quantity = Number(quantityInput?.value || 1);
    const csrfToken = csrfInput?.value;

    if (!productId || !Number.isInteger(quantity) || quantity < 1) {
      alert('لطفاً تعداد محصول را درست وارد کنید.');
      return;
    }

    if (!window.CART_URLS?.add) {
      alert('آدرس سبد خرید تنظیم نشده است.');
      return;
    }

    if (button) {
      button.disabled = true;
      button.textContent = 'در حال افزودن...';
    }

    try {
      const response = await fetch(window.CART_URLS.add, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          product_id: productId,
          quantity: quantity
        })
      });

      const contentType = response.headers.get('content-type') || '';
      let data;
      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const raw = await response.text();
        console.error('پاسخ غیر JSON از سرور:', raw.slice(0, 300));
        data = { success: false, message: response.status === 403
          ? 'درخواست توسط CSRF مسدود شد؛ صفحه را تازه‌سازی کنید.'
          : `سرور پاسخ غیرمنتظره داد (HTTP ${response.status}).` };
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'افزودن محصول ناموفق بود.');
      }

      // همگام‌سازی کشوی سبد خرید با پاسخ جنگو
      if (typeof window.syncCart === 'function') {
        window.syncCart(data);
      }

      const toast = document.getElementById('productToast');

      if (toast) {
        toast.textContent = 'محصول با موفقیت به سبد خرید اضافه شد.';
        toast.classList.add('show');

        setTimeout(() => toast.classList.remove('show'), 3000);
      } else {
        alert('محصول به سبد خرید اضافه شد.');
      }

    } catch (error) {
      console.error('خطای افزودن به سبد خرید:', error);
      alert(error.message || 'ارتباط با سرور برقرار نشد.');
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = 'افزودن به سبد خرید';
      }
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("reviewModal");
  const open = document.getElementById("openReviewModal");
  const close = document.getElementById("closeReviewModal");
  const hide = () => { if (modal) { modal.style.display = "none"; modal.hidden = true; document.body.style.overflow = ""; } };
  open?.addEventListener("click", () => { if (modal) { modal.hidden = false; modal.style.display = "flex"; document.body.style.overflow = "hidden"; } });
  close?.addEventListener("click", hide);
  modal?.addEventListener("click", event => { if (event.target === modal) hide(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); });
});
