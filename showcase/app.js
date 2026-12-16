(function () {
  "use strict";

  /* ---------- data ---------- */
  var WORKS = [
    { t: "خلّي بالك من الوقت", k: "بوست", w: 880, h: 1100 },
    { t: "قيّم الأسبوع", k: "بوست", w: 880, h: 1100 },
    { t: "الساعة رجعت", k: "غلاف", w: 1100, h: 609 },
    { t: "جاهز لمراجعة الإنجليزي؟", k: "بوست", w: 880, h: 1100 },
    { t: "تحدي الناجح", k: "بوست", w: 880, h: 1100 },
    { t: "حجز الكيمياء", k: "بوست", w: 880, h: 1100 },
    { t: "المراجعة النهائية", k: "بوست", w: 880, h: 1100 },
    { t: "حجز الفيزياء", k: "بوست", w: 880, h: 1100 },
    { t: "لوحة الطالب المتفوق", k: "بوست", w: 880, h: 1100 },
    { t: "تكريم الأوائل", k: "بوست", w: 880, h: 1100 },
    { t: "حجز الكيمياء، نسخة تانية", k: "بوست", w: 880, h: 1100 },
    { t: "بورتريه مع أينشتاين", k: "مربع", w: 880, h: 1100 },
    { t: "مستر محمود الخواجة", k: "مربع", w: 880, h: 1100 },
    { t: "المراجعة النهائية، غلاف عريض", k: "غلاف", w: 1100, h: 609 },
    { t: "بورتريه، خلفية منقوشة", k: "غلاف", w: 1100, h: 609 },
    { t: "عملتو إيه", k: "بوست", w: 880, h: 1100 },
    { t: "بداية فصل التكاثر", k: "بوست", w: 880, h: 1100 },
    { t: "معسكر الدعامة والحركة", k: "مربع", w: 1100, h: 1100 },
    { t: "التكاثر في النباتات الزهرية", k: "بوست", w: 880, h: 1100 },
    { t: "ركز على نفسك", k: "مربع", w: 1080, h: 1080 },
    { t: "كفاية سكرول", k: "بوست", w: 880, h: 1100 },
    { t: "هندسة — ٣ ثانوي", k: "بوست", w: 880, h: 1100 },
    { t: "اللغة العربية — كتب التراث", k: "بوست", w: 880, h: 1100 },
    { t: "المراجعة النهائية — ٣ إعدادي", k: "بوست", w: 880, h: 1100 },
    { t: "المراجعة النهائية — الملف الثالث", k: "غلاف", w: 1100, h: 609 },
    { t: "المراجعة النهائية — العناصر الانتقالية", k: "غلاف عريض", f: "works/p26.webp", w: 1950, h: 1080 },
    { t: "ليه الوضع يخرج عن السيطرة", k: "بوستر", f: "works/p27.jpg", w: 1080, h: 1350 },
    { t: "بالفخر، دفعة 2027", k: "بوستر", w: 880, h: 1100 },
    { t: "بداية الترم التالت", k: "بوستر", w: 880, h: 1100 }
  ];

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var srcOf = function (w, i) { return w.f || ("works/p" + pad(i + 1) + ".webp"); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var GROUPS = [
    { id: "all", label: "الكل", match: function () { return true; } },
    { id: "posts", label: "بوستات", match: function (w) { return w.k === "بوست"; } },
    { id: "covers", label: "أغلفة", match: function (w) { return w.k === "غلاف" || w.k === "غلاف عريض"; } },
    { id: "squares", label: "مربعات", match: function (w) { return w.k === "مربع"; } },
    { id: "posters", label: "بوسترات", match: function (w) { return w.k === "بوستر"; } }
  ];

  /* ---------- build grid ---------- */
  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
  var cards = [];

  WORKS.forEach(function (w, i) {
    var fig = document.createElement("article");
    fig.className = "card";
    fig.setAttribute("data-group", GROUPS.filter(function (g) { return g.id !== "all" && g.match(w); }).map(function (g) { return g.id; }).join(" "));

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card__btn";
    btn.setAttribute("aria-label", "افتح التصميم: " + w.t);
    btn.innerHTML =
      '<span class="card__media" style="aspect-ratio:' + w.w + '/' + w.h + '">' +
        '<img src="' + srcOf(w, i) + '" alt="' + w.t + '" width="' + w.w + '" height="' + w.h + '" loading="' + (i < 6 ? "eager" : "lazy") + '" decoding="async">' +
        '<span class="card__veil"><span class="card__open">افتح التصميم</span></span>' +
      '</span>' +
      '<span class="card__meta">' +
        '<span class="card__title">' + w.t + '</span>' +
        '<span class="card__kind">' + w.k + '</span>' +
        '<span class="card__num">' + pad(i + 1) + '</span>' +
      '</span>';
    btn.addEventListener("click", function () { openLb(i); });
    fig.appendChild(btn);
    grid.appendChild(fig);
    cards.push(fig);
  });

  GROUPS.forEach(function (g) {
    var n = WORKS.filter(g.match).length;
    if (!n) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", g.id === "all" ? "true" : "false");
    b.setAttribute("data-group", g.id);
    b.innerHTML = "<span>" + g.label + "</span><b>" + pad(n) + "</b>";
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(filters.children, function (el) { el.setAttribute("aria-selected", el === b ? "true" : "false"); });
      cards.forEach(function (c) {
        var on = g.id === "all" || (" " + c.getAttribute("data-group") + " ").indexOf(" " + g.id + " ") > -1;
        c.classList.toggle("is-hidden", !on);
      });
    });
    filters.appendChild(b);
  });

  /* ---------- loader ---------- */
  var loader = document.getElementById("loader");
  function hideLoader() {
    loader.classList.add("done");
    setTimeout(function () { if (loader.parentNode) loader.remove(); }, 700);
  }
  if (document.readyState === "complete") setTimeout(hideLoader, reduce ? 0 : 350);
  else window.addEventListener("load", function () { setTimeout(hideLoader, reduce ? 0 : 400); });
  setTimeout(hideLoader, 3200);

  /* ---------- nav, progress ---------- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("progressBar");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("is-stuck", y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(1, y / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("#mnav a"), function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- cursor ---------- */
  var cursor = document.getElementById("cursor");
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY; cursor.classList.add("is-on");
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", function (e) {
      cursor.classList.toggle("is-big", !!e.target.closest("[data-cursor='big'], .card__btn, .filter, .nav__cta"));
    });
  }

  /* ---------- reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = Array.prototype.slice.call(el.parentNode.children).indexOf(el);
        setTimeout(function () { el.classList.add("in"); }, Math.min(sibs, 4) * 70);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
  /* أمان: أي عنصر ظاهر في الشاشة يظهر حتى لو الأنيميشن ما اشتغلش */
  window.addEventListener("load", function () {
    setTimeout(function () {
      reveals.forEach(function (el) {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("in");
      });
    }, 500);
  });

  /* ---------- count up ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function runCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (el.getAttribute("data-plain")) { el.textContent = String(target); return; }
    var start = performance.now(), dur = 1300;
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); io2.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io2.observe(el); });
  } else {
    counters.forEach(runCount);
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbKind = document.getElementById("lbKind");
  var lbNum = document.getElementById("lbNum");
  var lbAll = document.getElementById("lbAll");
  var current = 0;
  lbAll.textContent = String(WORKS.length);

  function paint(i) {
    current = (i + WORKS.length) % WORKS.length;
    lbImg.src = srcOf(WORKS[current], current);
    lbImg.alt = WORKS[current].t;
    lbTitle.textContent = WORKS[current].t;
    lbKind.textContent = WORKS[current].k;
    lbNum.textContent = pad(current + 1);
  }
  function openLb(i) {
    paint(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (cards[current]) cards[current].querySelector(".card__btn").focus();
  }
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { paint(current + 1); });
  document.getElementById("lbNext").addEventListener("click", function () { paint(current - 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__fig")) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") paint(current + 1);
    if (e.key === "ArrowRight") paint(current - 1);
  });
  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 46) paint(dx > 0 ? current + 1 : current - 1);
    touchX = null;
  }, { passive: true });

  /* ---------- hero parallax ---------- */
  var heroCards = Array.prototype.slice.call(document.querySelectorAll(".hero__card"));
  var hero = document.querySelector(".hero");
  if (heroCards.length && !reduce && window.matchMedia("(hover:hover)").matches) {
    var hx = 0, hy = 0, px = 0, py = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      hx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      hy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    (function par() {
      px += (hx - px) * 0.06; py += (hy - py) * 0.06;
      heroCards.forEach(function (c) {
        var d = parseFloat(c.getAttribute("data-depth")) || 18;
        c.style.setProperty("--tx", (px * d) + "px");
        c.style.setProperty("--ty", (py * d) + "px");
      });
      requestAnimationFrame(par);
    })();
  }
})();
