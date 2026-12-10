/* ── HERO: video, drawer, flip word ───────────────── */
(function () {
  var video     = document.getElementById('heroBgVideo');
  var pauseBtn  = document.getElementById('pauseBtn');
  var iconPause = document.getElementById('iconPause');
  var iconPlay  = document.getElementById('iconPlay');
  var paused    = false;

  // The poster paints instantly; the video is fetched after the page is usable.
  // Phones get a smaller file, and nothing is fetched on Save-Data / reduced motion.
  function startVideo() {
    var conn = navigator.connection || {};
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (conn.saveData || reduce) { setPaused(true); return; }
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    video.src = mobile ? video.dataset.srcMobile : video.dataset.src;
    var p = video.play();
    if (p && p.catch) p.catch(function () { setPaused(true); });
  }

  function setPaused(state) {
    paused = state;
    iconPause.style.display = paused ? 'none' : '';
    iconPlay.style.display  = paused ? '' : 'none';
    pauseBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
  }

  if (document.readyState === 'complete') startVideo();
  else window.addEventListener('load', startVideo);

  pauseBtn.addEventListener('click', function () {
    if (!video.getAttribute('src')) {
      video.src = window.matchMedia('(max-width: 768px)').matches ? video.dataset.srcMobile : video.dataset.src;
    }
    setPaused(!paused);
    if (paused) video.pause(); else video.play();
  });

  document.addEventListener('visibilitychange', function () {
    if (!paused && video.getAttribute('src')) {
      if (document.hidden) video.pause(); else video.play();
    }
  });

  // Info drawer
  var heroDrawer = document.getElementById('heroDrawer');
  function openDrawer()  { heroDrawer.classList.add('open'); }
  function closeDrawer() { heroDrawer.classList.remove('open'); }
  document.getElementById('openDrawer').addEventListener('click', openDrawer);
  document.getElementById('closeDrawer').addEventListener('click', closeDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  // Flip word
  var words   = document.querySelectorAll('.flip-word');
  var wrap    = document.getElementById('flipWrap');
  var current = 0;
  var total   = words.length;

  function sizeWrap() {
    var max = 0;
    words.forEach(function (w) {
      var prev = { position: w.style.position, opacity: w.style.opacity, transform: w.style.transform, visibility: w.style.visibility };
      w.style.position   = 'static';
      w.style.opacity    = '0';
      w.style.transform  = 'none';
      w.style.visibility = 'hidden';
      var measured = w.getBoundingClientRect().width;
      if (measured > max) max = measured;
      w.style.position   = prev.position;
      w.style.opacity    = prev.opacity;
      w.style.transform  = prev.transform;
      w.style.visibility = prev.visibility;
    });
    if (max > 0) wrap.style.width = Math.ceil(max) + 'px';
  }

  sizeWrap();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeWrap);
  window.addEventListener('resize', sizeWrap);

  function flipNext() {
    var prev = current;
    current  = (current + 1) % total;
    words[prev].classList.remove('flip-active');
    words[prev].classList.add('flip-exit');
    words[current].classList.add('flip-active');
    setTimeout(function () { words[prev].classList.remove('flip-exit'); }, 500);
  }

  setInterval(flipNext, 2200);
})();

/* ── ROOF TYPES gallery ────────────────── */
(function () {
  var PHONE = '+19545591847';

  var phoneSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.7 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.74-1.27a2 2 0 0 1 2.11-.45c.74.34 1.53.57 2.34.7A2 2 0 0 1 22 16.92z"/>' +
    '</svg>';

  var tiles = [
    // Westlake Villa 900 (concrete tile)
    { series:'Westlake Villa 900',  name:'Espresso Blend',    img:'/assets/img/6a6389c14717852773bfed57.webp' },
    { series:'Westlake Villa 900',  name:'Sterling',          img:'/assets/img/6a6389c1c1506d2c5f151bf5.webp' },
    { series:'Westlake Villa 900',  name:'Gold Dust Blend',   img:'/assets/img/6a6389c1cf9f8312dcc098ae.webp' },
    { series:'Westlake Villa 900',  name:'Arizona Clay',      img:'/assets/img/6a6389c1dc245b884fb66de1.webp' },
    { series:'Westlake Villa 900',  name:'Casa Grande Blend', img:'/assets/img/65ef582260dfe6f458896da8.webp' },

    // Westlake Saxony 900 (concrete tile)
    { series:'Westlake Saxony 900', name:'Dark Charcoal',     img:'/assets/img/6a6389c1fb06386ede002ee5.webp' },
    { series:'Westlake Saxony 900', name:'Espresso Blend',    img:'/assets/img/6a6389c2cf9f8312dcc098da.webp' },

    // Drexel 150SS (standing-seam metal)
    { series:'Drexel 150SS',        name:'Antique Bronze',    img:'/assets/img/65fa6c4b953439d8bfed7886.webp' },
    { series:'Drexel 150SS',        name:'Charcoal Gray',     img:'/assets/img/65f46a3f91bc71f72887a3eb.webp' },
    { series:'Drexel 150SS',        name:'Medium Bronze',     img:'/assets/img/65f46a3f963a1960dda9ab04.webp' },
    { series:'Drexel 150SS',        name:'Midnight Bronze',   img:'/assets/img/65f46a3f0013ad1a079a6432.webp' },
    { series:'Drexel 150SS',        name:'Slate Gray',        img:'/assets/img/65fa71804d78693f65c6a59d.webp' },
    { series:'Drexel 150SS',        name:'Dark Bronze',       img:'/assets/img/65fa6c4b1a91951ea78c2f09.webp' },

    // GAF Timberline HDZ (architectural shingle)
    { series:'GAF Timberline HDZ',  name:'Shakewood',         img:'/assets/img/65fa6c4b4d78690da4c6a428.webp' },
    { series:'GAF Timberline HDZ',  name:'Charcoal Gray',     img:'/assets/img/65f46a3f8fbeaee851487200.webp' },
    { series:'GAF Timberline HDZ',  name:'Pewter Gray',       img:'/assets/img/698ee2db899b881ac82d6069.webp' },
    { series:'GAF Timberline HDZ',  name:'Barkwood',          img:'/assets/img/698ee2db24813c29c11d134e.webp' },
    { series:'GAF Timberline HDZ',  name:'Birchwood',         img:'/assets/img/698ee2db899b887ae62d6068.webp' },
    { series:'GAF Timberline HDZ',  name:'Hickory',           img:'/assets/img/698ee2db772de914e2a37f1a.webp' }
  ];

  var track = document.getElementById('rs-rt-track');
  var prev  = document.getElementById('rtPrev');
  var next  = document.getElementById('rtNext');

  // Pressing a card opens the product sheet (sheet.js) with that line's full details.
  tiles.forEach(function (t, i) {
    var card = document.createElement('div');
    card.className = 'rs-rt-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', t.series + ' in ' + t.name + ': see details');
    card.setAttribute('data-ps-series', t.series);
    card.setAttribute('data-ps-name', t.name);
    card.setAttribute('data-ps-img', t.img);
    card.innerHTML =
      '<img src="' + t.img + '" alt="' + t.series + ' roof in ' + t.name + '" width="1200" height="900" loading="' + (i < 2 ? 'eager' : 'lazy') + '" decoding="async">' +
      '<span class="rs-rt-tag">' + t.series + ' &middot; ' + t.name + '</span>' +
      '<div class="rs-rt-bottom">' +
        '<p class="rs-rt-name">' + t.name + '</p>' +
        '<div class="rs-rt-btns">' +
          '<a class="rs-rt-btn rs-rt-btn-blue" href="tel:' + PHONE + '">' + phoneSvg + 'Call Now</a>' +
          '<span class="rs-rt-btn rs-rt-btn-white">See Details</span>' +
        '</div>' +
      '</div>';
    track.appendChild(card);
  });

  bindArrows(track, prev, next);

  // Services carousel uses the same arrow behaviour
  bindArrows(document.getElementById('svcTrack'), document.getElementById('svcPrev'), document.getElementById('svcNext'));

  function bindArrows(trk, prevBtn, nextBtn) {
    function scrollAmt() { return trk.clientWidth * 0.6; }
    prevBtn.addEventListener('click', function () { trk.scrollBy({ left: -scrollAmt(), behavior: 'smooth' }); });
    nextBtn.addEventListener('click', function () { trk.scrollBy({ left: scrollAmt(), behavior: 'smooth' }); });
    function update() {
      var atStart = trk.scrollLeft <= 4;
      var atEnd   = trk.scrollLeft + trk.clientWidth >= trk.scrollWidth - 4;
      prevBtn.classList.toggle('disabled', atStart);
      nextBtn.classList.toggle('disabled', atEnd);
    }
    trk.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();

/* ── ROOF VISUALIZER (swatch picker) ──────────────── */
(function () {
  var catalog = {
    westlake: [
      { series:'Westlake Villa 900',  name:'Espresso Blend',    img:'/assets/img/65fa6c4b4d786956d9c6a427.webp' },
      { series:'Westlake Villa 900',  name:'Sterling',          img:'/assets/img/65ef51c4ff376b5093a66f6f.webp' },
      { series:'Westlake Saxony 900', name:'Dark Charcoal',     img:'/assets/img/65fa6c4b1a919543c38c2f0a.webp' },
      { series:'Westlake Villa 900',  name:'Casa Grande Blend', img:'/assets/img/65ef582260dfe6f458896da8.webp' },
      { series:'Westlake Saxony 900', name:'Espresso Blend',    img:'/assets/img/65ef56ca9849907a1e2d9415.webp' },
      { series:'Westlake Villa 900',  name:'Gold Dust Blend',   img:'/assets/img/65fa6c4b1a919529fe8c2f0b.webp' },
      { series:'Westlake Villa 900',  name:'Arizona Clay',      img:'/assets/img/699e407e2837e84e784f0d66.webp' }
    ],
    drexel: [
      { series:'Drexel 150SS', name:'Antique Bronze',  img:'/assets/img/65fa6c4b953439d8bfed7886.webp' },
      { series:'Drexel 150SS', name:'Charcoal Gray',   img:'/assets/img/65f46a3f91bc71f72887a3eb.webp' },
      { series:'Drexel 150SS', name:'Medium Bronze',   img:'/assets/img/65f46a3f963a1960dda9ab04.webp' },
      { series:'Drexel 150SS', name:'Midnight Bronze', img:'/assets/img/65f46a3f0013ad1a079a6432.webp' },
      { series:'Drexel 150SS', name:'Slate Gray',      img:'/assets/img/65fa71804d78693f65c6a59d.webp' },
      { series:'Drexel 150SS', name:'Dark Bronze',     img:'/assets/img/65fa6c4b1a91951ea78c2f09.webp' }
    ],
    gaf: [
      { series:'GAF Timberline HDZ', name:'ShakeWood',      img:'/assets/img/65fa6c4b4d78690da4c6a428.webp' },
      { series:'GAF Timberline HDZ', name:'Charcoal Gray',  img:'/assets/img/65f46a3f8fbeaee851487200.webp' },
      { series:'GAF Timberline HDZ', name:'Pewter Gray',    img:'/assets/img/698ee2db899b881ac82d6069.webp' },
      { series:'GAF Timberline HDZ', name:'Barkwood',       img:'/assets/img/698ee2db24813c29c11d134e.webp' },
      { series:'GAF Timberline HDZ', name:'Birchwood',      img:'/assets/img/698ee2db899b887ae62d6068.webp' },
      { series:'GAF Timberline HDZ', name:'Hickory',        img:'/assets/img/698ee2db772de914e2a37f1a.webp' }
    ]
  };

  var bigImg     = document.getElementById('rv-big');
  var seriesEl   = document.getElementById('rv-series');
  var nameEl     = document.getElementById('rv-name');
  var swatchList = document.getElementById('rv-swatch-list');
  var countEl    = document.getElementById('rv-count');
  var tabs       = document.querySelectorAll('.rv-tab');

  var activeCat = 'westlake';
  var activeIdx = 0;

  function select(cat, idx) {
    activeCat = cat;
    activeIdx = idx;
    var item = catalog[cat][idx];

    bigImg.classList.add('fading');
    setTimeout(function () {
      bigImg.src = item.img;
      bigImg.classList.remove('fading');
    }, 230);

    seriesEl.textContent = item.series;
    nameEl.textContent   = item.name;
    bigImg.alt = item.series + ' roof in ' + item.name;

    document.querySelectorAll('.rv-swatch').forEach(function (s, i) {
      s.classList.toggle('selected', i === idx);
    });
  }

  function renderSwatches(cat) {
    swatchList.innerHTML = '';
    var items = catalog[cat];
    countEl.textContent = items.length + ' style' + (items.length !== 1 ? 's' : '');

    items.forEach(function (item, i) {
      var sw = document.createElement('div');
      sw.className = 'rv-swatch' + (cat === activeCat && i === activeIdx ? ' selected' : '');

      sw.innerHTML =
        '<div class="rv-swatch-color">' +
          '<img src="' + item.thumb + '" alt="' + item.name + '" loading="lazy" decoding="async">' +
        '</div>' +
        '<div class="rv-swatch-info">' +
          '<span class="rv-swatch-series">' + item.series + '</span>' +
          '<span class="rv-swatch-name">'   + item.name   + '</span>' +
        '</div>' +
        '<div class="rv-swatch-check">' +
          '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M1.5 5L4 7.5 8.5 2.5"/>' +
          '</svg>' +
        '</div>';

      sw.addEventListener('click', function () { select(cat, i); });
      swatchList.appendChild(sw);
    });
  }

  // Swatches use small thumbnails; the big preview uses the full image.
  Object.keys(catalog).forEach(function (k) {
    catalog[k].forEach(function (item) { item.thumb = item.img.replace(/\.webp$/, '-thumb.webp'); });
  });

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var cat = tab.dataset.cat;
      activeCat = cat;
      activeIdx = 0;
      renderSwatches(cat);
      select(cat, 0);
    });
  });

  renderSwatches('westlake');

  // The big preview opens the full product sheet for whatever is selected.
  var wrap = bigImg.parentNode;
  wrap.setAttribute('role', 'button');
  wrap.setAttribute('tabindex', '0');
  wrap.setAttribute('aria-label', 'See details for the selected roof style');
  function openSelected() {
    if (!window.rsSheet) return;
    var item = catalog[activeCat][activeIdx];
    window.rsSheet.open(item, catalog[activeCat].filter(function (c) { return c.series === item.series; }));
  }
  wrap.addEventListener('click', openSelected);
  wrap.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSelected(); }
  });
})();

/* ── CONTACT: open / closed badge ─────────────────── */
(function () {
  var badge = document.getElementById('rs-open-badge');
  var text  = document.getElementById('rs-open-text');
  var now   = new Date();
  var day   = now.getDay();
  var hour  = now.getHours() + now.getMinutes() / 60;
  var isOpen = day >= 1 && day <= 5 && hour >= 8 && hour < 18;
  if (!isOpen) {
    badge.style.background = 'rgba(239,68,68,0.08)';
    badge.style.borderColor = 'rgba(239,68,68,0.2)';
    badge.querySelector('.rs-open-dot').style.background = '#ef4444';
    badge.querySelector('.rs-open-dot').style.animation = 'none';
    badge.style.color = '#dc2626';
    text.textContent = 'Currently Closed · Opens Mon 8am';
  }
})();

// Mobile call bar appears once the hero is out of view.
(function () {
  var bar = document.querySelector('.hp-bar'), hero = document.querySelector('video');
  if (!bar || !hero || !('IntersectionObserver' in window)) { if (bar) bar.classList.add('is-on'); return; }
  new IntersectionObserver(function (e) { bar.classList.toggle('is-on', !e[0].isIntersecting); }).observe(hero);
})();
