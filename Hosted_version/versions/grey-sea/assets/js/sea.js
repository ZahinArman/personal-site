(function () {
  // Phone menu
  var top = document.getElementById('top-bar');
  var btn = document.getElementById('menuBtn');
  function setOpen(open) {
    top.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { setOpen(!top.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  // Close the menu before scrolling, so the scroll isn't dropped while the page is locked
  top.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      setOpen(false);
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  });

  // Email, assembled on the client so scrapers don't read it from the markup
  var mail = document.getElementById('mailLink');
  var addr = mail.dataset.u + '@' + mail.dataset.d;
  mail.href = 'mailto:' + addr;
  document.getElementById('mailText').textContent = addr;
})();
