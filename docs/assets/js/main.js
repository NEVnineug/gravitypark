/* Gravity Park — core interactions. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Form endpoint ----------
     On the production domain the forms post to the existing backend (/api/feedback,
     same payload as the original site). Elsewhere (preview hosting) submissions are
     kept in a demo mode so the UX can be tested end-to-end. */
  var FORM_ENDPOINT = /(^|\.)gravitypark\.com\.ua$/.test(location.hostname) ? '/api/feedback' : null;

  /* ---------- Header ---------- */
  var header = $('[data-header]');
  var lastY = window.scrollY;
  var mbar = $('[data-mbar]');
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      var menuOpen = header.classList.contains('menu-open');
      header.classList.toggle('is-hidden', !menuOpen && y > 500 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove('is-hidden');
    }
    if (mbar) mbar.classList.toggle('is-visible', y > 420);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Dropdown ---------- */
  $$('[data-dropdown]').forEach(function (dd) {
    var btn = $('button', dd);
    var timer;
    function set(open) { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('is-open')); });
    dd.addEventListener('mouseenter', function () { clearTimeout(timer); set(true); });
    dd.addEventListener('mouseleave', function () { timer = setTimeout(function () { set(false); }, 180); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
  });

  /* ---------- Mobile menu ---------- */
  var burger = $('[data-burger]');
  var menu = $('[data-mobile-menu]');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    header.classList.toggle('menu-open', open);
    header.classList.remove('is-hidden');
    body.classList.toggle('is-locked', open);
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1200) setMenu(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Tabs (ARIA) ---------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var tabs = $$('[role="tab"]', wrap).filter(function (t) { return t.closest('[data-tabs]') === wrap; });
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key; var n = null;
        if (k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- Phone mask & validation ---------- */
  function digits(v) { return (v || '').replace(/\D/g, ''); }
  function formatPhone(v) {
    var d = digits(v);
    if (d.indexOf('380') === 0) d = d.slice(3);
    else if (d.indexOf('80') === 0 && d.length > 9) d = d.slice(2);
    else if (d.indexOf('0') === 0) d = d.slice(1);
    d = d.slice(0, 9);
    var out = '+380';
    if (d.length) out += ' ' + d.slice(0, 2);
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += ' ' + d.slice(5, 7);
    if (d.length > 7) out += ' ' + d.slice(7, 9);
    return out;
  }
  function phoneValid(v) { return /^\+380\d{9}$/.test('+' + digits(v)); }
  $$('[data-phone]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+380 '; });
    inp.addEventListener('blur', function () { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', function () {
      var atEnd = inp.selectionStart === inp.value.length;
      inp.value = formatPhone(inp.value);
      if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
      var f = inp.closest('.field'); if (f && f.classList.contains('is-invalid') && phoneValid(inp.value)) f.classList.remove('is-invalid');
    });
  });
  function validateField(field) {
    var inp = $('input', field); if (!inp) return true;
    var ok = true; var v = inp.value.trim();
    if (inp.hasAttribute('data-phone')) ok = phoneValid(v);
    else if (inp.type === 'email') ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    else if (inp.name === 'name') ok = v.length >= 2;
    field.classList.toggle('is-invalid', !ok);
    inp.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  $$('.field').forEach(function (f) {
    var inp = $('input', f); if (!inp) return;
    inp.addEventListener('blur', function () { if (inp.value) validateField(f); });
    inp.addEventListener('input', function () { if (f.classList.contains('is-invalid')) validateField(f); });
  });

  /* ---------- Submit ---------- */
  function track(event, data) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: event }, data || {})); } catch (e) { /* noop */ }
  }
  function submitLead(payload) {
    var full = Object.assign({ page: location.pathname }, payload);
    if (!FORM_ENDPOINT) {
      // Preview hosting: no backend. Store locally so the flow can be verified.
      try {
        var list = JSON.parse(localStorage.getItem('gp_leads') || '[]');
        list.push(Object.assign({ at: new Date().toISOString() }, full));
        localStorage.setItem('gp_leads', JSON.stringify(list.slice(-20)));
      } catch (e) { /* storage unavailable */ }
      return new Promise(function (res) { setTimeout(res, 600); });
    }
    var token = document.querySelector('meta[name="csrf-token"]');
    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json', Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, token ? { 'X-CSRF-TOKEN': token.content } : {}),
      body: JSON.stringify({ name: full.name, phone: digits(full.phone), email: full.email || '', comment: [full.subject, full.details].filter(Boolean).join(' | ') })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      if (window.custom_crm && window.custom_crm.feedback) {
        window.custom_crm.feedback('+' + digits(full.phone), { name: full.name || null, email: full.email || null });
      }
    });
  }
  window.GPsubmitLead = submitLead;

  function handleForm(form, extra) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = $$('.field', form);
      var ok = fields.map(validateField).every(Boolean);
      if (!ok) { var bad = $('.field.is-invalid input', form); if (bad) bad.focus(); return; }
      var fd = new FormData(form);
      var payload = { name: (fd.get('name') || '').trim(), phone: fd.get('phone'), email: fd.get('email') || '', subject: fd.get('subject') || '' };
      if (extra) Object.assign(payload, extra());
      var btn = $('button[type="submit"]', form);
      var status = $('.form__status', form);
      btn.classList.add('is-loading'); btn.disabled = true;
      status.className = 'form__status'; status.textContent = '';
      submitLead(payload).then(function () {
        track('lead_submit', { form_subject: payload.subject });
        var wrap = form.closest('[data-form-wrap]');
        wrap.classList.add('is-sent');
        var s = $('.form-success', wrap); if (s) s.focus();
        form.reset();
      }).catch(function () {
        status.className = 'form__status is-error';
        status.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380442948044"><b>+38 (044) 294 80 44</b></a>';
      }).then(function () { btn.classList.remove('is-loading'); btn.disabled = false; });
    });
  }
  $$('[data-lead-form]').forEach(function (f) { handleForm(f, function () { return { details: f.dataset.details || '' }; }); });

  /* ---------- Modal ---------- */
  var modal = $('[data-modal]');
  var lastFocus = null;
  function focusables(el) { return $$('a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', el).filter(function (x) { return x.offsetParent !== null; }); }
  function openModal(subject, ctx) {
    if (!modal) return;
    lastFocus = document.activeElement;
    var wrap = $('[data-form-wrap]', modal);
    wrap.classList.remove('is-sent');
    var form = $('form', wrap);
    form.querySelector('[name="subject"]').value = subject || 'Консультація';
    form.dataset.details = ctx ? (ctx.title + (ctx.sub ? ' · ' + ctx.sub : '')) : '';
    var title = $('[data-modal-title]', modal);
    var sub = $('[data-modal-sub]', modal);
    var c = $('[data-modal-context]', modal);
    var s = (subject || '').toLowerCase();
    if (s.indexOf('перегляд') > -1 || s.indexOf('зустріч') > -1 || s.indexOf('огляд') > -1) { title.textContent = 'Записатися на зустріч'; sub.textContent = 'Залиште контакти — менеджер узгодить з вами зручний день і час.'; }
    else if (s.indexOf('розрах') > -1 || s.indexOf('розтермін') > -1) { title.textContent = 'Отримати розрахунок'; sub.textContent = 'Менеджер розрахує вартість з урахуванням акцій та підготує графік платежів.'; }
    else if (s.indexOf('планування') > -1) { title.textContent = 'Отримати планування'; sub.textContent = 'Надішлемо добірку планувань з актуальними цінами та відповімо на запитання.'; }
    else if (s.indexOf('паркомісце') > -1 || s.indexOf('паркінг') > -1) { title.textContent = 'Забронювати паркомісце'; sub.textContent = 'Менеджер підтвердить наявність і розрахує вартість зі знижкою.'; }
    else if (s.indexOf('підбір') > -1) { title.textContent = 'Підібрати квартиру'; sub.textContent = 'Розкажіть про ваші побажання — менеджер підбере варіанти та зателефонує.'; }
    else { title.textContent = 'Отримати консультацію'; sub.textContent = 'Залиште контакти — менеджер відділу продажів зателефонує та відповість на всі запитання.'; }
    if (ctx && ctx.title) {
      c.hidden = false;
      c.innerHTML = (ctx.img ? '<img src="' + ctx.img + '" alt="">' : '') + '<div><strong></strong><span class="muted"></span></div>';
      $('strong', c).textContent = ctx.title; $('span', c).textContent = ctx.sub || '';
    } else { c.hidden = true; c.innerHTML = ''; }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('is-locked');
    setTimeout(function () { var i = $('input[name="name"]', modal); if (i) i.focus(); }, 60);
    track('lead_open', { form_subject: subject });
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lead]');
    if (t) {
      e.preventDefault();
      var ctx = null;
      try { ctx = t.dataset.leadContext ? JSON.parse(t.dataset.leadContext) : null; } catch (err) { ctx = null; }
      openModal(t.dataset.lead, ctx);
    }
    if (e.target.closest('[data-close]')) closeModal();
  });
  if (modal) {
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') {
        var f = focusables($('.modal__dialog', modal)); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = $('[data-lightbox]');
  var lbItems = [], lbIndex = 0, lbLast = null;
  function lbShow(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    var stage = $('[data-lb-stage]', lb);
    var it = lbItems[lbIndex];
    stage.innerHTML = '';
    var img = new Image();
    img.src = it.src; img.alt = it.alt || '';
    if (!it.plan) img.className = 'is-photo';
    stage.appendChild(img);
    $('[data-lb-count]', lb).textContent = lbItems.length > 1 ? (lbIndex + 1) + ' / ' + lbItems.length : '';
    $('.lightbox__nav', lb).style.display = lbItems.length > 1 ? '' : 'none';
    // preload neighbour
    if (lbItems.length > 1) { var n = new Image(); n.src = lbItems[(lbIndex + 1) % lbItems.length].src; }
  }
  function lbOpen(items, i) {
    lbItems = items; lbLast = document.activeElement;
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); body.classList.add('is-locked');
    lbShow(i); $('[data-lb-close]', lb).focus();
  }
  function lbClose() {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); body.classList.remove('is-locked');
    $('[data-lb-stage]', lb).innerHTML = '';
    if (lbLast) lbLast.focus();
  }
  function largest(img) {
    var ss = (img.getAttribute('srcset') || '').split(',').map(function (s) { return s.trim().split(' ')[0]; }).filter(Boolean);
    return ss.length ? ss[ss.length - 1] : img.currentSrc || img.src;
  }
  if (lb) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-lb]');
      if (a) {
        e.preventDefault();
        var group = a.closest('[data-gallery]');
        var links = group ? $$('[data-lb]', group) : [a];
        var items = links.map(function (l) { var im = $('img', l); return { src: largest(im), alt: im.alt }; });
        lbOpen(items, links.indexOf(a));
        return;
      }
      var s = e.target.closest('[data-lb-single]');
      if (s && !e.target.closest('[data-lead]')) {
        e.preventDefault();
        var im2 = $('img', s);
        lbOpen([{ src: s.getAttribute('data-lb-single'), alt: im2 ? im2.alt : '', plan: true }], 0);
      }
    });
    $('[data-lb-close]', lb).addEventListener('click', lbClose);
    $('[data-lb-prev]', lb).addEventListener('click', function () { lbShow(lbIndex - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { lbShow(lbIndex + 1); });
    $('[data-lb-stage]', lb).addEventListener('click', function (e) { if (e.target === e.currentTarget) lbClose(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && lbItems.length > 1) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Horizontal strip ---------- */
  var strip = $('[data-strip]');
  if (strip) {
    var step = function () { var it = strip.firstElementChild; return it ? it.getBoundingClientRect().width + 16 : 300; };
    var p = $('[data-strip-prev]'), n = $('[data-strip-next]');
    if (p) p.addEventListener('click', function () { strip.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
    if (n) n.addEventListener('click', function () { strip.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* ---------- Quick search (hero) ---------- */
  var quick = $('[data-quick]');
  if (quick) {
    var label = $('[data-quick-label]', quick);
    var all = null;
    var plural = function (n) { var a = n % 10, b = n % 100; return (a === 1 && b !== 11) ? 'квартиру' : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? 'квартири' : 'квартир'; };
    var update = function () {
      if (!all) return;
      var rooms = $$('input[name="rooms"]:checked', quick).map(function (i) { return +i.value; });
      var max = +($('select[name="max"]', quick).value || 0);
      var n = all.filter(function (f) { return (!rooms.length || rooms.indexOf(f.r) > -1) && (!max || f.p <= max); }).length;
      label.textContent = n ? 'Показати ' + n + ' ' + plural(n) : 'Підібрати з менеджером';
      quick.dataset.empty = n ? '' : '1';
    };
    fetch((window.GP_BASE || './') + 'assets/data/flats-lite.json').then(function (r) { return r.json(); }).then(function (d) { all = d; update(); }).catch(function () {});
    quick.addEventListener('change', update);
    quick.addEventListener('submit', function (e) {
      if (quick.dataset.empty) { e.preventDefault(); openModal('Підбір квартири (швидкий пошук)'); }
    });
  }

  /* ---------- Lazy map ---------- */
  function loadMap(card) {
    if (card.dataset.loaded) return; card.dataset.loaded = '1';
    var f = document.createElement('iframe');
    f.src = card.dataset.map; f.title = 'Мапа: відділ продажів ЖК Gravity Park'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    card.insertBefore(f, card.firstChild);
    var ph = $('.map-card__placeholder', card); if (ph) setTimeout(function () { ph.remove(); }, 400);
    var b = $('[data-map-load]', card); if (b) b.remove();
  }
  $$('[data-map]').forEach(function (card) {
    var b = $('[data-map-load]', card);
    if (b) b.addEventListener('click', function () { loadMap(card); });
    if (card.hasAttribute('data-map-auto')) {
      if ('IntersectionObserver' in window) {
        var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { loadMap(card); o.disconnect(); } });
        o.observe(card);
      } else loadMap(card);
    }
  });

  /* ---------- Lazy YouTube ---------- */
  $$('[data-yt]').forEach(function (box) {
    var b = $('button', box);
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.yt + '?autoplay=1&rel=0';
      f.title = 'Відеозвіт з будівництва'; f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
      f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
      box.innerHTML = ''; box.appendChild(f);
    });
  });

  /* ---------- News filter ---------- */
  var nf = $('[data-news-filter]');
  if (nf) {
    $$('[data-cat-btn]', nf).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.dataset.catBtn;
        $$('[data-cat-btn]', nf).forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
        $$('.news-grid > [data-cat]', nf).forEach(function (it) { it.hidden = c !== 'all' && it.dataset.cat !== c; });
      });
    });
  }

  /* ---------- Plan viewer (flat page) ---------- */
  var pv = $('[data-plan-viewer]');
  if (pv) {
    var views = $$('[data-view]', pv);
    var btns = $$('[data-view-btn]', pv);
    var cur = 0;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        cur = +b.dataset.viewBtn;
        views.forEach(function (v, i) { v.hidden = i !== cur; });
        btns.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      });
    });
    var zoom = function () { lbOpen(views.map(function (v) { return { src: v.dataset.full, alt: v.alt, plan: true }; }), cur); };
    $('[data-plan-zoom]', pv).addEventListener('click', zoom);
    $('[data-plan-stage]', pv).addEventListener('click', zoom);
  }

  /* ---------- Quiz ---------- */
  var quiz = $('[data-quiz]');
  if (quiz) {
    var qf = $('[data-quiz-form]', quiz);
    var steps = $$('.quiz__step', quiz);
    var total = steps.length; var at = 0;
    var next = $('[data-quiz-next]', quiz), back = $('[data-quiz-back]', quiz);
    var bar = $('[data-quiz-bar]', quiz), lbl = $('[data-quiz-step-label]', quiz);
    var render = function () {
      steps.forEach(function (s, i) { s.classList.toggle('is-active', i === at); });
      back.hidden = at === 0;
      $('span', next).textContent = at === total - 1 ? 'Отримати добірку' : 'Далі';
      bar.style.width = ((at + 1) / total * 100) + '%';
      lbl.textContent = 'Крок ' + (at + 1) + ' з ' + total;
    };
    var answered = function () { var s = steps[at]; var radios = $$('input[type="radio"]', s); return !radios.length || radios.some(function (r) { return r.checked; }); };
    $$('input[type="radio"]', quiz).forEach(function (r) {
      r.addEventListener('change', function () { setTimeout(function () { if (at < total - 1) { at++; render(); } }, reduceMotion ? 0 : 220); });
    });
    next.addEventListener('click', function () {
      if (at < total - 1) {
        if (!answered()) { steps[at].animate && steps[at].animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
        at++; render(); return;
      }
      var fs = $$('.field', steps[at]);
      if (!fs.map(validateField).every(Boolean)) { var bad = $('.field.is-invalid input', quiz); if (bad) bad.focus(); return; }
      var fd = new FormData(qf);
      next.classList.add('is-loading');
      submitLead({
        name: fd.get('name'), phone: fd.get('phone'), subject: 'Квіз: підбір квартири',
        details: ['Кімнати: ' + (fd.get('rooms') || '—'), 'Бюджет: ' + (fd.get('budget') || '—'), 'Оплата: ' + (fd.get('payment') || '—')].join('; ')
      }).then(function () {
        track('lead_submit', { form_subject: 'quiz' });
        quiz.querySelector('.quiz__main').classList.add('is-sent');
        qf.style.display = 'none';
        var s = $('.form-success', quiz); s.style.display = 'block'; s.focus();
        bar.style.width = '100%'; lbl.textContent = 'Готово';
      }).catch(function () {
        var st = $('.form__status', quiz); st.className = 'form__status is-error'; st.textContent = 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте +38 (044) 294 80 44.';
      }).then(function () { next.classList.remove('is-loading'); });
    });
    back.addEventListener('click', function () { if (at > 0) { at--; render(); } });
    render();
  }

  /* ---------- Track phone clicks ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"]'); if (a) track('phone_click');
  });
})();
