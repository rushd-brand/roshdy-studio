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
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var grid = $("#grid"), filters = $("#filters"), cursor = $("#cursor");
  var list = WORKS.slice();
  var active = "all";

  /* ---------- intro ---------- */
  (function intro() {
    var el = $("#intro"), num = $("#introNum"), bar = $("#introBar");
    if (!el) { document.body.classList.add("loaded"); return; }
    var t0 = performance.now(), dur = reduced ? 200 : 1050, done = false;
    function finish() {
      if (done) return;
      done = true;
      el.classList.add("done");
      document.body.classList.add("loaded");
      setTimeout(function () { el.style.display = "none"; }, 1100);
    }
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var v = Math.round(WORKS.length * (1 - Math.pow(1 - p, 2)));
      if (num) num.textContent = pad(v);
      if (bar) bar.style.width = (p * 100) + "%";
      if (p < 1) requestAnimationFrame(tick); else finish();
    }
    requestAnimationFrame(tick);
    setTimeout(finish, dur + 1200);
  })();

  /* ---------- ticker ---------- */
  (function ticker() {
    var t = $("#tickerT");
    if (!t) return;
    var unit = 'SELECTED WORK <b>·</b> 27 WORKS <b>·</b> POSTERS <b>·</b> THUMBNAILS <b>·</b> PROFILES <b>·</b> 2023 — 2026 <b>·</b> ';
    var html = "";
    for (var i = 0; i < 8; i++) html += "<span>" + unit + "</span>";
    t.innerHTML = html;
  })();

  /* ---------- featured rotation ---------- */
  (function featured() {
    var picks = [8, 4, 12, 20];
    var img = $("#featImg"), num = $("#featNum"), title = $("#featTitle"), kind = $("#featKind");
    if (!img) return;
    var i = 0, fig = img.parentNode, timer = null;
    function show(j) {
      var w = WORKS[picks[j % picks.length]];
      fig.classList.add("swap");
      setTimeout(function () {
        img.src = "./" + w.f;
        img.alt = w.t;
        num.textContent = pad(w.n);
        title.textContent = w.t;
        kind.textContent = w.l;
        fig.classList.remove("swap");
      }, reduced ? 0 : 260);
    }
    function loop() {
      timer = setInterval(function () {
        if (document.hidden || !$("#case").hidden) return;
        i++; show(i);
      }, 4200);
    }
    loop();
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { clearInterval(timer); } else if (!timer) { loop(); }
    });
  })();

  /* ---------- cards + columns ---------- */
  function colCount() { return window.matchMedia("(min-width:760px)").matches ? 3 : 2; }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;

  function makeCard(w, idx) {
    var el = document.createElement("article");
    el.className = "card";
    el.dataset.kind = w.k;
    el.dataset.idx = idx + 1;
    el.innerHTML =
      '<button class="card__btn" type="button" aria-label="افتح ' + w.t + '">' +
        '<span class="card__media">' +
          '<img src="./' + w.f + '" alt="' + w.t + '" width="' + w.w + '" height="' + w.h + '" loading="lazy" decoding="async">' +
          '<span class="card__veil"></span>' +
          '<span class="card__no">' + pad(w.n) + '</span>' +
          '<span class="card__open" aria-hidden="true">↗</span>' +
        '</span>' +
        '<span class="card__cap">' +
          '<span class="card__num">' + pad(w.n) + '</span>' +
          '<span class="card__title">' + w.t + '</span>' +
          '<span class="card__kind">' + w.l + '</span>' +
        '</span>' +
      '</button>';
    el.style.transitionDelay = (idx % 4) * 55 + "ms";
    el.querySelector("button").addEventListener("click", function () {
      var i = list.indexOf(w);
      openCase(i < 0 ? 0 : i);
    });
    if (io) io.observe(el); else el.classList.add("in");
    return el;
  }

  function buildGrid() {
    var n = colCount();
    var weights = n === 3 ? [1.06, 0.94, 1.02] : [1, 1];
    grid.innerHTML = "";
    var cols = [], fill = [];
    for (var i = 0; i < n; i++) {
      var c = document.createElement("div");
      c.className = "col";
      grid.appendChild(c);
      cols.push(c); fill.push(0);
    }
    list.forEach(function (w, idx) {
      var k = 0;
      for (var j = 1; j < n; j++) { if (fill[j] < fill[k] - 0.002) k = j; }
      fill[k] += ((w.h / w.w) + 0.14) / weights[k];
      cols[k].appendChild(makeCard(w, idx));
    });
  }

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
      buildGrid();
      var shown = $("#shownNum");
      if (shown) shown.textContent = list.length;
      var wt = wctr && wctr.querySelector("span");
      if (wt) wt.textContent = pad(list.length);
      updateWctr();
      $("#cAll").textContent = pad(list.length);
      buildStrip();
    });
    filters.appendChild(b);
  });
  $("#cAll").textContent = pad(list.length);

  /* ---------- case viewer ---------- */
  var cse = $("#case"), cImg = $("#cImg"), cTitle = $("#cTitle"), cKind = $("#cKind"),
      cNum = $("#cNum"), cAll = $("#cAll"), cStrip = $("#cStrip"), cIdx = 0, lastFocus = null;

  function buildStrip() {
    cStrip.innerHTML = "";
    list.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", w.t);
      b.innerHTML = '<img src="./' + w.f + '" alt="" loading="lazy" decoding="async">';
      b.addEventListener("click", function () { openCase(i); });
      cStrip.appendChild(b);
    });
  }

  function paint() {
    var w = list[cIdx];
    cImg.classList.remove("ready");
    cImg.src = "./" + w.f;
    cImg.alt = w.t;
    if (cImg.complete) cImg.classList.add("ready");
    cNum.textContent = pad(w.n);
    cAll.textContent = pad(list.length);
    cTitle.textContent = w.t;
    cKind.textContent = w.l;
    [].forEach.call(cStrip.children, function (b, i) { b.classList.toggle("on", i === cIdx); });
    var on = cStrip.children[cIdx];
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "auto" : "smooth" });
    [cIdx - 1, cIdx + 1].forEach(function (j) {
      var nw = list[(j + list.length) % list.length];
      if (nw) { var im = new Image(); im.src = "./" + nw.f; }
    });
  }

  function openCase(i) {
    if (!list.length) return;
    lastFocus = document.activeElement;
    cIdx = (i + list.length) % list.length;
    if (!cStrip.children.length) buildStrip();
    paint();
    cse.hidden = false;
    requestAnimationFrame(function () { cse.classList.add("on"); });
    document.body.style.overflow = "hidden";
    $("#cClose").focus({ preventScroll: true });
  }
  function closeCase() {
    cse.classList.remove("on");
    setTimeout(function () { cse.hidden = true; cImg.removeAttribute("src"); }, 320);
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function step(d) { cIdx = (cIdx + d + list.length) % list.length; paint(); }

  cImg.addEventListener("load", function () { cImg.classList.add("ready"); });
  $("#cClose").addEventListener("click", closeCase);
  $("#cPrev").addEventListener("click", function () { step(-1); });
  $("#cNext").addEventListener("click", function () { step(1); });
  cse.addEventListener("click", function (e) { if (e.target === cse || e.target.classList.contains("case__stage")) closeCase(); });
  document.addEventListener("keydown", function (e) {
    if (cse.hidden) return;
    if (e.key === "Escape") closeCase();
    else if (e.key === "ArrowRight") step(-1);
    else if (e.key === "ArrowLeft") step(1);
  });
  var tx = 0, ty = 0;
  cse.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; }, { passive: true });
  cse.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? -1 : 1);
  }, { passive: true });

  /* ---------- cursor ---------- */
  if (cursor && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var cx = 0, cy = 0, tx2 = 0, ty2 = 0, shown = false;
    document.addEventListener("pointermove", function (e) {
      tx2 = e.clientX; ty2 = e.clientY;
      if (!shown) { cx = tx2; cy = ty2; }
      var over = e.target.closest && e.target.closest(".card__btn");
      if (over && !shown) { shown = true; cursor.classList.add("on"); }
      if (!over && shown) { shown = false; cursor.classList.remove("on"); }
    });
    (function follow() {
      cx += (tx2 - cx) * 0.16; cy += (ty2 - cy) * 0.16;
      cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
      requestAnimationFrame(follow);
    })();
  }

  /* ---------- index list ---------- */
  var iprev = $("#iprev"), iprevImg = iprev ? iprev.querySelector("img") : null;
  var indexList = $("#indexList");
  function openFromIndex(w) {
    var i = list.indexOf(w);
    if (i < 0) {
      active = "all";
      [].forEach.call(filters.children, function (c, ci) { c.setAttribute("aria-selected", ci === 0 ? "true" : "false"); });
      list = WORKS.slice();
      buildGrid();
      var shown = $("#shownNum");
      if (shown) shown.textContent = list.length;
      var wt = wctr && wctr.querySelector("span");
      if (wt) wt.textContent = pad(list.length);
      buildStrip();
      i = list.indexOf(w);
    }
    openCase(i < 0 ? 0 : i);
  }
  if (indexList) {
    WORKS.forEach(function (w) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "index__row";
      b.innerHTML = "<s>" + pad(w.n) + "</s><b>" + w.t + "</b><em>" + w.l + "</em><i>\u2197</i>";
      b.addEventListener("click", function () { openFromIndex(w); });
      if (iprev) {
        b.addEventListener("pointerenter", function () { iprevImg.src = "./" + w.f; iprev.classList.add("on"); });
        b.addEventListener("pointerleave", function () { iprev.classList.remove("on"); });
      }
      li.appendChild(b);
      indexList.appendChild(li);
    });
    if (iprev) {
      document.addEventListener("pointermove", function (e) {
        iprev.style.left = e.clientX + "px";
        iprev.style.top = e.clientY + "px";
      }, { passive: true });
    }
  }

  /* ---------- section reveals ---------- */
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    [].forEach.call(document.querySelectorAll(".rv"), function (el) { ro.observe(el); });
  } else {
    [].forEach.call(document.querySelectorAll(".rv"), function (el) { el.classList.add("in"); });
  }

  /* ---------- scroll: nav, progress, parallax ---------- */
  var top = $("#top"), bar = $("#progBar"), heroIn = $(".hero__in"), aboutPh = $(".about__ph img");
  var wctr = $("#wctr"), wNum = $("#wNum"), worksSec = $("#works");
  function updateWctr() {
    if (!wctr || !worksSec) return;
    var r = grid.getBoundingClientRect();
    var on = r.top < window.innerHeight * 0.55 && r.bottom > 140;
    wctr.classList.toggle("on", on);
    if (!on) return;
    var cards = grid.querySelectorAll(".card");
    var line = window.innerHeight * 0.42, best = null, bestD = 1e9;
    for (var i = 0; i < cards.length; i++) {
      var b = cards[i].getBoundingClientRect();
      if (b.bottom < 90 || b.top > window.innerHeight - 60) continue;
      var d = Math.abs(b.top - line);
      if (d < bestD) { bestD = d; best = cards[i]; }
    }
    if (best) wNum.textContent = pad(parseInt(best.dataset.idx, 10) || 1);
  }
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (top) top.classList.toggle("scrolled", y > 24);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
    if (!reduced) {
      if (heroIn && y < window.innerHeight * 1.2) heroIn.style.transform = "translateY(" + (y * 0.10) + "px)";
      if (aboutPh) {
        var r = aboutPh.getBoundingClientRect();
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        aboutPh.style.translate = "0 " + (Math.max(-1, Math.min(1, p)) * 18) + "px";
      }
    }
  }
  window.addEventListener("scroll", function () { onScroll(); updateWctr(); }, { passive: true });
  onScroll();
  updateWctr();

  /* ---------- layout ---------- */
  var lastCols = colCount();
  var rt = null;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (colCount() !== lastCols) { lastCols = colCount(); buildGrid(); }
      onScroll();
    }, 180);
  });

  buildGrid();
  buildStrip();
})();
