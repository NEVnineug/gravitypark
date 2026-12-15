/* Catalog filtering for flats & parking. Cards are pre-rendered; JS filters/sorts and syncs the URL. */
(function () {
  'use strict';
  var root = document.querySelector('[data-catalog]');
  if (!root) return;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var isParking = root.dataset.kind === 'parking';
  var panel = root.querySelector('[data-filters]');
  var grid = document.querySelector('[data-grid]');
  var items = $$('.flat-item', grid);
  var countEl = document.querySelector('[data-count]');
  var wordEl = document.querySelector('[data-count-word]');
  var empty = document.querySelector('[data-empty]');
  var sortSel = document.querySelector('[data-sort]');
  var moreBtn = document.querySelector('[data-more]');
  var backdrop = document.querySelector('[data-backdrop]');
  var applyLabel = panel.querySelector('[data-apply-label]');
  var PAGE = 12; var shown = PAGE;

  function plural(n) {
    var a = n % 10, b = n % 100;
    var forms = isParking ? ['місце', 'місця', 'місць'] : ['квартира', 'квартири', 'квартир'];
    return (a === 1 && b !== 11) ? forms[0] : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? forms[1] : forms[2];
  }
  function checked(name) { return $$('input[name="' + name + '"]:checked', panel).map(function (i) { return i.value; }); }
  function val(name) { var i = panel.querySelector('input[name="' + name + '"]'); return i && i.value !== '' ? parseFloat(i.value) : null; }

  function state() {
    return {
      rooms: checked('rooms'), house: checked('house'), floor: checked('floor'), type: checked('type'),
      amin: val('amin'), amax: val('amax'), min: val('min'), max: val('max'),
      promo: !!panel.querySelector('input[name="promo"]:checked')
    };
  }

  function apply(opts) {
    var s = state();
    var visible = items.filter(function (it) {
      var d = it.dataset;
      if (s.rooms.length && s.rooms.indexOf(d.rooms) < 0) return false;
      if (s.house.length && s.house.indexOf(d.house) < 0) return false;
      if (s.floor.length && s.floor.indexOf(d.floor) < 0) return false;
      if (s.type.length && s.type.indexOf(d.type) < 0) return false;
      var a = +d.area, p = +d.price;
      if (s.amin !== null && a < s.amin) return false;
      if (s.amax !== null && a > s.amax) return false;
      if (s.min !== null && p < s.min) return false;
      if (s.max !== null && p > s.max) return false;
      if (s.promo && d.promo !== '1') return false;
      return true;
    });
    // sort
    var key = sortSel ? sortSel.value : 'price-asc';
    var parts = key.split('-'); var field = parts[0], dir = parts[1] === 'asc' ? 1 : -1;
    visible.sort(function (x, y) { return (+x.dataset[field] - +y.dataset[field]) * dir; });
    var frag = document.createDocumentFragment();
    visible.forEach(function (it) { frag.appendChild(it); });
    items.forEach(function (it) { if (visible.indexOf(it) < 0) frag.appendChild(it); });
    grid.appendChild(frag);
    if (!opts || !opts.keepPage) shown = PAGE;
    items.forEach(function (it) { it.hidden = true; });
    visible.forEach(function (it, i) { it.hidden = i >= shown; });
    var n = visible.length;
    countEl.textContent = n; wordEl.textContent = plural(n);
    empty.hidden = n > 0;
    if (moreBtn) { moreBtn.hidden = n <= shown; moreBtn.querySelector('span').textContent = 'Показати ще ' + Math.min(PAGE, n - shown); }
    if (applyLabel) applyLabel.textContent = n ? 'Показати ' + n + ' ' + plural(n) : 'Нічого не знайдено';
    syncUrl(s);
  }

  function syncUrl(s) {
    var q = new URLSearchParams();
    ['rooms', 'house', 'floor', 'type'].forEach(function (k) { if (s[k].length) q.set(k, s[k].join(',')); });
    ['amin', 'amax', 'min', 'max'].forEach(function (k) { if (s[k] !== null) q.set(k, s[k]); });
    if (s.promo) q.set('promo', '1');
    if (sortSel && sortSel.value !== 'price-asc') q.set('sort', sortSel.value);
    var str = q.toString();
    history.replaceState(null, '', location.pathname + (str ? '?' + str : ''));
  }

  function fromUrl() {
    var q = new URLSearchParams(location.search);
    ['rooms', 'house', 'floor', 'type'].forEach(function (k) {
      var v = q.getAll(k).join(','); if (!v) return;
      v.split(',').forEach(function (x) {
        $$('input[name="' + k + '"]', panel).forEach(function (i) { if (i.value === x) i.checked = true; });
      });
    });
    ['amin', 'amax', 'min', 'max'].forEach(function (k) { var v = q.get(k); var i = panel.querySelector('input[name="' + k + '"]'); if (v && i) i.value = v; });
    if (q.get('promo')) { var p = panel.querySelector('input[name="promo"]'); if (p) p.checked = true; }
    if (q.get('sort') && sortSel) sortSel.value = q.get('sort');
  }

  var t;
  panel.addEventListener('change', function () { apply(); });
  panel.addEventListener('input', function (e) { if (e.target.type === 'number') { clearTimeout(t); t = setTimeout(apply, 350); } });
  if (sortSel) sortSel.addEventListener('change', function () { apply(); });
  $$('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('input', panel).forEach(function (i) { if (i.type === 'checkbox') i.checked = false; else i.value = ''; });
      apply();
    });
  });
  if (moreBtn) moreBtn.addEventListener('click', function () { shown += PAGE; apply({ keepPage: true }); });

  // mobile drawer
  function drawer(open) {
    panel.classList.toggle('is-open', open);
    if (backdrop) backdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (open) { var f = panel.querySelector('input'); if (f) setTimeout(function () { panel.querySelector('.filters__head h2').focus && panel.focus(); }, 50); }
  }
  panel.setAttribute('tabindex', '-1');
  $$('[data-filters-open]').forEach(function (b) { b.addEventListener('click', function () { drawer(true); }); });
  $$('[data-filters-close]').forEach(function (b) {
    b.addEventListener('click', function () {
      drawer(false);
      if (b.classList.contains('filters__apply')) document.querySelector('.results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  if (backdrop) backdrop.addEventListener('click', function () { drawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('is-open')) drawer(false); });

  fromUrl();
  apply({ keepPage: false });
})();
