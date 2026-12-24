(function () {
  var root = document.documentElement;

  // Theme: day (plaster) / evening (lamp off)
  var themeBtn = document.getElementById('themeBtn');
  var themeText = document.getElementById('themeText');
  var meta = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    var t = root.getAttribute('data-theme');
    themeText.textContent = t === 'evening' ? 'Day' : 'Evening';
    themeBtn.setAttribute('aria-label', t === 'evening' ? 'Switch to day theme' : 'Switch to evening theme');
    if (meta) meta.setAttribute('content', t === 'evening' ? '#1C1A17' : '#E8E3D8');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'evening' ? 'day' : 'evening';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  // Mobile menu
  var rail = document.getElementById('rail');
  var menuBtn = document.getElementById('menuBtn');
  function closeMenu() { rail.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  menuBtn.addEventListener('click', function () {
    var open = !rail.classList.contains('is-open');
    rail.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Close the menu first, then scroll once the page is unlocked (a scroll started while it is locked gets dropped)
  rail.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Stem: the dot glides to the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  var dot = document.getElementById('stemDot');
  var stem = dot.parentElement;
  function place(link) {
    links.forEach(function (l) { l.removeAttribute('aria-current'); });
    link.setAttribute('aria-current', 'true');
    var y = link.getBoundingClientRect().top + link.offsetHeight / 2 - stem.getBoundingClientRect().top - 4;
    dot.style.setProperty('--dot-y', y + 'px');
  }
  var sections = links.map(function (l) { return document.getElementById(l.dataset.spy); });
  function onScroll() {
    var mid = window.innerHeight * 0.4, current = links[0];
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= mid) current = links[i]; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links[links.length - 1];
    place(current);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
  onScroll();

  // Email, assembled on the client so scrapers don't read it from the markup
  var mail = document.getElementById('mailLink');
  var addr = mail.dataset.u + '@' + mail.dataset.d;
  mail.href = 'mailto:' + addr;
  document.getElementById('mailText').textContent = addr;
})();
