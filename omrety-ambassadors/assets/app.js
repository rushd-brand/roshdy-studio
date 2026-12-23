(function () {
  var KEY = 'omrety_demo_v2';
  var FEE = 1000, REWARD = 500;
  var ST = {
    booked:    { cls: 'st-booked',    label: 'اتحجز' },
    confirmed: { cls: 'st-confirmed', label: 'الشركة أكدت' },
    traveled:  { cls: 'st-traveled',  label: 'سافر' },
    returned:  { cls: 'st-returned',  label: 'رجع' },
    canceled:  { cls: 'st-canceled',  label: 'ملغي' }
  };
  function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function arDate(s) {
    if (!s) return '';
    var p = s.split('-');
    var months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    return Number(p[2]) + ' ' + months[Number(p[1]) - 1];
  }
  function prog(id) { var a = window.OM_PROGRAMS || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }

  var OM = window.OM = {
    FEE: FEE, REWARD: REWARD, fmt: fmt, arDate: arDate, prog: prog, ST: ST,
    load: function () { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } },
    save: function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} },
    statusMeta: function (k) { return ST[k] || ST.booked; },

    seed: function (code, name) {
      var d = new Date();
      function back(n) { var x = new Date(d.getTime() - n * 86400000); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); }
      return [
        { id: 'R-' + code + '-01', name: 'أحمد سعيد',   program: 'P1174-02', date: back(46), status: 'returned',  amount: REWARD },
        { id: 'R-' + code + '-02', name: 'مصطفى عبد الله', program: 'P1172-01', date: back(38), status: 'returned',  amount: REWARD },
        { id: 'R-' + code + '-03', name: 'كريم جمال',   program: 'P1174-01', date: back(21), status: 'traveled',  amount: REWARD },
        { id: 'R-' + code + '-04', name: 'يوسف محمود',  program: 'P1172-02', date: back(12), status: 'confirmed', amount: REWARD },
        { id: 'R-' + code + '-05', name: 'عمر ياسر',    program: 'P1174-03', date: back(6),  status: 'booked',    amount: REWARD },
        { id: 'R-' + code + '-06', name: 'حسن طارق',    program: 'P1174-02', date: back(4),  status: 'canceled',  amount: 0 }
      ];
    },

    signup: function (name, phone) {
      var code = 'OM' + String(Math.floor(1000 + Math.random() * 9000));
      var st = {
        name: name,
        phone: phone,
        code: code,
        role: 'مشرف سياحي معتمد من عُمرتي',
        sup: 'SUP-' + code.slice(2) + '-26',
        since: today(),
        store: (window.OM_PROGRAMS || []).map(function (p) { return p.id; }),
        referrals: OM.seed(code, name)
      };
      OM.save(st);
      return st;
    },

    totals: function (st) {
      var av = 0, pend = 0, tot = 0, n = 0;
      (st.referrals || []).forEach(function (r) {
        if (r.status === 'canceled') return;
        tot += REWARD; n++;
        if (r.status === 'returned') av += REWARD; else pend += REWARD;
      });
      return { available: av, pending: pend, total: tot, travelers: n };
    },

    book: function (programId, customer, people) {
      var st = OM.load();
      if (!st) {
        st = { name: 'شريك تجريبي', phone: '', code: 'OM4417', role: 'مشرف سياحي معتمد من عُمرتي', sup: 'SUP-4417-26', since: today(),
               store: (window.OM_PROGRAMS || []).map(function (p) { return p.id; }), referrals: [] };
      }
      var num = 'OMR-' + String(Math.floor(100000 + Math.random() * 899999));
      st.referrals = st.referrals || [];
      st.referrals.unshift({
        id: num, name: customer.name, program: programId, date: today(),
        status: 'booked', amount: REWARD, people: people || 1, phone: customer.phone, ref: num
      });
      OM.save(st);
      return { num: num, st: st };
    },

    /* ---------- shared chrome ---------- */
    chrome: function () {
      var st = OM.load();
      var page = document.body.getAttribute('data-page');
      var links = document.querySelectorAll('.nav-links a');
      for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute('data-k') === page) links[i].className = 'on';
      }
      var slot = document.getElementById('acctSlot');
      if (slot) {
        if (st) {
          slot.innerHTML = '<a class="acct-pill" href="dashboard.html"><i></i><b>' + st.name.split(' ')[0] + '</b> · ' + st.code + '</a>';
        } else {
          slot.innerHTML = '<a class="btn btn-primary" href="index.html#signup">افتح حسابك</a>';
        }
      }
      var yr = document.getElementById('yr'); if (yr) yr.textContent = '2026';
    }
  };

  /* ---------- home: signup ---------- */
  function initSignup() {
    var form = document.getElementById('signupForm');
    if (!form) return;
    var st = OM.load();
    if (st) {
      var done = document.getElementById('signupDone');
      if (done) {
        done.style.display = 'block';
        form.style.display = 'none';
        document.getElementById('sdName').textContent = st.name;
        document.getElementById('sdCode').textContent = st.code;
        var lnk = document.getElementById('sdLink');
        if (lnk) { lnk.textContent = 'shop.html?p=' + st.code; lnk.setAttribute('href', 'shop.html?p=' + st.code); }
      }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('fName').value || '').trim();
      var phone = (document.getElementById('fPhone').value || '').replace(/\s+/g, '');
      var err = document.getElementById('fErr');
      if (name.length < 3) { err.textContent = 'اكتب اسمك بالكامل (3 حروف على الأقل).'; err.classList.add('on'); return; }
      if (!/^01[0-9]{9}$/.test(phone)) { err.textContent = 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01.'; err.classList.add('on'); return; }
      err.classList.remove('on');
      var s = OM.signup(name, phone);
      window.location.href = 'store.html?new=1';
    });
  }

  /* ---------- store (partner catalog) ---------- */
  function initStore() {
    var grid = document.getElementById('cat');
    if (!grid) return;
    var st = OM.load();
    if (!st) { window.location.href = 'index.html#signup'; return; }
    if (!st.store || !st.store.length) st.store = (window.OM_PROGRAMS || []).map(function (p) { return p.id; });
    var link = 'shop.html?p=' + st.code;
    var el = document.getElementById('storeLink'); if (el) { el.textContent = link; el.setAttribute('href', link); }
    var el2 = document.getElementById('storeCode'); if (el2) el2.textContent = st.code;
    var nm = document.getElementById('storeName'); if (nm) nm.textContent = 'متجر ' + st.name.split(' ')[0] + ' للعمرة';
    function setT(id, v) { var e = document.getElementById(id); if (e) e.textContent = v; }
    setT('idName2', st.name); setT('idSup2', st.sup); setT('idCode2', st.code); setT('idAvatar2', st.name.trim().charAt(0));
    var l2 = document.getElementById('storeLink2'); if (l2) l2.textContent = link;
    var cp = document.getElementById('copyStore'); if (cp) cp.setAttribute('data-copy', link);
    var lk1 = document.getElementById('storeLink'); if (lk1) { lk1.textContent = 'معاينة متجري'; }

    function paint() {
      grid.innerHTML = (window.OM_PROGRAMS || []).map(function (p) {
        var on = st.store.indexOf(p.id) > -1;
        return '<article class="pcard" data-id="' + p.id + '">' +
          '<div class="badge-lic"><i></i>' + p.company + ' · ترخيص ' + p.license + '</div>' +
          '<h4>' + p.title + '</h4>' +
          '<div class="pm">' + p.makkah + ' ليلة بمكة · ' + p.madinah + ' ليالٍ بالمدينة · ' + p.distance + ' من الحرم</div>' +
          '<div class="pm">' + p.start + ' — ' + p.end + ' · ' + p.room + '</div>' +
          '<div class="pp">' + fmt(p.price) + ' ج</div>' +
          '<button class="padd' + (on ? ' on' : '') + '" data-add>' + (on ? 'في متجرك' : 'أضف إلى متجري') + '</button>' +
          '</article>';
      }).join('');
      var c = document.getElementById('pcount'); if (c) c.textContent = st.store.length;
    }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-add]') : null; if (!b) return;
      var card = b.closest('.pcard'); var id = card.getAttribute('data-id');
      var i = st.store.indexOf(id);
      if (i > -1) st.store.splice(i, 1); else st.store.push(id);
      OM.save(st); paint();
    });
    paint();
  }

  /* ---------- dashboard ---------- */
  function initDash() {
    var root = document.getElementById('dashRoot');
    if (!root) return;
    var st = OM.load();
    if (!st) { window.location.href = 'index.html#signup'; return; }
    document.getElementById('idName').textContent = st.name;
    var idn2 = document.getElementById('idName2'); if (idn2) idn2.textContent = st.name;
    var idc2 = document.getElementById('idCode2'); if (idc2) idc2.textContent = st.code;
    var ida2 = document.getElementById('idAvatar');
    document.getElementById('idSup').textContent = st.sup;
    document.getElementById('idCode').textContent = st.code;
    document.getElementById('idSince').textContent = arDate(st.since) + ' ' + (st.since || '').slice(0, 4);
    document.getElementById('idAvatar').textContent = st.name.trim().charAt(0);
    var link = 'shop.html?p=' + st.code;
    var lk = document.getElementById('dashLink'); if (lk) { lk.textContent = 'omrety.com/m/' + st.code; lk.setAttribute('href', link); }

    var t = OM.totals(st);
    document.getElementById('tAvail').textContent = fmt(t.available) + ' ج';
    document.getElementById('tPend').textContent = fmt(t.pending) + ' ج';
    document.getElementById('tTot').textContent = fmt(t.total) + ' ج';
    document.getElementById('tTrav').textContent = t.travelers;

    var rows = (st.referrals || []).map(function (r) {
      var p = prog(r.program);
      var m = OM.statusMeta(r.status);
      var amt = r.status === 'returned' ? fmt(REWARD) + ' ج' : (r.status === 'canceled' ? 'لا مكافأة' : 'قيد الاحتساب');
      return '<tr>' +
        '<td class="who" data-l="المسافر">' + r.name + '</td>' +
        '<td class="prog" data-l="البرنامج">' + (p ? p.title : '—') + '<span style="display:block;font-size:11px;color:#8A9A94;direction:ltr;text-align:right">' + (r.ref || r.id) + '</span></td>' +
        '<td class="prog" data-l="الحجز">' + arDate(r.date) + '</td>' +
        '<td data-l="الحالة"><span class="st ' + m.cls + '"><i></i> ' + m.label + '</span></td>' +
        '<td class="amt" data-l="المكافأة">' + amt + '</td></tr>';
    }).join('');
    document.getElementById('refBody').innerHTML = rows ||
      '<tr><td colspan="5"><div class="empty"><b>مفيش إحالات لسه</b>شارك لينك متجرك، وأول حجز يظهر هنا فورًا.</div></td></tr>';

    var wd = document.getElementById('wd'), dlg = document.getElementById('wdDlg');
    if (wd && dlg) {
      wd.addEventListener('click', function () {
        var amtEl = document.getElementById('wdAmt'); if (amtEl) amtEl.textContent = fmt(t.available) + ' ج';
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      });
      document.getElementById('wdClose').addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    }
  }

  /* ---------- shop (public storefront + booking) ---------- */
  function initShop() {
    var root = document.getElementById('sfGrid');
    if (!root) return;
    var qs = new URLSearchParams(window.location.search);
    var code = qs.get('p') || (OM.load() ? OM.load().code : 'OM4417');
    var st = OM.load();
    var owner = (st && st.code === code) ? st : null;
    var ids = owner && owner.store && owner.store.length ? owner.store : (window.OM_PROGRAMS || []).map(function (p) { return p.id; });
    var storeName = 'متجر ' + (owner ? owner.name.split(' ')[0] : 'محمد') + ' للعمرة';
    document.getElementById('sfName').textContent = storeName;
    var sfCodeEl = document.getElementById('sfCode'); if (sfCodeEl) sfCodeEl.textContent = code;
    var card = document.getElementById('sfCard');
    if (card) {
      card.innerHTML = '<b>' + (owner ? owner.name : 'محمد رشدي') + '</b>' +
        '<span>مشرف سياحي معتمد من عُمرتي · ' + (owner ? owner.sup : 'SUP-4417-26') + '</span>' +
        '<span>كود الشريك ' + code + '</span>';
    }
    root.innerHTML = (window.OM_PROGRAMS || []).filter(function (p) { return ids.indexOf(p.id) > -1; }).map(function (p) {
      return '<article class="sf-card" data-id="' + p.id + '">' +
        '<div class="badge-lic"><i></i>' + p.company + ' · ترخيص ' + p.license + '</div>' +
        '<h3>' + p.title + '</h3>' +
        '<div class="meta">' + p.makkah + ' ليلة بمكة · ' + p.madinah + ' ليالٍ بالمدينة<br>' +
        'بُعد الفندق عن الحرم ' + p.distance + ' · ' + p.start + ' — ' + p.end + '</div>' +
        '<div class="meta">' + p.includes.slice(0, 3).join(' · ') + '</div>' +
        '<div class="price">' + fmt(p.price) + ' ج<small>للفرد · ' + p.room + ' · سعر مؤكّد ' + p.confirmed + '</small></div>' +
        '<button class="btn btn-primary" data-book>احجز الآن</button>' +
        '</article>';
    }).join('');

    var dlg = document.getElementById('bkDlg'), step = 1, sel = null, cust = { name: '', phone: '' }, people = 1;
    var body = document.getElementById('bkBody');
    function bar(n) { return '<div class="bar"><i class="' + (n >= 1 ? 'on' : '') + '"></i><i class="' + (n >= 2 ? 'on' : '') + '"></i><i class="' + (n >= 3 ? 'on' : '') + '"></i></div>'; }
    function paint() {
      var p = prog(sel);
      if (step === 1) {
        body.innerHTML = bar(1) + '<h3>بيانات المعتمر</h3><p class="sub">' + p.title + '</p>' +
          '<label class="field"><span style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:7px">اسم المعتمر بالكامل</span>' +
          '<input id="bkName" value="' + cust.name + '" placeholder="الاسم كما في البطاقة"></label>' +
          '<label class="field"><span style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:7px">رقم الموبايل</span>' +
          '<input id="bkPhone" value="' + cust.phone + '" inputmode="numeric" placeholder="01xxxxxxxxx"></label>' +
          '<label class="field"><span style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:7px">عدد المعتمرين</span>' +
          '<input id="bkPeople" type="number" min="1" max="10" value="' + people + '" inputmode="numeric"></label>' +
          '<div class="err" id="bkErr"></div>' +
          '<div class="actions"><button class="btn btn-primary" id="bkNext">متابعة</button></div>';
      } else if (step === 2) {
        body.innerHTML = bar(2) + '<h3>مراجعة الحجز</h3><p class="sub">راجع التفاصيل قبل دفع رسوم الحجز.</p>' +
          '<div class="sum"><div><span>البرنامج</span><b>' + p.title + '</b></div>' +
          '<div><span>الشركة</span><b>' + p.company + ' · ترخيص ' + p.license + '</b></div>' +
          '<div><span>المعتمر</span><b>' + cust.name + '</b></div>' +
          '<div><span>الموبايل</span><b>' + cust.phone + '</b></div>' +
          '<div><span>سعر الفرد</span><b>' + fmt(p.price) + ' ج</b></div>' +
          '<div><span>رسوم الحجز (تُخصم من الإجمالي)</span><b>' + fmt(FEE) + ' ج</b></div></div>' +
          '<div class="actions"><button class="btn btn-ghost" id="bkBack">رجوع</button><button class="btn btn-primary" id="bkPay">ادفع ' + fmt(FEE) + ' ج</button></div>';
      } else if (step === 3) {
        body.innerHTML = bar(3) + '<h3>تأكيد دفع رسوم الحجز</h3><p class="sub">رسوم الحجز ' + fmt(FEE) + ' ج تُحصّلها عُمرتي وتُخصم من إجمالي الرحلة. الباقي يُسدَّد للشركة المرخّصة بعد تأكيد الحجز.</p>' +
          '<div class="sum"><div><span>المبلغ المطلوب الآن</span><b>' + fmt(FEE) + ' ج</b></div>' +
          '<div><span>الإجمالي التقديري للرحلة</span><b>' + fmt(p.price) + ' ج للفرد</b></div></div>' +
          '<p class="sub" style="margin-top:0">في النسخة الحقيقية يتم الدفع هنا ببطاقة أو محفظة. في هذه النسخة التصورية لا يتم أي تحصيل.</p>' +
          '<div class="actions"><button class="btn btn-ghost" id="bkBack">رجوع</button><button class="btn btn-primary" id="bkDone">تأكيد الحجز</button></div>';
      }
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-book]') : null; if (!b) return;
      sel = b.closest('.sf-card').getAttribute('data-id');
      step = 1; people = 1;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      paint();
    });
    body.addEventListener('click', function (e) {
      var t = e.target;
      if (t.id === 'bkNext') {
        cust.name = (document.getElementById('bkName').value || '').trim();
        cust.phone = (document.getElementById('bkPhone').value || '').replace(/\s+/g, '');
        people = parseInt(document.getElementById('bkPeople').value, 10) || 1;
        var err = document.getElementById('bkErr');
        if (cust.name.length < 3) { err.textContent = 'اكتب اسم المعتمر بالكامل.'; err.classList.add('on'); return; }
        if (!/^01[0-9]{9}$/.test(cust.phone)) { err.textContent = 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01.'; err.classList.add('on'); return; }
        step = 2; paint();
      } else if (t.id === 'bkBack') { step = step === 2 ? 1 : 2; paint(); }
      else if (t.id === 'bkPay') { step = 3; paint(); }
      else if (t.id === 'bkDone') {
        var res = OM.book(sel, cust, people);
        var p = prog(sel);
        body.innerHTML = '<div class="ok-badge"></div><h3>تم تسجيل الحجز</h3>' +
          '<p class="sub">رقم الحجز <span class="ref-num">' + res.num + '</span></p>' +
          '<div class="sum"><div><span>البرنامج</span><b>' + p.title + '</b></div>' +
          '<div><span>الشركة المرخّصة</span><b>' + p.company + '</b></div>' +
          '<div><span>رسوم الحجز المدفوعة</span><b>' + fmt(FEE) + ' ج</b></div>' +
          '<div><span>الحالة</span><b>اتحجز — في انتظار تأكيد الشركة</b></div></div>' +
          '<p class="sub">الشركة المرخّصة تتواصل مع المعتمر على ' + cust.phone + ' خلال 24 ساعة لتأكيد الحجز. للاستفسار: 01029006500</p>' +
          '<div class="actions"><button class="btn btn-primary" id="bkClose">تم</button></div>';
        document.getElementById('bkClose').addEventListener('click', function () { dlg.close(); });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    OM.chrome();
    initSignup(); initStore(); initDash(); initShop();
  });
})();
