/* ============================================================
   vivid — site script
   Plain JavaScript. No build step, no dependencies.
   ============================================================ */

/* ------------------------------------------------------------
   CONFIG — the one place to edit before launch
   ------------------------------------------------------------
   WHATSAPP_NUMBER: the shop's WhatsApp number in full
   international format, digits only, no "+", no spaces.
   Example: "201012345678"  (country code 20 for Egypt).

   Left empty on purpose for now: the owner will add his own
   number later. While it is empty, every order button still
   renders normally but takes the visitor to the Contact page
   instead of opening a broken wa.me link.
   ------------------------------------------------------------ */
const WHATSAPP_NUMBER = "";

const CONTACT_FALLBACK = "contact.html#whatsapp";
const LANG_KEY = "vivid-lang";

/* ---------- language ---------- */
function currentLang() {
  var q = null;
  try { q = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
  if (q === "ar" || q === "en") return q;
  var l = document.documentElement.lang;
  return l === "en" ? "en" : "ar";
}

function refreshCount() {
  var count = document.querySelector("[data-count]");
  if (!count) return;
  var shown = document.querySelectorAll("[data-category]:not(.hide)").length;
  var lang = currentLang();
  count.textContent = lang === "ar" ? shown + " تصميم" : shown + (shown === 1 ? " design" : " designs");
}

function applyLang(lang) {
  var root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

  document.querySelectorAll("[data-ar][data-en]").forEach(function (el) {
    var val = el.getAttribute("data-" + lang);
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll("[data-ar-alt][data-en-alt]").forEach(function (el) {
    el.setAttribute("alt", el.getAttribute("data-" + lang + "-alt"));
  });
  document.querySelectorAll("[data-ar-aria][data-en-aria]").forEach(function (el) {
    el.setAttribute("aria-label", el.getAttribute("data-" + lang + "-aria"));
  });

  var titleEl = document.querySelector("title");
  if (titleEl && titleEl.getAttribute("data-" + lang)) {
    document.title = titleEl.getAttribute("data-" + lang);
  }
  var descEl = document.querySelector('meta[name="description"]');
  if (descEl && descEl.getAttribute("data-" + lang)) {
    descEl.setAttribute("content", descEl.getAttribute("data-" + lang));
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
  });

  document.querySelectorAll("[data-order]").forEach(function (btn) {
    btn.setAttribute("href", orderHref(btn, lang));
  });
  document.querySelectorAll("[data-wa-generic]").forEach(function (el) {
    el.setAttribute("href", genericHref(lang));
  });

  refreshCount();
}

/* ---------- whatsapp links ---------- */
function productUrl(btn) {
  var rel = btn.getAttribute("data-url") || "shop.html";
  try { return new URL(rel, window.location.href).href; } catch (e) { return rel; }
}

function orderMessage(btn, lang) {
  var name = btn.getAttribute("data-name-" + lang) || "";
  var price = btn.getAttribute("data-price-" + lang) || "";
  var url = productUrl(btn);
  if (lang === "ar") {
    return "مرحبًا vivid،\nأريد طلب: " + name + "\nالسعر: " + price + "\n" + url;
  }
  return "Hello vivid,\nI'd like to order: " + name + "\nPrice: " + price + "\n" + url;
}

function orderHref(btn, lang) {
  if (!WHATSAPP_NUMBER) return CONTACT_FALLBACK;
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(orderMessage(btn, lang));
}

function genericMessage(lang) {
  if (lang === "ar") return "مرحبًا vivid، أريد الاستفسار عن الإضاءة المطبوعة.";
  return "Hello vivid, I'd like to ask about the printed lighting.";
}

function genericHref(lang) {
  if (!WHATSAPP_NUMBER) return CONTACT_FALLBACK;
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(genericMessage(lang));
}

/* ---------- header ---------- */
function initHeader() {
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.querySelector(".drawer");
  var close = document.querySelector(".drawer-close");
  if (toggle && drawer) {
    var open = function () {
      drawer.setAttribute("data-open", "true");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    var shut = function () {
      drawer.setAttribute("data-open", "false");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    toggle.addEventListener("click", open);
    if (close) close.addEventListener("click", shut);
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) shut();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") shut();
    });
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-lang"));
    });
  });
}

/* ---------- reveal on scroll ---------- */
function initReveal() {
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  items.forEach(function (el) { io.observe(el); });
}

/* ---------- shop filters ---------- */
function initFilters() {
  var chips = document.querySelectorAll(".chip[data-filter]");
  var cards = document.querySelectorAll("[data-category]");
  var count = document.querySelector("[data-count]");
  if (!chips.length || !cards.length) return;

  var show = function (filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-category") === filter;
      card.classList.toggle("hide", !match);
      if (match) shown++;
    });
    refreshCount();
  };

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      show(chip.getAttribute("data-filter"));
    });
  });
  show("all");
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  applyLang(currentLang());
  initHeader();
  initReveal();
  initFilters();
});
