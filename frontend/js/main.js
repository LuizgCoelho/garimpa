/* ==========================================================================
   Garimpa — comportamento da landing (JS puro, sem dependências)
   1. Tema  2. Menu móvel  3. Revelar ao rolar  4. Contadores e gráfico
   5. Seletor de grupos  6. CTA fixo no celular
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Tema (sol/lua) ---------- */
  var themeBtn = document.getElementById("themeToggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem("garimpa-theme", theme); } catch (e) {}
    themeBtn.setAttribute("aria-label", theme === "dark" ? "Alternar para o tema claro" : "Alternar para o tema escuro");
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0b0f14" : "#e9e2d4");
  }
  applyTheme(root.dataset.theme === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", function () {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  /* ---------- 2. Menu móvel ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileNav.classList.toggle("is-open", open);
  }
  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  mobileNav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- 3. Revelar ao rolar ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  var hasGsap = !!(window.gsap && window.ScrollTrigger) && !reduceMotion;

  if (hasGsap) {
    // Com GSAP + ScrollTrigger: entrada escalonada e paralaxe leve no hero.
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add("gsap");
    revealEls.forEach(function (node) {
      var delay = (parseFloat(getComputedStyle(node).getPropertyValue("--i")) || 0) * 0.08;
      gsap.fromTo(node,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.8, delay: delay, ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 90%", once: true } });
    });
    if (window.matchMedia("(min-width: 1024px)").matches) {
      gsap.to(".stage", { yPercent: -7, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }
  } else if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 4. Contadores e gráfico do painel ---------- */
  var fmt = new Intl.NumberFormat("pt-BR");

  function runCounter(el) {
    var target = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.dec || "0", 10);
    var format = function (v) {
      return dec ? v.toFixed(dec).replace(".", ",") : fmt.format(Math.round(v));
    };
    if (reduceMotion) { el.textContent = format(target); return; }
    var dur = 1200, start = null;
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var dash = document.querySelector(".dash");
  var chart = document.getElementById("chart");
  if (dash && "IntersectionObserver" in window) {
    var dashIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        chart.classList.add("is-in");
        dash.querySelectorAll("[data-count]").forEach(runCounter);
        dashIo.disconnect();
      });
    }, { threshold: 0.35 });
    dashIo.observe(dash);
  } else if (dash) {
    chart.classList.add("is-in");
    dash.querySelectorAll("[data-count]").forEach(runCounter);
  }

  /* ---------- 5. Seletor de grupos (R$ 30 base + R$ 10 por grupo extra) ---------- */
  var BASE = 30, EXTRA = 10, MIN = 1, MAX = 20;
  var groups = 1;
  var el = {
    minus: document.getElementById("gMinus"),
    plus: document.getElementById("gPlus"),
    count: document.getElementById("gCount"),
    label: document.getElementById("gLabel"),
    extraLabel: document.getElementById("extraLabel"),
    extraVal: document.getElementById("extraVal"),
    calcTotal: document.getElementById("calcTotal"),
    priceTotal: document.getElementById("priceTotal")
  };

  function brl(n) { return "R$ " + fmt.format(n); }

  function renderPrice() {
    var extras = groups - 1;
    var total = BASE + extras * EXTRA;
    el.count.textContent = groups;
    el.label.textContent = groups + (groups === 1 ? " grupo" : " grupos");
    el.extraLabel.textContent = "Grupos extras (" + extras + " × R$ " + EXTRA + ")";
    el.extraVal.textContent = brl(extras * EXTRA);
    el.calcTotal.textContent = brl(total);
    el.priceTotal.textContent = fmt.format(total);
    el.minus.disabled = groups <= MIN;
    el.plus.disabled = groups >= MAX;
  }
  el.minus.addEventListener("click", function () { if (groups > MIN) { groups--; renderPrice(); } });
  el.plus.addEventListener("click", function () { if (groups < MAX) { groups++; renderPrice(); } });
  renderPrice();

  // Botão de compra: o pagamento ainda não existe (Fase 4 do checklist).
  document.getElementById("buyBtn").addEventListener("click", function (e) { e.preventDefault(); });

  /* ---------- 6. CTA fixo no celular (aparece depois do hero) ---------- */
  var sticky = document.getElementById("stickyCta");
  var hero = document.getElementById("topo");
  var pricing = document.getElementById("preco");
  if (sticky && "IntersectionObserver" in window) {
    var state = { hero: true, pricing: false };
    var update = function () { sticky.classList.toggle("is-show", !state.hero && !state.pricing); };
    new IntersectionObserver(function (en) { state.hero = en[0].isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(function (en) { state.pricing = en[0].isIntersecting; update(); }, { threshold: 0.2 }).observe(pricing);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
