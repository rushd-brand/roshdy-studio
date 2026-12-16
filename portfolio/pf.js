(function () {
  "use strict";

  var WORKS = [
    { n: 1, t: "حل أسئلة الخلطيطة", k: "poster", l: "بوستر", f: "p01-CMd8GNsQ.webp", w: 880, h: 1100 },
    { n: 2, t: "المراجعة النهائية", k: "poster", l: "بوستر", f: "p02-CmJWTzHF.webp", w: 880, h: 1100 },
    { n: 3, t: "التكاثر في النباتات الزهرية", k: "thumb", l: "ثمنيل", f: "p03-CEzlGT_K.webp", w: 1100, h: 609 },
    { n: 4, t: "جاهز لمراجعة الانجليزي", k: "poster", l: "بوستر", f: "p04-BVVSHAcC.webp", w: 880, h: 1100 },
    { n: 5, t: "الساعة رجعت", k: "poster", l: "بوستر", f: "p05-Db24PJWL.webp", w: 880, h: 1100 },
    { n: 6, t: "قيم الأسبوع", k: "poster", l: "بوستر", f: "p06-DpUFoRX0.webp", w: 880, h: 1100 },
    { n: 7, t: "خلي بالك من الوقت", k: "poster", l: "بوستر", f: "p07-BPQT-fnx.webp", w: 880, h: 1100 },
    { n: 8, t: "معسكر الدعامة والحركة", k: "poster", l: "بوستر", f: "p08-DPHy5fcm.webp", w: 880, h: 1100 },
    { n: 9, t: "ركز على نفسك", k: "poster", l: "بوستر", f: "p09-DxYLIgIT.webp", w: 880, h: 1100 },
    { n: 10, t: "كفاية سكرول", k: "poster", l: "بوستر", f: "p10-CfsGfsvJ.webp", w: 880, h: 1100 },
    { n: 11, t: "بداية فصل التكاثر", k: "poster", l: "بوستر", f: "p11-DMr-As3Y.webp", w: 880, h: 1100 },
    { n: 12, t: "عملتو ايه في الامتحان النهاردة", k: "poster", l: "بوستر", f: "p12-CgVx5ss8.webp", w: 880, h: 1100 },
    { n: 13, t: "متسبهمش لوحدهم", k: "poster", l: "بوستر", f: "p13-DfyErPAE.webp", w: 880, h: 1100 },
    { n: 14, t: "الدعامة في الانسان", k: "thumb", l: "ثمنيل", f: "p14-1BVxrEeD.webp", w: 1100, h: 609 },
    { n: 15, t: "بناء الحضارة المصرية القديمة", k: "thumb", l: "ثمنيل", f: "p15-BO3w86Ez.webp", w: 1100, h: 609 },
    { n: 16, t: "بتعمل ايه في الأجازة", k: "poster", l: "بوستر", f: "p16-BM_hPYQ3.webp", w: 880, h: 1100 },
    { n: 17, t: "بدء حجز الكيمياء", k: "poster", l: "بوستر", f: "p17-BV3-iHbo.webp", w: 880, h: 1100 },
    { n: 18, t: "مستر محمود الخواجة", k: "profile", l: "بروفايل", f: "p18-ouGSgCSJ.webp", w: 1100, h: 1100 },
    { n: 19, t: "الطالب المتفوق", k: "poster", l: "بوستر", f: "p19-DzWtxBFP.webp", w: 880, h: 1100 },
    { n: 20, t: "بروفايل الفيزياء", k: "profile", l: "بروفايل", f: "p20-CPL2kUlp.webp", w: 1080, h: 1080 },
    { n: 21, t: "تكريم الأوائل", k: "poster", l: "بوستر", f: "p21-CKcPHitS.webp", w: 880, h: 1100 },
    { n: 22, t: "بدء حجز الفيزياء", k: "poster", l: "بوستر", f: "p22-CTt51Yoh.webp", w: 880, h: 1100 },
    { n: 23, t: "بداية حجز اللغة العربية", k: "poster", l: "بوستر", f: "p23-DiiiY4du.webp", w: 880, h: 1100 },
    { n: 24, t: "مراجعة نهائية 3 اعدادي", k: "poster", l: "بوستر", f: "p24-D5TymGff.webp", w: 880, h: 1100 },
    { n: 25, t: "تفاصيل المراجعات النهائية", k: "thumb", l: "ثمنيل", f: "p25-mRFTTqoF.webp", w: 1100, h: 609 },
    { n: 26, t: "بالفخر، دفعة 2027", k: "poster", l: "بوستر", f: "p26.webp", w: 880, h: 1100 },
    { n: 27, t: "بداية الترم التالت", k: "poster", l: "بوستر", f: "p27.webp", w: 880, h: 1100 }
  ];

  var TABS = [
    { k: "all", l: "الكل" },
    { k: "poster", l: "بوسترات" },
    { k: "thumb", l: "ثمنيل" },
    { k: "profile", l: "بروفايلات" }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var pad = function (i) { return (i < 10 ? "0" : "") + i; };
  var grid = $("#grid"), filters = $("#filters");
  var list = WORKS.slice();
  var active = "all";
  var lb = $("#lb"), lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbKind = $("#lbKind"),
      lbNum = $("#lbNum"), lbAll = $("#lbAll"), lbIdx = 0;

  /* ---------- build gallery ---------- */
  WORKS.forEach(function (w) {
    var el = document.createElement("article");
    el.className = "card";
    el.dataset.kind = w.k;
    el.innerHTML =
      '<button class="card__btn" type="button" aria-label="افتح ' + w.t + '">' +
        '<span class="card__media">' +
          '<img src="./' + w.f + '" alt="' + w.t + '" width="' + w.w + '" height="' + w.h + '" loading="lazy" decoding="async">' +
          '<span class="card__veil"><span class="card__open">افتح التصميم</span></span>' +
        '</span>' +
        '<span class="card__meta">' +
          '<span class="card__title">' + w.t + '</span>' +
          '<span class="card__kind">' + w.l + '</span>' +
          '<span class="card__num">' + pad(w.n) + '</span>' +
        '</span>' +
      '</button>';
    el.querySelector("button").addEventListener("click", function () {
      var i = list.indexOf(w);
      openLb(i < 0 ? 0 : i);
    });
    grid.appendChild(el);
  });

  /* ---------- filters ---------- */
  TABS.forEach(function (t) {
    var b = document.createElement("button");
    var count = t.k === "all" ? WORKS.length : WORKS.filter(function (w) { return w.k === t.k; }).length;
    b.type = "button";
    b.className = "chip";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", t.k === active ? "true" : "false");
    b.innerHTML = t.l + " <s>" + pad(count) + "</s>";
    b.addEventListener("click", function () {
      active = t.k;
      [].forEach.call(filters.children, function (c) { c.setAttribute("aria-selected", "false"); });
      b.setAttribute("aria-selected", "true");
      list = active === "all" ? WORKS.slice() : WORKS.filter(function (w) { return w.k === active; });
      [].forEach.call(grid.children, function (card) {
        card.classList.toggle("is-hidden", active !== "all" && card.dataset.kind !== active);
      });
      lbAll.textContent = pad(list.length);
    });
    filters.appendChild(b);
  });
  lbAll.textContent = pad(list.length);

  /* ---------- lightbox ---------- */
  function openLb(i) {
    if (!list.length) return;
    lbIdx = (i + list.length) % list.length;
    var w = list[lbIdx];
    lbImg.src = "./" + w.f;
    lbImg.alt = w.t;
    lbTitle.textContent = w.t;
    lbKind.textContent = w.l;
    lbNum.textContent = pad(w.n);
    lbAll.textContent = pad(list.length);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbClose").focus({ preventScroll: true });
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  function step(d) { openLb(lbIdx + d); }

  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { step(-1); });
  $("#lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") step(-1);
    else if (e.key === "ArrowLeft") step(1);
  });
  var tx = 0, ty = 0;
  lb.addEventListener("touchstart", function (e) {
    tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY;
  }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    var dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? -1 : 1);
  }, { passive: true });

  /* ---------- counters ---------- */
  var counted = false;
  function runCounters() {
    if (counted) return;
    counted = true;
    [].forEach.call(document.querySelectorAll("[data-count]"), function (el) {
      var to = parseInt(el.dataset.count, 10);
      var suffix = el.dataset.suffix || "";
      var plain = el.dataset.plain === "1";
      var start = performance.now(), dur = 1400;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var v = Math.round(to * eased);
        el.textContent = plain ? String(v) : v + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------- reveal + counters trigger ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { io.observe(el); });

    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCounters(); so.disconnect(); } });
    }, { threshold: 0.3 });
    var stats = $(".stats");
    if (stats) so.observe(stats);
  } else {
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { el.classList.add("in"); });
    runCounters();
  }

  /* ---------- nav + progress ---------- */
  var top = $("#top"), bar = $("#progBar");
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (top) top.classList.toggle("scrolled", y > 24);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
