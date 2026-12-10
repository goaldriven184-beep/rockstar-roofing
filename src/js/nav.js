(function () {
  var nav      = document.querySelector('.rs-nav');
  if (!nav) return;
  var backdrop = document.getElementById('rs-backdrop');
  var burger   = document.getElementById('rs-burger');
  var mobMenu  = document.getElementById('rs-mob-menu');
  var mobClose = document.getElementById('rs-mob-close');
  var isHome   = location.pathname === '/' || location.pathname === '/index.html';

  var map = [
    { item: document.getElementById('rs-item-roof'),     drop: document.getElementById('rs-drop-roof') },
    { item: document.getElementById('rs-item-services'), drop: document.getElementById('rs-drop-services') }
  ];

  function positionDrops() {
    var bottom = nav.getBoundingClientRect().bottom;
    map.forEach(function (m) { m.drop.style.top = bottom + 'px'; });
  }
  positionDrops();
  window.addEventListener('scroll', positionDrops, { passive: true });
  window.addEventListener('resize', positionDrops, { passive: true });

  function closeAll() {
    map.forEach(function (m) {
      m.item.classList.remove('rs-open');
      m.item.querySelector('.rs-nav-btn').setAttribute('aria-expanded', 'false');
      m.drop.classList.remove('rs-drop-open');
    });
    backdrop.classList.remove('rs-show');
  }

  function closeMob() {
    mobMenu.classList.remove('rs-open');
    burger.classList.remove('rs-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    backdrop.classList.remove('rs-show');
    document.body.style.overflow = '';
  }

  map.forEach(function (m) {
    m.item.querySelector('.rs-nav-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      var wasOpen = m.item.classList.contains('rs-open');
      closeAll();
      if (!wasOpen) {
        positionDrops();
        m.item.classList.add('rs-open');
        m.item.querySelector('.rs-nav-btn').setAttribute('aria-expanded', 'true');
        m.drop.classList.add('rs-drop-open');
        backdrop.classList.add('rs-show');
      }
    });
    m.drop.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeAll);
    });
  });

  backdrop.addEventListener('click', function () { closeAll(); closeMob(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); closeMob(); } });

  // About Us → on the homepage, smooth scroll to the top (hero video); elsewhere, go home
  document.querySelectorAll('.rs-to-top').forEach(function (a) {
    a.addEventListener('click', function (e) {
      closeAll();
      closeMob();
      if (isHome) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  burger.addEventListener('click', function () {
    var open = mobMenu.classList.toggle('rs-open');
    burger.classList.toggle('rs-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    backdrop.classList.toggle('rs-show', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeAll();
  });

  mobClose.addEventListener('click', closeMob);
  mobMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.getAttribute('href').indexOf('tel:') !== 0) closeMob();
    });
  });
})();

/* ── Language choice ─────────────────────────────── */
(function () {
  document.querySelectorAll('.rs-lang a').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('rs-lang', a.getAttribute('data-lang')); } catch (e) {}
    });
  });
})();

/* ── Cookie notice ───────────────────────────────── */
(function () {
  var KEY = 'rs-consent';
  var box = document.getElementById('rs-consent');
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function loadMaps() {
    document.querySelectorAll('iframe[data-consent-src]').forEach(function (f) {
      f.src = f.getAttribute('data-consent-src');
      f.removeAttribute('data-consent-src');
      f.hidden = false;
      var ph = f.parentNode.querySelector('.rs-map-ph');
      if (ph) ph.hidden = true;
    });
  }
  function set(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (box) box.hidden = true;
    document.documentElement.classList.remove('rs-consent-open');
    if (v === 'all') loadMaps();
  }
  function open() {
    if (!box) return;
    box.hidden = false;
    document.documentElement.classList.add('rs-consent-open');
  }
  document.querySelectorAll('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () { set(b.getAttribute('data-consent')); });
  });
  document.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', open); });
  document.querySelectorAll('.rs-map-load').forEach(function (b) { b.addEventListener('click', loadMaps); });

  var choice = get();
  if (choice === 'all') loadMaps();
  // A Global Privacy Control signal counts as "essential only": no prompt, no map until asked.
  else if (!choice && !navigator.globalPrivacyControl) open();
})();
