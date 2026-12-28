/* صفحه اصلی: فقط کنترل دکمه‌های پیمایش ریل‌ها؛ نمایش داده‌ها با قالب Django انجام می‌شود. */
"use strict";
document.addEventListener("click", event => {
  const button = event.target.closest(".arrows button");
  if (!button) return;
  const rail = document.getElementById(button.parentElement.dataset.rail);
  if (!rail) return;
  const direction = button === button.parentElement.firstElementChild ? 1 : -1;
  rail.scrollBy({left: direction * 300, behavior: "smooth"});
});


// نمایش زنده مبلغ بودجه هنگام حرکت دادن اسلایدر
const budgetRange = document.querySelector('input[name="budget"]');
const budgetValue = document.getElementById("budgetValue");
if (budgetRange && budgetValue) {
  const formatBudget = value => `${new Intl.NumberFormat("fa-IR").format(Number(value))} تومان`;
  budgetRange.addEventListener("input", () => {
    budgetValue.textContent = formatBudget(budgetRange.value);
  });
}


// انتخاب سبک، فضا و رنگ به‌صورت محلی؛ دمو برای کارکردن به پاسخ JSON از سرور نیاز ندارد.
const planner = document.getElementById("planner");
if (planner) {
  const selected = {style: "", room: "", color: ""};

  function updatePlannerChoices() {
    planner.querySelectorAll("[data-planner-link]").forEach(link => {
      const key = link.dataset.plannerKey;
      const isSelected = selected[key] === (link.dataset.plannerValue || "");
      link.setAttribute("aria-pressed", isSelected ? "true" : "false");
      link.classList.toggle("active", isSelected);
    });
  }

  function renderPlannerResult() {
    const results = document.getElementById("plannerResults");
    if (!results) return;
    const labels = {
      style: {modern: "مدرن", classic: "کلاسیک", minimal: "مینیمال"},
      room: {living: "پذیرایی", bedroom: "اتاق خواب", kitchen: "آشپزخانه"},
      color: {cream: "کرم", green: "سبز", gray: "طوسی"}
    };
    const chosen = Object.entries(selected)
      .filter(([, value]) => value)
      .map(([key, value]) => labels[key][value]);
    const budget = planner.querySelector('input[name="budget"]');
    const budgetText = budget && budget.value
      ? `بودجه انتخابی: ${new Intl.NumberFormat("fa-IR").format(Number(budget.value))} تومان`
      : "";
    if (!chosen.length && !budgetText) {
      results.innerHTML = '<p class="note">برای دریافت پیشنهاد، سبک، فضا یا رنگ دلخواهتان را انتخاب کنید.</p>';
      return;
    }
    results.innerHTML = `<div class="note"><strong>انتخاب‌های شما:</strong> ${chosen.join("، ") || "بدون فیلتر"}${budgetText ? `<br>${budgetText}` : ""}<br>پیشنهادها بر اساس انتخاب‌های شما در این نسخه نمایشی قابل بررسی هستند.</div>`;
  }

  planner.addEventListener("click", event => {
    const link = event.target.closest("a[data-planner-link]");
    if (!link) return;
    event.preventDefault();
    const key = link.dataset.plannerKey;
    const value = link.dataset.plannerValue || "";
    selected[key] = selected[key] === value ? "" : value;
    updatePlannerChoices();
    renderPlannerResult();
  });

  planner.addEventListener("input", event => {
    if (event.target.matches('input[name="budget"]')) {
      const output = document.getElementById("budgetValue");
      if (output) output.textContent = `${new Intl.NumberFormat("fa-IR").format(Number(event.target.value))} تومان`;
      renderPlannerResult();
    }
  });

  const budget = planner.querySelector('input[name="budget"]');
  const output = document.getElementById("budgetValue");
  if (budget && output) {
    output.textContent = `${new Intl.NumberFormat("fa-IR").format(Number(budget.value))} تومان`;
  }
  updatePlannerChoices();
}
