(function () {
  "use strict";

  /* ---------- data ---------- */
  var WORKS = [
    { t: "خلّي بالك من الوقت", k: "بوست" },
    { t: "قيّم الأسبوع", k: "بوست" },
    { t: "الساعة رجعت", k: "غلاف" },
    { t: "جاهز لمراجعة الإنجليزي؟", k: "بوست" },
    { t: "تحدي الناجح", k: "بوست" },
    { t: "حجز الكيمياء", k: "بوست" },
    { t: "المراجعة النهائية", k: "بوست" },
    { t: "حجز الفيزياء", k: "بوست" },
    { t: "لوحة الطالب المتفوق", k: "بوست" },
    { t: "تكريم الأوائل", k: "بوست" },
    { t: "حجز الكيمياء، نسخة تانية", k: "بوست" },
    { t: "بورتريه مع أينشتاين", k: "مربع" },
    { t: "مستر محمود الخواجة", k: "مربع" },
    { t: "المراجعة النهائية، غلاف عريض", k: "غلاف" },
    { t: "بورتريه، خلفية منقوشة", k: "غلاف" },
    { t: "عملتو إيه", k: "بوست" },
    { t: "بداية فصل التكاثر", k: "بوست" },
    { t: "معسكر الدعامة والحركة", k: "مربع" },
    { t: "التكاثر في النباتات الزهرية", k: "بوست" },
    { t: "ركز على نفسك", k: "مربع" },
    { t: "كفاية سكرول", k: "بوست" },
    { t: "هندسة — ٣ ثانوي", k: "بوست" },
    { t: "اللغة العربية — كتب التراث", k: "بوست" },
    { t: "المراجعة النهائية — ٣ إعدادي", k: "بوست" },
    { t: "المراجعة النهائية — الملف الثالث", k: "غلاف" },
    { t: "المراجعة النهائية — العناصر الانتقالية", k: "غلاف عريض", f: "works/p26.webp", wide: true },
    { t: "ليه الوضع يخرج عن السيطرة", k: "بوستر", f: "works/p27.jpg" },
    { t: "بالفخر، دفعة 2027", k: "بوستر", f: "works/p28.webp" },
    { t: "بداية الترم التالت", k: "بوستر", f: "works/p29.webp" }
  ];

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  /* كل عمل له ملفه؛ الافتراضي pNN.webp زي الأول */
  var srcOf = function (w, i) { return w.f || ("works/p" + pad(i + 1) + ".webp"); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- build the gallery ---------- */
  var track = document.getElementById("track");
  var frag = document.createDocumentFragment();
  if (!track.children.length) WORKS.forEach(function (w, i) {
    var src = srcOf(w, i);
    var el = document.createElement("button");
    el.className = "card" + (w.wide ? " card--wide" : "");
    el.type = "button";
    el.setAttribute("role", "listitem");
    el.setAttribute("aria-label", "افتح تصميم: " + w.t);
    el.innerHTML =
      '<span class="card__img">' +
        '<img src="' + src + '" alt="' + w.t + '" width="880" height="1100" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async">' +
        '<span class="card__veil"><span>افتح التصميم</span></span>' +
      '</span>' +
      '<span class="card__meta">' +
        '<span class="card__title">' + w.t + '</span>' +
        '<span class="card__kind">' + w.k + '</span>' +
      '</span>';
    el.addEventListener("click", function () { openLb(i); });
    frag.appendChild(el);
  });
  track.appendChild(frag);
  /* الكروت متكتوبة في الـHTML من الأول؛ الجافاسكريبت بس بيوصل فتح اللايت بوكس */
  Array.prototype.forEach.call(track.children, function (el, i) {
    el.addEventListener("click", function () { openLb(i); });
  });
  document.getElementById("allNum").textContent = pad(WORKS.length);

  /* اللودر اتشال خلاص: الصفحة بتفتح على طول ومفيش حاجة مستنية تحميل الصور */

  /* ---------- nav + progress ---------- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("progressBar");
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("is-stuck", y > 40);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(1, y / h) * 100 : 0) + "%";
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- cursor ---------- */
  var cursor = document.getElementById("cursor");
  var cx = 0, cy = 0, tx = 0, ty = 0;
  if (window.matchMedia("(hover:hover)").matches) {
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.remove("is-hidden");
    });
    (function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      cursor.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", function (e) {
      var hit = e.target.closest("[data-cursor='big'], .card, .round, .nav__cta, .lb__nav, .lb__close");
      cursor.classList.toggle("is-big", !!hit);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) {
          var el = en.target;
          setTimeout(function () { el.classList.add("in"); }, i * 70);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
  /* شبكة أمان: أي حاجة لسه مخفية بعد 2.5 ثانية تظهر غصب عنها */
  setTimeout(function () {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }, 2500);

  /* ---------- count up ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function runCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (el.getAttribute("data-plain")) { el.textContent = String(target); return; }
    var start = performance.now(), dur = 1400;
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); io2.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io2.observe(el); });
  } else {
    counters.forEach(runCount);
  }
  setTimeout(function () {
    counters.forEach(function (el) {
      if (el.textContent === "0") runCount(el);
    });
  }, 3000);

  /* ---------- gallery: arrows, counter, progress, drag ---------- */
  var viewport = document.querySelector(".work__viewport");
  var curNum = document.getElementById("curNum");
  var workBar = document.getElementById("workBar");
  var cards = Array.prototype.slice.call(track.children);

  function step() {
    if (cards.length < 2) return 0;
    return cards[1].offsetLeft - cards[0].offsetLeft;
  }
  /* المعرض RTL، فـ step سالب؛ بنشتغل بالمسافة المطلقة عشان الأسهم والعداد يشتغلوا */
  function stp() { return Math.abs(step()) || 1; }
  function maxScroll() {
    return Math.abs(viewport.scrollWidth - viewport.clientWidth);
  }
  function pos() { return Math.abs(viewport.scrollLeft); }

  /* الكارت الأقرب لنص الشاشة — أدق من قسمة مسافة السكرول لأن عرض الكروت مش واحد */
  function nearest() {
    var vr = viewport.getBoundingClientRect(), center = vr.left + vr.width / 2;
    var best = 0, bestD = Infinity;
    cards.forEach(function (c, i) {
      var r = c.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  function sync() {
    curNum.textContent = pad(nearest() + 1);
    var mx = maxScroll();
    var p = mx > 0 ? pos() / mx : 0;
    workBar.style.width = Math.max(6, p * 100) + "%";
  }
  viewport.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();

  function goTo(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    var vr = viewport.getBoundingClientRect();
    var cr = cards[i].getBoundingClientRect();
    var delta = (cr.left + cr.width / 2) - (vr.left + vr.width / 2);
    viewport.scrollTo({ left: viewport.scrollLeft + delta, behavior: reduce ? "auto" : "smooth" });
  }
  document.getElementById("next").addEventListener("click", function () {
    goTo(nearest() + 1);
  });
  document.getElementById("prev").addEventListener("click", function () {
    goTo(nearest() - 1);
  });

  /* drag to scroll (desktop) */
  var down = false, startX = 0, startScroll = 0, moved = 0;
  viewport.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch") return;
    down = true; moved = 0;
    startX = e.clientX; startScroll = viewport.scrollLeft;
    viewport.classList.add("dragging");
  });
  window.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - startX;
    moved = Math.abs(dx);
    viewport.scrollLeft = startScroll + dx;
  });
  window.addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    viewport.classList.remove("dragging");
    goTo(nearest());
  });
  track.addEventListener("click", function (e) {
    if (moved > 8) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbKind = document.getElementById("lbKind");
  var current = 0;

  function paintLb(i) {
    current = (i + WORKS.length) % WORKS.length;
    lbImg.src = srcOf(WORKS[current], current);
    lbImg.alt = WORKS[current].t;
    lbTitle.textContent = WORKS[current].t;
    lbKind.textContent = WORKS[current].k + " · " + pad(current + 1) + " / " + pad(WORKS.length);
  }
  function openLb(i) {
    paintLb(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { paintLb(current + 1); });
  document.getElementById("lbNext").addEventListener("click", function () { paintLb(current - 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") paintLb(current + 1);
    if (e.key === "ArrowRight") paintLb(current - 1);
  });

  /* ---------- hero parallax ---------- */
  var heroCards = Array.prototype.slice.call(document.querySelectorAll(".hcard"));
  if (heroCards.length && !reduce && window.matchMedia("(hover:hover)").matches) {
    var hx = 0, hy = 0, px = 0, py = 0;
    document.querySelector(".hero").addEventListener("pointermove", function (e) {
      hx = (e.clientX / window.innerWidth - 0.5) * 2;
      hy = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    (function par() {
      px += (hx - px) * 0.06; py += (hy - py) * 0.06;
      heroCards.forEach(function (c) {
        var d = parseFloat(c.getAttribute("data-depth")) || 20;
        c.style.setProperty("--tx", (px * d) + "px");
        c.style.setProperty("--ty", (py * d) + "px");
      });
      requestAnimationFrame(par);
    })();
  }
})();
