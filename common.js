(function () {
  var C = window.BALASIN, root = document.documentElement;
  var saved = null; try { saved = localStorage.getItem('balasin-theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);
  window.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  window.loadMenu = function () { return fetch('/menu.json').then(function (r) { return r.json(); }); };
  window.toast = function (t) { var e = document.querySelector('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 1600); };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-bot]').forEach(function (e) { e.textContent = C.botName; });
    document.querySelectorAll('[data-name]').forEach(function (e) { e.textContent = C.name; });
    document.querySelectorAll('[data-wa]').forEach(function (e) { e.href = C.waLink || '/commands'; if (C.waLink) { e.target = '_blank'; e.rel = 'noopener'; } });
    document.querySelectorAll('[data-community]').forEach(function (e) { if (C.communityLink) { e.href = C.communityLink; e.target = '_blank'; e.rel = 'noopener'; } else e.hidden = true; });
    document.querySelectorAll('[data-contact]').forEach(function (e) { if (C.contactLink) { e.href = C.contactLink; e.target = '_blank'; e.rel = 'noopener'; } else e.hidden = true; });
    document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    var t = document.getElementById('theme');
    if (t) t.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches;
      var n = dark ? 'light' : 'dark'; root.setAttribute('data-theme', n);
      try { localStorage.setItem('balasin-theme', n); } catch (e) {}
    });
    var mb = document.getElementById('mb'), ls = document.querySelector('.links');
    if (mb) mb.addEventListener('click', function () { var o = ls.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    var here = location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.links a').forEach(function (a) { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });
  });
})();
