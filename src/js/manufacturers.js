(function () {
  // ── SCROLL REVEAL ─────────────────────────────
  var reveals = document.querySelectorAll('.reveal');
  function show(el) {
    el.classList.add('visible');
    var grids = el.querySelectorAll('.feat-grid, .stat-row, .spotlight-grid');
    grids.forEach(function (g) { setTimeout(function () { g.classList.add('staggered'); }, 80); });
    if (el.matches('.feat-grid, .stat-row, .spotlight-grid')) {
      setTimeout(function () { el.classList.add('staggered'); }, 80);
    }
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(show);
  }

  // ── FAQ ACCORDION ─────────────────────────────
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── ROOF TYPE GALLERIES ────────────────────────
  var allTiles = [
    { series:'Westlake Villa 900',  name:'Espresso Blend',    img:'/assets/img/65fa6c4b4d786956d9c6a427.webp' },
    { series:'Westlake Villa 900',  name:'Sterling',          img:'/assets/img/65ef51c4ff376b5093a66f6f.webp' },
    { series:'Westlake Saxony 900', name:'Dark Charcoal',     img:'/assets/img/65fa6c4b1a919543c38c2f0a.webp' },
    { series:'Westlake Villa 900',  name:'Casa Grande Blend', img:'/assets/img/65ef582260dfe6f458896da8.webp' },
    { series:'Westlake Saxony 900', name:'Espresso Blend',    img:'/assets/img/65ef56ca9849907a1e2d9415.webp' },
    { series:'Westlake Villa 900',  name:'Gold Dust Blend',   img:'/assets/img/65fa6c4b1a919529fe8c2f0b.webp' },
    { series:'Westlake Villa 900',  name:'Arizona Clay',      img:'/assets/img/699e407e2837e84e784f0d66.webp' },
    { series:'Drexel 150SS',        name:'Antique Bronze',    img:'/assets/img/65fa6c4b953439d8bfed7886.webp' },
    { series:'Drexel 150SS',        name:'Charcoal Gray',     img:'/assets/img/65f46a3f91bc71f72887a3eb.webp' },
    { series:'Drexel 150SS',        name:'Medium Bronze',     img:'/assets/img/65f46a3f963a1960dda9ab04.webp' },
    { series:'Drexel 150SS',        name:'Midnight Bronze',   img:'/assets/img/65f46a3f0013ad1a079a6432.webp' },
    { series:'Drexel 150SS',        name:'Slate Gray',        img:'/assets/img/65fa71804d78693f65c6a59d.webp' },
    { series:'Drexel 150SS',        name:'Dark Bronze',       img:'/assets/img/65fa6c4b1a91951ea78c2f09.webp' },
    { series:'GAF Timberline HDZ',  name:'ShakeWood',         img:'/assets/img/65fa6c4b4d78690da4c6a428.webp' },
    { series:'GAF Timberline HDZ',  name:'Charcoal Gray',     img:'/assets/img/65f46a3f8fbeaee851487200.webp' },
    { series:'GAF Timberline HDZ',  name:'Pewter Gray',       img:'/assets/img/698ee2db899b881ac82d6069.webp' },
    { series:'GAF Timberline HDZ',  name:'Charcoal',          img:'/assets/img/698ee2db772de954c3a37f1b.webp' },
    { series:'GAF Timberline HDZ',  name:'Barkwood',          img:'/assets/img/698ee2db24813c29c11d134e.webp' },
    { series:'GAF Timberline HDZ',  name:'Birchwood',         img:'/assets/img/698ee2db899b887ae62d6068.webp' },
    { series:'GAF Timberline HDZ',  name:'Hickory',           img:'/assets/img/698ee2db772de914e2a37f1a.webp' }
  ];

  var filters = {
    gaf:      function (t) { return t.series.indexOf('GAF') === 0; },
    westlake: function (t) { return t.series.indexOf('Westlake') === 0; },
    drexel:   function (t) { return t.series.indexOf('Drexel') === 0; }
  };

  var lb    = document.getElementById('rs-lb');
  var lbImg = document.getElementById('rs-lb-img');
  var lbSer = document.getElementById('rs-lb-series');
  var lbNam = document.getElementById('rs-lb-name');

  function openLb(tile) {
    lbImg.src = tile.img;
    lbImg.alt = tile.series + ' ' + tile.name;
    lbSer.textContent = tile.series;
    lbNam.textContent = tile.name;
    lb.classList.add('rs-lb-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('rs-lb-open');
    document.body.style.overflow = '';
  }

  document.getElementById('rs-lb-close').addEventListener('click', closeLb);
  document.getElementById('rs-lb-cancel').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  document.querySelectorAll('.rt-track[data-gallery]').forEach(function (track) {
    var key = track.getAttribute('data-gallery');
    var subset = allTiles.filter(filters[key]);

    subset.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'rt-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', t.series + ' ' + t.name);
      card.innerHTML =
        '<img src="' + t.img + '" alt="' + t.series + ' ' + t.name + ' roofing South Florida" loading="lazy" decoding="async">' +
        '<span class="rt-card-series">' + t.series + '</span>' +
        '<div class="rt-card-bottom">' +
          '<p class="rt-card-name">' + t.name + '</p>' +
          '<div class="rt-card-btns">' +
            '<a href="tel:+19545591847" class="rt-card-btn rt-btn-blue">Get a Quote</a>' +
            '<button class="rt-card-btn rt-btn-white learn-btn">Learn More</button>' +
          '</div>' +
        '</div>';

      card.querySelector('.learn-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        openLb(t);
      });
      card.querySelector('.rt-btn-blue').addEventListener('click', function (e) { e.stopPropagation(); });

      track.appendChild(card);
    });
  });
})();
