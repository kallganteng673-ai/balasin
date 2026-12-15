(function () {
  var C = window.BALASIN;
  // paket
  var pl = document.getElementById('plans');
  pl.innerHTML = C.plans.map(function (p) {
    return '<article class="plan' + (p.hot ? ' hot' : '') + '"><h3>' + esc(p.name) + (p.hot ? '<span class="tag">Terpopuler</span>' : '') + '</h3><div class="price">' + esc(p.price) + (p.per ? ' <small>' + esc(p.per) + '</small>' : '') + '</div><p>' + esc(p.note) + '</p><ul>' + p.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><a class="btn' + (p.hot ? ' pri' : '') + '" data-wa href="/commands">' + esc(p.cta) + '</a></article>';
  }).join('');
  loadMenu().then(function (m) {
    var cats = m.cats.slice().sort(function (a, b) { return b.n - a.n; });
    document.querySelectorAll('[data-total]').forEach(function (e) { e.textContent = m.total.toLocaleString('id-ID'); });
    document.querySelectorAll('[data-cats]').forEach(function (e) { e.textContent = m.cats.length; });
    document.getElementById('cats').innerHTML = cats.slice(0, 12).map(function (c) {
      return '<a class="cat" href="/commands#' + esc(c.id) + '"><span class="e" aria-hidden="true">' + c.icon + '</span><h3>' + esc(c.label) + '</h3><p>' + esc(c.desc) + '</p><em>' + c.n.toLocaleString('id-ID') + ' command</em></a>';
    }).join('');
    document.querySelectorAll('[data-wa]').forEach(function (e) { e.href = C.waLink || '/commands'; });
    demo(m);
  });
  // demo chat: satu momen animasi di hero
  function demo(m) {
    var box = document.getElementById('chat'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var top = m.cats.slice(0, 9);
    var menu = '<b>' + esc(C.botName) + '</b>' + top.map(function (c) { return c.icon + ' ' + esc(c.label) + ' <span>(' + c.n + ')</span>'; }).join('\n') + '\n<span>…dan ' + (m.cats.length - top.length) + ' kategori lain</span>';
    var steps = [
      { me: true, t: C.prefix + 'menu' },
      { me: false, h: 'Halo! Aku ' + esc(C.botName) + ' 👋\nIni daftar menuku, ada ' + m.total.toLocaleString('id-ID') + ' command:' },
      { me: false, h: menu, wait: 900 },
      { me: true, t: C.prefix + 'play lagu santai' },
      { me: false, h: '🎵 Lagi nyari lagunya, tunggu sebentar ya…' }
    ];
    function add(s) { var d = document.createElement('div'); d.className = 'msg ' + (s.me ? 'me' : 'bot'); if (s.me) d.textContent = s.t; else d.innerHTML = s.h; box.appendChild(d); box.scrollTop = box.scrollHeight; }
    if (reduce) { steps.slice(0, 3).forEach(add); return; }
    var i = 0;
    (function next() {
      if (i >= steps.length) return;
      var s = steps[i++];
      if (s.me) { add(s); return setTimeout(next, 700); }
      var ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(ty); box.scrollTop = box.scrollHeight;
      setTimeout(function () { ty.remove(); add(s); setTimeout(next, s.wait || 600); }, 900);
    })();
  }
})();
