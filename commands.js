(function () {
  var C = window.BALASIN, P = C.prefix, PAGE = 90;
  var list = document.getElementById('list'), chips = document.getElementById('chips'), q = document.getElementById('q'), info = document.getElementById('info'), more = document.getElementById('more');
  var all = [], cats = [], active = 'all', shown = 0, res = [];
  loadMenu().then(function (m) {
    cats = m.cats;
    m.cats.forEach(function (c) { c.cmds.forEach(function (x) { x.cat = c.id; x.icon = c.icon; all.push(x); x.s = (x.c + ' ' + (x.a || []).join(' ') + ' ' + x.d).toLowerCase(); }); });
    document.querySelectorAll('[data-total]').forEach(function (e) { e.textContent = m.total.toLocaleString('id-ID'); });
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && cats.some(function (c) { return c.id === h; })) active = h;
    var u = new URLSearchParams(location.search).get('q'); if (u) q.value = u;
    drawChips(); run();
  }).catch(function () { info.textContent = 'Gagal memuat daftar command. Coba muat ulang halaman.'; });
  function drawChips() {
    chips.innerHTML = '<button class="chip" data-id="all">Semua<i>' + all.length.toLocaleString('id-ID') + '</i></button>' + cats.map(function (c) { return '<button class="chip" data-id="' + esc(c.id) + '">' + c.icon + ' ' + esc(c.label) + '<i>' + c.n + '</i></button>'; }).join('');
    paint();
  }
  function paint() { chips.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === active); }); }
  chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; active = b.dataset.id; history.replaceState(null, '', active === 'all' ? location.pathname : '#' + active); paint(); run(); });
  var tm; q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(run, 120); });
  function run() {
    var t = q.value.trim().toLowerCase().replace(/^\./, '');
    res = all.filter(function (x) { return (active === 'all' || x.cat === active) && (!t || x.s.indexOf(t) > -1); });
    if (t) res.sort(function (a, b) { return (b.c === t) - (a.c === t) || (b.c.indexOf(t) === 0) - (a.c.indexOf(t) === 0); });
    list.innerHTML = ''; shown = 0; render();
    info.textContent = res.length ? res.length.toLocaleString('id-ID') + ' command ditemukan' + (t ? ' untuk "' + q.value.trim() + '"' : '') + '. Ketuk untuk menyalin.' : '';
    if (!res.length) list.innerHTML = '<div class="empty">Tidak ada command untuk "' + esc(q.value.trim()) + '". Coba kata kunci lain atau pilih kategori Semua.</div>';
  }
  function render() {
    var part = res.slice(shown, shown + PAGE); shown += part.length;
    list.insertAdjacentHTML('beforeend', part.map(function (x) {
      var f = x.f || '', b = '';
      if (f.indexOf('o') > -1) b += '<span class="bd o">Owner</span>';
      if (f.indexOf('p') > -1) b += '<span class="bd p">Premium</span>';
      if (f.indexOf('g') > -1) b += '<span class="bd">Grup</span>';
      if (f.indexOf('a') > -1) b += '<span class="bd">Admin</span>';
      return '<button class="row" data-c="' + esc(x.c) + '"><div class="t"><span aria-hidden="true">' + x.icon + '</span><code>' + esc(P + x.c) + '</code>' + b + '<span class="cp">Tersalin</span></div><p>' + esc(x.d) + '</p>' + (x.u ? '<small>Pakai: ' + esc(x.u) + '</small>' : '') + (x.a ? '<small>Alias: ' + x.a.map(function (a) { return esc(P + a); }).join(', ') + '</small>' : '') + '</button>';
    }).join(''));
    more.hidden = shown >= res.length;
    if (!more.hidden) more.textContent = 'Muat ' + Math.min(PAGE, res.length - shown) + ' lagi (sisa ' + (res.length - shown).toLocaleString('id-ID') + ')';
  }
  more.addEventListener('click', render);
  list.addEventListener('click', function (e) {
    var r = e.target.closest('.row'); if (!r) return; var txt = P + r.dataset.c;
    var ok = function () { r.classList.add('done'); setTimeout(function () { r.classList.remove('done'); }, 1200); toast('Disalin: ' + txt); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, function () { toast(txt); });
    else { var a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (x) { toast(txt); } a.remove(); }
  });
})();
