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

/* ── Live storm alert ────────────────────────────────
   Checks the National Weather Service for active hurricane, tropical storm, tornado and
   severe thunderstorm alerts at our office's location. Shows a banner only while one is in
   effect. Results are cached for 15 minutes per tab. */
(function () {
  var box = document.getElementById('rs-storm');
  if (!box || !window.fetch) return;
  var es = document.documentElement.lang === 'es';
  var EVENTS = {
    'Hurricane Warning': 'Aviso de Huracán', 'Hurricane Watch': 'Vigilancia de Huracán',
    'Tropical Storm Warning': 'Aviso de Tormenta Tropical', 'Tropical Storm Watch': 'Vigilancia de Tormenta Tropical',
    'Storm Surge Warning': 'Aviso de Marejada Ciclónica', 'Extreme Wind Warning': 'Aviso de Vientos Extremos',
    'Tornado Warning': 'Aviso de Tornado', 'Severe Thunderstorm Warning': 'Aviso de Tormenta Eléctrica Severa'
  };
  var ORDER = Object.keys(EVENTS);
  function show(ev) {
    if (!ev) return;
    var name = es ? EVENTS[ev] : ev;
    document.getElementById('rs-storm-text').textContent = es
      ? name + ' vigente en nuestra área. ¿Daños por la tormenta? Contestamos las 24 horas:'
      : name + ' in effect for our area. Storm damage? We answer 24 hours:';
    box.hidden = false;
    var season = document.getElementById('rs-season');
    if (season) season.hidden = true;
  }
  var KEY = 'rs-storm-v1', cached;
  try { cached = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (cached && Date.now() - cached.t < 9e5) { show(cached.ev); return; }
  fetch('https://api.weather.gov/alerts/active?point=26.0228,-80.3294', { headers: { Accept: 'application/geo+json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.features) return;
      var found = d.features.map(function (f) { return f.properties && f.properties.event; })
        .filter(function (e) { return ORDER.indexOf(e) > -1; })
        .sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); })[0] || null;
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), ev: found })); } catch (e) {}
      show(found);
    })
    .catch(function () {});
})();

/* ── Live review count ───────────────────────────────
   Pages are built with the review count current at deploy time. For visitors who accepted
   cookies, the count is refreshed from our reviews provider at most once a day, so the
   number keeps up between deploys. */
(function () {
  var consent; try { consent = localStorage.getItem('rs-consent'); } catch (e) {}
  if (consent !== 'all' || !window.fetch) return;
  var built = document.documentElement.getAttribute('data-reviews');
  if (!built) return;
  built = +built;
  function apply(n) {
    if (!(n > built && n < built * 1.5)) return;
    var from = new RegExp('\\b' + built.toLocaleString('en-US').replace(',', ',?') + '\\b');
    var to = n.toLocaleString('en-US');
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (/review|reseña/i.test(t.nodeValue) && from.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(from, to);
    }
  }
  var KEY = 'rs-reviews', c;
  try { c = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (c && Date.now() - c.t < 864e5) { apply(c.n); return; }
  fetch('https://reputationhub.site/reputation/widgets/review_widget/UwYxWLuUDmneA84VhDjP?widgetId=69c4c30bf946e086d20e249b')
    .then(function (r) { return r.ok ? r.text() : ''; })
    .then(function (h) {
      var m = h.match(/"aggregateData":\{"totalReviews":(\d+)/);
      if (!m) return;
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), n: +m[1] })); } catch (e) {}
      apply(+m[1]);
    })
    .catch(function () {});
})();
