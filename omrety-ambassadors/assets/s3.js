(function () {
  var KEY = 'omrety_v3', RKEY = 'omrety_role';
  var FEE = 1000, REWARD = 500;
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function back(n) { var d = new Date(Date.now() - n * 86400000); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function arDate(s) {
    if (!s) return '—';
    var p = String(s).split('-');
    return Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }
  function progs() { return window.OM_PROGRAMS || []; }
  function prog(id) { var a = progs(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function first(n) { return String(n || '').trim().split(/\s+/)[0] || ''; }

  var STATUS = {
    booked: { label: 'اتحجز', step: 1 },
    confirmed: { label: 'الشركة أكدت', step: 2 },
    traveled: { label: 'سافر', step: 3 },
    returned: { label: 'رجع', step: 4 },
    canceled: { label: 'ملغي', step: 0 }
  };

  function seed() {
    return {
      'OM4417': {
        code: 'OM4417', sup: 'SUP-4417-26', name: 'محمد رشدي', phone: '01000000000',
        since: '2026-11-18', status: 'active',
        store: { name: 'متجر رشدي للعمرة', desc: 'برامج عمرة مختارة من شركات مرخّصة، بأسعار واضحة وفنادق قريبة من الحرم.', color: 'green' },
        programs: ['P1174-01', 'P1174-02', 'P1172-01', 'P1174-03'],
        referrals: [
          { id: 'R1', name: 'أحمد سعيد', program: 'P1174-02', date: back(46), status: 'returned' },
          { id: 'R2', name: 'مصطفى عبد الله', program: 'P1172-01', date: back(38), status: 'returned' },
          { id: 'R3', name: 'كريم جمال', program: 'P1174-01', date: back(21), status: 'traveled' },
          { id: 'R4', name: 'يوسف محمود', program: 'P1172-02', date: back(12), status: 'confirmed' },
          { id: 'R5', name: 'عمر ياسر', program: 'P1174-03', date: back(6), status: 'booked' }
        ]
      },
      'OM9961': {
        code: 'OM9961', sup: 'SUP-9961-26', name: 'أحمد السيد', phone: '01111111111',
        since: '2026-09-05', status: 'active',
        store: { name: 'متجر أحمد للعمرة', desc: 'عمرة رجب بأسعار معلنة، وفنادق على بعد دقائق من الحرم.', color: 'sand' },
        programs: ['P1174-02', 'P1172-01', 'P1174-03'],
        referrals: [
          { id: 'R1', name: 'سامح فتحي', program: 'P1174-02', date: back(30), status: 'returned' },
          { id: 'R2', name: 'محمود علي', program: 'P1172-01', date: back(9), status: 'confirmed' }
        ]
      }
    };
  }

  var OM = window.OM3 = {
    FEE: FEE, REWARD: REWARD, fmt: fmt, arDate: arDate, prog: prog, esc: esc, first: first, STATUS: STATUS,

    state: function () {
      var s = null;
      try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
      if (!s || !s.partners) s = { partners: seed(), current: null, bookings: [] };
      if (!s.bookings) s.bookings = [];
      return s;
    },
    save: function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} },
    me: function () { var s = OM.state(); return s.current ? s.partners[s.current] : null; },
    byCode: function (c) { var s = OM.state(); return c ? (s.partners[String(c).toUpperCase()] || null) : null; },
    bySup: function (q) {
      if (!q) return null;
      var raw = String(q).trim().toUpperCase().replace(/\s+/g, '');
      var s = OM.state(), keys = Object.keys(s.partners);
      for (var i = 0; i < keys.length; i++) {
        var p = s.partners[keys[i]];
        var ps = String(p.sup).toUpperCase().replace(/\s+/g, '');
        if (ps === raw || ps.replace(/-/g, '') === raw.replace(/-/g, '') || p.code.toUpperCase() === raw) return p;
        if (raw.indexOf('SUP') === 0 && raw.replace(/[^0-9]/g, '') === ps.replace(/[^0-9]/g, '')) return p;
      }
      return null;
    },
    earnings: function (p) {
      var av = 0, pend = 0, n = 0;
      (p.referrals || []).forEach(function (r) {
        if (r.status === 'canceled') return;
        n++;
        if (r.status === 'returned') av += REWARD; else pend += REWARD;
      });
      return { available: av, pending: pend, travelers: n, total: av + pend };
    },
    newPartner: function (name, phone) {
      var s = OM.state(), code;
      do { code = 'OM' + String(Math.floor(1000 + Math.random() * 9000)); } while (s.partners[code]);
      var p = {
        code: code, sup: 'SUP-' + code.slice(2) + '-26', name: name, phone: phone,
        since: today(), status: 'active',
        store: { name: 'متجر ' + first(name) + ' للعمرة', desc: 'برامج عمرة مختارة من شركات مرخّصة، بأسعار واضحة وفنادق قريبة من الحرم.', color: 'green' },
        programs: progs().map(function (x) { return x.id; }),
        referrals: []
      };
      s.partners[code] = p; s.current = code; OM.save(s);
      return p;
    },
    book: function (partnerCode, programId, cust, people) {
      var s = OM.state();
      var num = 'OMR-' + String(Math.floor(100000 + Math.random() * 899999));
      var b = { num: num, partner: partnerCode || '', prog: programId, name: cust.name, phone: cust.phone, people: people || 1, date: today(), status: 'booked' };
      s.bookings.unshift(b);
      if (partnerCode && s.partners[partnerCode]) {
        s.partners[partnerCode].referrals = s.partners[partnerCode].referrals || [];
        s.partners[partnerCode].referrals.unshift({ id: num, name: cust.name, program: programId, date: today(), status: 'booked', ref: num });
      }
      OM.save(s);
      return b;
    },
    findBooking: function (ref, phone) {
      var s = OM.state();
      var r = String(ref || '').toUpperCase().replace(/\s+/g, '');
      var ph = String(phone || '').replace(/\D/g, '');
      for (var i = 0; i < s.bookings.length; i++) {
        var b = s.bookings[i];
        if (String(b.num).toUpperCase() === r && String(b.phone).replace(/\D/g, '') === ph) return b;
      }
      return null;
    },
    storeUrl: function (p, role) { return 'store.html?p=' + p.code + '&as=' + (role || OM.role()); },
    verifyUrl: function (p) { return 'verify.html?code=' + p.sup; },
    role: function () {
      var q = new URLSearchParams(location.search).get('as');
      if (q === 'partner' || q === 'buyer') { try { localStorage.setItem(RKEY, q); } catch (e) {} return q; }
      var r = null; try { r = localStorage.getItem(RKEY); } catch (e) {}
      return (r === 'buyer' || r === 'partner') ? r : 'partner';
    },
    setRole: function (r) { try { localStorage.setItem(RKEY, r); } catch (e) {} },
    toast: function (msg) {
      var t = document.getElementById('toast');
      if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('on');
      clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
    }
  };

  function statusPill(k) {
    var m = STATUS[k] || STATUS.booked;
    return '<span class="status"><i></i>' + m.label + '</span>';
  }
  OM.statusPill = statusPill;

  /* ---------- role chrome (one fixed switcher) ---------- */
  function initRoles() {
    var box = document.getElementById('roles');
    if (!box) return;
    var role = OM.role();
    function paint() {
      Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
        b.classList.toggle('on', b.getAttribute('data-r') === role);
      });
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      var r = b.getAttribute('data-r');
      if (r === role) return;
      role = r; OM.setRole(r); paint();
      var page = document.body.getAttribute('data-page');
      var me = OM.me();
      var code = new URLSearchParams(location.search).get('p') || (me ? me.code : 'OM4417');
      if (page === 'store' && window.__renderStore) { window.__renderStore(r); }
      else if (r === 'buyer') { location.href = 'store.html?p=' + code + '&as=buyer'; }
      else { location.href = 'store.html?p=' + code + '&as=partner'; }
    });
    paint();
  }

  /* ================= HOME ================= */
  function initHome() {
    var note = document.getElementById('homeNote');
    var me = OM.me();
    if (note && me) {
      note.classList.remove('hide');
      document.getElementById('hnName').textContent = first(me.name);
    }
  }

  /* ================= JOIN (3 steps) ================= */
  function initJoin() {
    var root = document.getElementById('joinRoot');
    if (!root) return;
    var me0 = OM.me();
    var step = me0 ? 3 : 1;
    var chosen = me0 ? (me0.programs || []).slice() : progs().map(function (p) { return p.id; });

    function rail(active) {
      var labels = ['سجّل', 'اختار برامجك', 'شارك واكسب'];
      var h = '<div class="rail">';
      for (var i = 1; i <= 3; i++) {
        h += '<div class="dot' + (i <= active ? ' on' : '') + '"><b>' + (i < active ? '✓' : i) + '</b><span>' + labels[i - 1] + '</span></div>';
        if (i < 3) h += '<div class="ln"></div>';
      }
      return h + '</div>';
    }

    function paint() {
      var p = OM.me();
      var html = rail(step);

      if (step === 1) {
        html += '<section class="step"><div class="step-h"><b>1</b><div><h2>سجّل</h2>' +
          '<div class="hint">اسمك ورقم موبايلك، وهتاخد رقم اعتماد فورًا.</div></div></div>' +
          '<div class="card"><div class="row2">' +
          '<div class="f"><label for="jName">الاسم بالكامل</label><input id="jName" placeholder="مثال: محمد رشدي" autocomplete="name"></div>' +
          '<div class="f"><label for="jPhone">رقم الموبايل</label><input id="jPhone" inputmode="numeric" placeholder="01xxxxxxxxx" autocomplete="tel"></div>' +
          '</div><div class="err" id="jErr"></div>' +
          '<div class="act"><button class="btn btn-primary" id="jNext">كمّل</button></div></div></section>';
      }

      if (step === 2) {
        html += '<section class="step"><div class="step-h"><b>2</b><div><h2>اختار برامجك</h2>' +
          '<div class="hint">البرامج اللي هتظهر في متجرك، وتقدر تغيّرها في أي وقت.</div></div></div>' +
          '<div class="plist" id="jList">' + progs().map(function (x) {
            var on = chosen.indexOf(x.id) > -1;
            return '<div class="prog' + (on ? ' on' : '') + '" data-id="' + x.id + '">' +
              '<div class="prog-top"><div style="display:grid;gap:8px">' +
              '<div class="co">' + esc(x.company) + '<span class="lic">ترخيص ' + x.license + '</span>' +
              '<span class="vf">موثّق</span></div>' +
              '<h3>' + esc(x.title) + '</h3></div>' +
              '<span class="chk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg></span></div>' +
              '<div class="meta"><span>' + x.makkah + ' ليلة بمكة</span><span>' + x.madinah + ' ليالٍ بالمدينة</span><span>' + x.distance + ' من الحرم</span></div>' +
              '<div class="foot"><div class="price">' + fmt(x.price) + ' ج<small>للفرد · ' + x.room + '</small></div></div>' +
              '</div>';
          }).join('') + '</div>' +
          '<div class="act"><button class="btn btn-primary" id="jSave">كمّل</button></div></section>';
      }

      if (step === 3) {
        html += '<section class="step"><div class="step-h"><b>3</b><div><h2>شارك متجرك واكسب</h2>' +
          '<div class="hint">كل حجز يجي من متجرك بيجيبلك 500 ج بعد سفر المعتمر.</div></div></div>';
        if (!p) {
          html += '<div class="card" style="color:var(--muted);font-size:15px">لسه محتاج تسجّل الأول عشان يبقى عندك متجر.</div>';
        } else {
          var url = 'https://rushd-brand.github.io/roshdy-studio/omrety-ambassadors/' + OM.storeUrl(p, 'buyer');
          var e = OM.earnings(p);
          html += '<div class="card">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px">' +
            '<div><b style="font-family:var(--f-head);font-size:18px">' + esc(p.name) + '</b>' +
            '<div style="font-size:13.5px;color:var(--muted);direction:ltr;unicode-bidi:isolate;text-align:right">' + p.sup + ' · ' + p.code + '</div></div>' +
            '<span class="status" style="white-space:nowrap"><i></i> معتمد · سارٍ</span></div>' +
            '<div class="f"><label>لينك متجرك للعملاء</label>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap"><input id="jLink" value="' + esc(url) + '" readonly style="direction:ltr;text-align:left;flex:1;min-width:200px">' +
            '<button class="btn btn-line" id="jCopy" type="button">انسخ</button></div></div>' +
            '<div class="sum"><div><span>مسافرين من متجرك</span><b>' + e.travelers + '</b></div>' +
            '<div><span>مكافآت متاحة للسحب</span><b>' + fmt(e.available) + ' ج</b></div>' +
            '<div><span>قيد الاحتساب</span><b>' + fmt(e.pending) + ' ج</b></div></div>' +
            '<div class="act"><a class="btn btn-primary" href="' + OM.storeUrl(p, 'partner') + '">افتح متجري</a></div>' +
            '<div style="margin-top:14px;font-size:13.5px;color:var(--muted)">بطاقتك: <a href="' + OM.verifyUrl(p) + '" style="color:var(--green);font-weight:700;text-decoration:none">' + p.sup + '</a> — أي حد يقدر يتحقق منها.</div>' +
            '</div>';
        }
        html += '</section>';
      }

      root.innerHTML = html;
      bind();
    }

    function bind() {
      var n = document.getElementById('jNext');
      if (n) n.addEventListener('click', function () {
        var name = (document.getElementById('jName').value || '').trim();
        var phone = (document.getElementById('jPhone').value || '').replace(/\s+/g, '');
        var err = document.getElementById('jErr');
        if (name.length < 3) { err.textContent = 'اكتب اسمك بالكامل.'; err.classList.add('on'); return; }
        if (!/^01[0-9]{9}$/.test(phone)) { err.textContent = 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01.'; err.classList.add('on'); return; }
        err.classList.remove('on');
        OM.newPartner(name, phone);
        chosen = progs().map(function (x) { return x.id; });
        step = 2; paint(); window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      var list = document.getElementById('jList');
      if (list) list.addEventListener('click', function (ev) {
        var card = ev.target.closest ? ev.target.closest('.prog') : null;
        if (!card) return;
        var id = card.getAttribute('data-id'), i = chosen.indexOf(id);
        if (i > -1) { if (chosen.length === 1) { OM.toast('لازم برنامج واحد على الأقل'); return; } chosen.splice(i, 1); card.classList.remove('on'); }
        else { chosen.push(id); card.classList.add('on'); }
      });

      var sv = document.getElementById('jSave');
      if (sv) sv.addEventListener('click', function () {
        var s2 = OM.state(), me2 = s2.partners[s2.current];
        me2.programs = chosen.slice();
        OM.save(s2);
        step = 3; paint(); window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      var cp = document.getElementById('jCopy');
      if (cp) cp.addEventListener('click', function () {
        var inp = document.getElementById('jLink');
        inp.select();
        try { document.execCommand('copy'); OM.toast('اتنسخ اللينك'); } catch (e) { OM.toast('انسخ اللينك من الخانة'); }
      });
    }

    paint();
  }

  /* ================= STORE (two roles, same data) ================= */
  function initStore() {
    var root = document.getElementById('storeRoot');
    if (!root) return;
    var qs = new URLSearchParams(location.search);
    var me = OM.me();
    var code = (qs.get('p') || (me ? me.code : 'OM4417')).toUpperCase();
    var p = OM.byCode(code) || OM.byCode('OM4417');
    var st = p.store || { name: 'متجر ' + first(p.name) + ' للعمرة', desc: '', color: 'green' };

    function ids() { return (p.programs && p.programs.length) ? p.programs : []; }
    function inStore() { var a = ids(); return progs().filter(function (x) { return a.indexOf(x.id) > -1; }); }
    function rest() { var a = ids(); return progs().filter(function (x) { return a.indexOf(x.id) < 0; }); }

    function hero(role) {
      return '<div class="store-hero c-' + (st.color || 'green') + '">' +
        '<span class="badge"><i></i> ' + (role === 'partner' ? 'واجهة الشريك — اللي بتشوفه أنت' : 'مشرف سياحي معتمد من عُمرتي') + '</span>' +
        '<h1>' + esc(st.name) + '</h1>' +
        (st.desc ? '<p>' + esc(st.desc) + '</p>' : '') +
        '</div>';
    }
    function idcard() {
      return '<div class="idcard" style="margin-top:18px">' +
        '<div class="top"><div class="av">' + esc(first(p.name).charAt(0)) + '</div>' +
        '<div><div class="nm">' + esc(p.name) + '</div><div class="rl">مشرف سياحي معتمد من عُمرتي</div></div>' +
        '<span class="st" style="margin-inline-start:auto"><i></i> معتمد · سارٍ</span></div>' +
        '<div class="grid"><div><span>رقم الاعتماد</span><b>' + p.sup + '</b></div>' +
        '<div><span>كود الشريك</span><b>' + p.code + '</b></div>' +
        '<div><span>تاريخ الاعتماد</span><b style="direction:rtl">' + arDate(p.since) + '</b></div></div>' +
        '</div>';
    }
    function progCard(x, action) {
      return '<div class="prog" style="cursor:default">' +
        '<div class="co">' + esc(x.company) + '<span class="lic">ترخيص ' + x.license + '</span><span class="vf">موثّق</span></div>' +
        '<h3>' + esc(x.title) + '</h3>' +
        '<div class="meta"><span>' + x.makkah + ' ليلة بمكة</span><span>' + x.madinah + ' ليالٍ بالمدينة</span><span>بُعد الفندق ' + x.distance + '</span><span>' + x.start + '</span></div>' +
        '<div class="foot"><div class="price">' + fmt(x.price) + ' ج<small>للفرد · ' + x.room + ' · سعر مؤكّد ' + x.confirmed + '</small></div>' + action + '</div>' +
        '</div>';
    }

    function renderPartner() {
      var e = OM.earnings(p);
      var refs = (p.referrals || []);
      var url = 'https://rushd-brand.github.io/roshdy-studio/omrety-ambassadors/' + OM.storeUrl(p, 'buyer');
      var h = hero('partner') + idcard();

      h += '<div class="stats">' +
        '<div class="stat"><span>مسافرين</span><b>' + e.travelers + '</b></div>' +
        '<div class="stat"><span>متاح للسحب</span><b>' + fmt(e.available) + ' ج</b></div>' +
        '<div class="stat"><span>قيد الاحتساب</span><b>' + fmt(e.pending) + ' ج</b></div>' +
        '<div class="stat"><span>الإجمالي</span><b>' + fmt(e.total) + ' ج</b></div>' +
        '</div>';

      h += '<div class="card" style="margin-top:14px">' +
        '<div class="f" style="margin-bottom:0"><label>لينك متجرك للعملاء</label>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><input id="sLink" value="' + esc(url) + '" readonly style="direction:ltr;text-align:left;flex:1;min-width:200px">' +
        '<button class="btn btn-line" id="sCopy" type="button">انسخ</button>' +
        '<a class="btn btn-line" href="settings.html">تعديل المتجر</a></div></div>' +
        '</div>';

      h += '<div class="sec-h"><h2>برامجي</h2><span>' + inStore().length + ' برنامج ظاهر للعملاء</span></div>';
      h += inStore().length ? '<div class="plist">' + inStore().map(function (x) {
        return progCard(x, '<button class="btn btn-line btn-sm" data-rm="' + x.id + '">شيل</button>');
      }).join('') + '</div>' : '<div class="card" style="color:var(--muted);font-size:15px">مفيش برامج في متجرك. ضيف من كتالوج عُمرتي تحت.</div>';

      var r = rest();
      if (r.length) {
        h += '<div class="sec-h"><h2>كتالوج عُمرتي</h2><span>' + r.length + ' برنامج متاح للإضافة</span></div>';
        h += '<div class="cat">' + r.map(function (x) {
          return '<div class="cat-row"><div class="t"><b>' + esc(x.title) + '</b>' +
            '<span>' + esc(x.company) + ' · ترخيص ' + x.license + ' · ' + x.distance + ' من الحرم</span></div>' +
            '<b class="p">' + fmt(x.price) + ' ج</b>' +
            '<button class="btn btn-primary btn-sm" data-add="' + x.id + '">ضيف</button></div>';
        }).join('') + '</div>';
      }

      h += '<div class="sec-h"><h2>الإحالات</h2><span>' + refs.length + ' حجز</span></div>';
      h += refs.length ? '<div class="refs">' + refs.map(function (r2) {
        var pr = prog(r2.program);
        var m = STATUS[r2.status] || STATUS.booked;
        return '<div class="ref-row"><div class="who"><b>' + esc(r2.name) + '</b>' +
          '<span>' + (pr ? esc(pr.title) : '—') + ' · ' + arDate(r2.date) + (r2.ref ? ' · ' + r2.ref : '') + '</span></div>' +
          statusPill(r2.status) +
          '<b class="amt">' + (r2.status === 'canceled' ? '—' : fmt(REWARD) + ' ج') + '</b></div>';
      }).join('') + '</div>' : '<div class="card" style="color:var(--muted);font-size:15px">مفيش إحالات لسه. بدّل لواجهة المشتري واحجز من متجرك وهتلاقي الحجز هنا.</div>';

      h += '<div class="card" style="margin-top:22px;font-size:13.5px;color:var(--muted)">' +
        'المكافأة 500 ج على كل معتمر بعد رجوعه · أقل سحب 500 ج · الدعم 01029006500</div>';

      root.innerHTML = h;
      var cp = document.getElementById('sCopy');
      if (cp) cp.addEventListener('click', function () {
        var i = document.getElementById('sLink'); i.select();
        try { document.execCommand('copy'); OM.toast('اتنسخ اللينك'); } catch (err) { OM.toast('انسخ اللينك من الخانة'); }
      });
    }

    function renderBuyer() {
      var list = inStore();
      var h = hero('buyer') + idcard();
      h += '<div class="sec-h"><h2>البرامج المتاحة</h2><span>' + list.length + ' برامج</span></div>';
      h += list.length ? '<div class="plist">' + list.map(function (x) {
        return progCard(x, '<a class="btn btn-primary btn-sm" href="book.html?p=' + p.code + '&prog=' + x.id + '&as=buyer">احجز</a>');
      }).join('') + '</div>' : '<div class="card" style="color:var(--muted);font-size:15px">مفيش برامج معروضة حاليًا.</div>';
      h += '<div class="card" style="margin-top:22px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
        '<div style="font-size:14px;color:var(--muted)">رسوم الحجز 1,000 ج تُخصم من إجمالي الرحلة · الدعم 01029006500</div>' +
        '<a class="btn btn-line" href="' + OM.verifyUrl(p) + '">تحقق من المشرف</a>' +
        '</div>';
      root.innerHTML = h;
    }

    function render(role) {
      var fresh = OM.byCode(code);
      if (fresh) { p = fresh; st = p.store || st; }
      if (role === 'buyer') renderBuyer(); else renderPartner();
      var fv = document.getElementById('footVerify');
      if (fv) fv.setAttribute('href', OM.verifyUrl(p));
      document.title = st.name + ' | عُمرتي';
    }
    window.__renderStore = render;

    root.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-add],[data-rm]') : null;
      if (!t) return;
      var add = t.getAttribute('data-add'), rm = t.getAttribute('data-rm');
      var s = OM.state();
      var pp = s.partners[p.code];
      if (!pp) return;
      if (add) {
        pp.programs = pp.programs || [];
        if (pp.programs.indexOf(add) < 0) pp.programs.push(add);
        OM.save(s); OM.toast('اتضاف لمتجرك'); render('partner');
      } else if (rm) {
        if ((pp.programs || []).length <= 1) { OM.toast('سيب برنامج واحد على الأقل'); return; }
        pp.programs = pp.programs.filter(function (x) { return x !== rm; });
        OM.save(s); OM.toast('اتشال من متجرك'); render('partner');
      }
    });

    render(OM.role());
  }

  /* ================= BOOK (3 steps) ================= */
  function initBook() {
    var root = document.getElementById('bookRoot');
    if (!root) return;
    var qs = new URLSearchParams(location.search);
    var me = OM.me();
    var code = (qs.get('p') || (me ? me.code : 'OM4417')).toUpperCase();
    var p = OM.byCode(code) || OM.byCode('OM4417');
    var ids = (p.programs && p.programs.length) ? p.programs : progs().map(function (x) { return x.id; });
    var list = progs().filter(function (x) { return ids.indexOf(x.id) > -1; });
    var sel = qs.get('prog') && prog(qs.get('prog')) ? qs.get('prog') : (list[0] ? list[0].id : null);
    var cust = { name: '', phone: '' }, people = 1;

    function rail(active) {
      var labels = ['شوف البرامج', 'احجز وادفع', 'تابع حجزك'];
      var h = '<div class="rail">';
      for (var i = 1; i <= 3; i++) {
        h += '<div class="dot' + (i <= active ? ' on' : '') + '"><b>' + (i < active ? '✓' : i) + '</b><span>' + labels[i - 1] + '</span></div>';
        if (i < 3) h += '<div class="ln"></div>';
      }
      return h + '</div>';
    }

    function paint(step, booking) {
      var html = rail(step);
      if (step === 1) {
        html += '<section class="step"><div class="step-h"><b>1</b><div><h2>شوف البرامج</h2>' +
          '<div class="hint">اختار البرنامج من متجر ' + esc(p.store ? p.store.name : 'الشريك') + '.</div></div></div>' +
          '<div class="plist" id="bList">' + list.map(function (x) {
            return '<div class="prog' + (x.id === sel ? ' sel' : '') + '" data-id="' + x.id + '">' +
              '<div class="prog-top"><div style="display:grid;gap:8px">' +
              '<div class="co">' + esc(x.company) + '<span class="lic">ترخيص ' + x.license + '</span><span class="vf">موثّق</span></div>' +
              '<h3>' + esc(x.title) + '</h3></div><span class="chk" style="border-radius:50%"></span></div>' +
              '<div class="meta"><span>' + x.makkah + ' ليلة بمكة</span><span>' + x.madinah + ' ليالٍ بالمدينة</span><span>' + x.distance + ' من الحرم</span></div>' +
              '<div class="foot"><div class="price">' + fmt(x.price) + ' ج<small>للفرد · ' + x.room + ' · سعر مؤكّد ' + x.confirmed + '</small></div></div>' +
              '</div>';
          }).join('') + '</div>' +
          '<div class="act"><button class="btn btn-primary" id="bNext1">كمّل</button></div></section>';
      } else if (step === 2) {
        var pr = prog(sel);
        html += '<section class="step"><div class="step-h"><b>2</b><div><h2>احجز وادفع رسوم الحجز</h2>' +
          '<div class="hint">1,000 ج رسوم حجز تُخصم من إجمالي الرحلة.</div></div></div>' +
          '<div class="card">' +
          '<div class="row2"><div class="f"><label for="bName">اسم المعتمر بالكامل</label><input id="bName" value="' + esc(cust.name) + '" placeholder="الاسم كما في البطاقة"></div>' +
          '<div class="f"><label for="bPhone">رقم الموبايل</label><input id="bPhone" value="' + esc(cust.phone) + '" inputmode="numeric" placeholder="01xxxxxxxxx"></div></div>' +
          '<div class="f"><label for="bPeople">عدد المعتمرين</label><input id="bPeople" type="number" min="1" max="10" value="' + people + '" inputmode="numeric"></div>' +
          '<div class="err" id="bErr"></div>' +
          '<div class="sum"><div><span>البرنامج</span><b style="max-width:60%;text-align:left">' + esc(pr.title) + '</b></div>' +
          '<div><span>الشركة</span><b>' + esc(pr.company) + ' · ترخيص ' + pr.license + '</b></div>' +
          '<div><span>سعر الفرد</span><b>' + fmt(pr.price) + ' ج</b></div>' +
          '<div class="big-row"><span>المطلوب الآن (رسوم الحجز)</span><b>' + fmt(FEE) + ' ج</b></div></div>' +
          '<div class="act"><button class="btn btn-primary" id="bPay">ادفع 1,000 ج</button></div>' +
          '<div style="margin-top:12px;font-size:12.5px;color:var(--muted)">نسخة تصورية: مفيش تحصيل فعلي، والدفع هنا شكلي بس.</div>' +
          '</div></section>';
      } else {
        html += '<section class="step"><div class="step-h"><b>3</b><div><h2>تابع حجزك</h2>' +
          '<div class="hint">احفظ رقم الحجز، وتقدر تتابع حالته في أي وقت.</div></div></div>' +
          '<div class="card done">' +
          '<div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg></div>' +
          '<h2>تم تسجيل حجزك</h2>' +
          '<div class="ref">' + booking.num + '</div>' +
          '<p class="sub">' + esc(booking.name) + ' · ' + esc(prog(booking.prog).title) + '<br>' +
          'الشركة هتتواصل معاك على ' + esc(booking.phone) + ' خلال 24 ساعة.</p>' +
          '<div class="act" style="justify-content:center"><a class="btn btn-primary" href="account.html?ref=' + booking.num + '&ph=' + encodeURIComponent(booking.phone) + '">اعرض حجزي</a></div>' +
          '</div></section>';
      }
      root.innerHTML = html;
      bind(step, booking);
    }

    function bind(step, booking) {
      if (step === 1) {
        var l = document.getElementById('bList');
        if (l) l.addEventListener('click', function (ev) {
          var c = ev.target.closest ? ev.target.closest('.prog') : null; if (!c) return;
          sel = c.getAttribute('data-id');
          Array.prototype.forEach.call(l.querySelectorAll('.prog'), function (x) { x.classList.toggle('sel', x === c); });
        });
        var n = document.getElementById('bNext1');
        if (n) n.addEventListener('click', function () { if (!sel) { OM.toast('اختار برنامج'); return; } paint(2); });
      }
      if (step === 2) {
        var pay = document.getElementById('bPay');
        if (pay) pay.addEventListener('click', function () {
          cust.name = (document.getElementById('bName').value || '').trim();
          cust.phone = (document.getElementById('bPhone').value || '').replace(/\s+/g, '');
          people = parseInt(document.getElementById('bPeople').value, 10) || 1;
          var err = document.getElementById('bErr');
          if (cust.name.length < 3) { err.textContent = 'اكتب اسم المعتمر بالكامل.'; err.classList.add('on'); return; }
          if (!/^01[0-9]{9}$/.test(cust.phone)) { err.textContent = 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01.'; err.classList.add('on'); return; }
          err.classList.remove('on');
          var b = OM.book(p.code, sel, cust, people);
          paint(3, b);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }

    paint(1);
  }

  /* ================= VERIFY ================= */
  function initVerify() {
    var root = document.getElementById('vOut');
    if (!root) return;
    var qs = new URLSearchParams(location.search);
    var out = document.getElementById('vOut');
    var inp = document.getElementById('vCode');

    function show(q) {
      var p = OM.bySup(q);
      if (!p) {
        out.innerHTML = '<div class="card" style="border-color:rgba(138,43,30,.28)"><b style="color:#8A2B1E">مفيش مشرف بالرقم ده</b>' +
          '<p style="margin-top:6px;color:var(--muted);font-size:14.5px">اتأكد من رقم الاعتماد (مثال: SUP-9961-26) أو كود الشريك (مثال: OM9961).</p></div>';
        return;
      }
      var e = OM.earnings(p);
      out.innerHTML = '<div class="idcard"><div class="top"><div class="av">' + esc(first(p.name).charAt(0)) + '</div>' +
        '<div><div class="nm">' + esc(p.name) + '</div><div class="rl">مشرف سياحي معتمد من عُمرتي</div></div>' +
        '<span class="st" style="margin-inline-start:auto"><i></i> ' + (p.status === 'active' ? 'معتمد · سارٍ' : 'موقوف') + '</span></div>' +
        '<div class="grid"><div><span>رقم الاعتماد</span><b>' + p.sup + '</b></div>' +
        '<div><span>كود الشريك</span><b>' + p.code + '</b></div>' +
        '<div><span>تاريخ الاعتماد</span><b style="direction:rtl">' + arDate(p.since) + '</b></div></div></div>' +
        '<div class="card" style="margin-top:14px">' +
        '<div class="vrow"><span>الحالة</span><b class="ar" style="color:var(--green)">معتمد وسارٍ</b></div>' +
        '<div class="vrow"><span>الجهة</span><b class="ar">عُمرتي — منصة عمرة</b></div>' +
        '<div class="vrow"><span>مسافرين من متجره</span><b>' + e.travelers + '</b></div>' +
        '</div>' +
        '<div class="act"><a class="btn btn-primary" href="' + OM.storeUrl(p, 'buyer') + '">شوف متجره</a>' +
        '<a class="btn btn-line" href="tel:01029006500">اتصل بعُمرتي</a></div>';
    }

    document.getElementById('vForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (inp.value || '').trim();
      if (!q) { inp.focus(); return; }
      show(q);
      try { history.replaceState(null, '', 'verify.html?code=' + encodeURIComponent(q)); } catch (err) {}
    });

    var c = qs.get('code');
    if (c) { inp.value = c; show(c); }
  }

  /* ================= ACCOUNT ================= */
  function initAccount() {
    var root = document.getElementById('acctOut');
    if (!root) return;
    var qs = new URLSearchParams(location.search);
    var out = document.getElementById('acctOut');

    function show(ref, phone) {
      var b = OM.findBooking(ref, phone);
      if (!b) {
        out.innerHTML = '<div class="card"><b style="color:#8A2B1E">مفيش حجز بالبيانات دي</b>' +
          '<p style="margin-top:6px;color:var(--muted);font-size:14.5px">اتأكد من رقم الحجز ورقم الموبايل اللي حجزت بيه.</p></div>';
        return;
      }
      var pr = prog(b.prog);
      var step = (STATUS[b.status] || STATUS.booked).step;
      var steps = ['اتحجز', 'الشركة أكدت', 'سافر', 'رجع'];
      out.innerHTML = '<div class="card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">' +
        '<div><div style="font-size:12.5px;color:var(--muted)">رقم الحجز</div>' +
        '<b style="font-family:var(--f-head);font-size:22px;color:var(--green);direction:ltr;unicode-bidi:isolate">' + b.num + '</b></div>' +
        statusPill(b.status) + '</div>' +
        '<div class="sum" style="margin-top:18px">' +
        '<div><span>البرنامج</span><b style="max-width:62%;text-align:left">' + esc(pr.title) + '</b></div>' +
        '<div><span>الشركة</span><b>' + esc(pr.company) + ' · ترخيص ' + pr.license + '</b></div>' +
        '<div><span>المعتمر</span><b class="ar">' + esc(b.name) + (b.people > 1 ? ' (+' + (b.people - 1) + ')' : '') + '</b></div>' +
        '<div><span>تاريخ الحجز</span><b class="ar">' + arDate(b.date) + '</b></div>' +
        '<div><span>رسوم الحجز المدفوعة</span><b>' + fmt(FEE) + ' ج</b></div>' +
        '</div>' +
        '<div class="track">' + steps.map(function (s, i) {
          return '<div class="t' + (i < step ? ' on' : '') + '"><b>' + (i < step ? '✓' : i + 1) + '</b><span>' + s + '</span></div>';
        }).join('') + '</div>' +
        '<div class="act"><a class="btn btn-line" href="tel:01029006500">الدعم 01029006500</a>' +
        (b.partner && OM.byCode(b.partner) ? '<a class="btn btn-line" href="' + OM.storeUrl(OM.byCode(b.partner), 'buyer') + '">متجر الشريك</a>' : '') +
        '</div></div>';
    }

    document.getElementById('aForm').addEventListener('submit', function (e) {
      e.preventDefault();
      show(document.getElementById('aRef').value, document.getElementById('aPhone').value);
    });
    var r = qs.get('ref'), ph = qs.get('ph');
    if (r) { document.getElementById('aRef').value = r; document.getElementById('aPhone').value = ph || ''; if (ph) show(r, ph); }
  }

  /* ================= SETTINGS ================= */
  function initSettings() {
    var root = document.getElementById('setRoot');
    if (!root) return;
    var p = OM.me();
    if (!p) { root.innerHTML = '<div class="card"><b>محتاج حساب الأول.</b><p style="margin-top:8px"><a href="join.html" style="color:var(--green);font-weight:700">سجّل من هنا</a></p></div>'; return; }
    var st = p.store || { name: 'متجر ' + first(p.name) + ' للعمرة', desc: '', color: 'green' };
    root.innerHTML = '<div class="card">' +
      '<div class="f"><label for="sName">اسم المتجر</label><input id="sName" value="' + esc(st.name) + '" maxlength="40"></div>' +
      '<div class="f"><label for="sDesc">وصف قصير</label><textarea id="sDesc" maxlength="120">' + esc(st.desc) + '</textarea><div class="note">سطر أو سطرين يظهر تحت اسم المتجر.</div></div>' +
      '<div class="f"><label>لون المتجر</label><div class="swatches" id="sColors">' +
      ['green', 'sand', 'deep'].map(function (c) { return '<div class="sw c-' + c + (st.color === c ? ' on' : '') + '" data-c="' + c + '"></div>'; }).join('') +
      '</div></div>' +
      '<div class="act"><button class="btn btn-primary" id="sSave">حفظ</button>' +
      '<a class="btn btn-line" href="' + OM.storeUrl(p, 'partner') + '">شوف متجري</a></div>' +
      '</div>';

    var color = st.color || 'green';
    document.getElementById('sColors').addEventListener('click', function (e) {
      var s = e.target.closest ? e.target.closest('.sw') : null; if (!s) return;
      color = s.getAttribute('data-c');
      Array.prototype.forEach.call(this.querySelectorAll('.sw'), function (x) { x.classList.toggle('on', x === s); });
    });
    document.getElementById('sSave').addEventListener('click', function () {
      var s2 = OM.state();
      var pp = s2.partners[s2.current];
      pp.store = { name: (document.getElementById('sName').value || '').trim() || pp.store.name, desc: (document.getElementById('sDesc').value || '').trim(), color: color };
      OM.save(s2);
      OM.toast('اتحفظ');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var y = document.getElementById('yr'); if (y) y.textContent = '2026';
    initRoles(); initHome(); initJoin(); initStore(); initBook(); initVerify(); initAccount(); initSettings();
  });
})();
