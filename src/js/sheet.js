/* Product sheet: press any roof card or swatch and get the full details for that
   product line. Any element with data-ps-series / data-ps-name / data-ps-img opens it. */
(function () {
  var TEL = 'tel:+19545591847';
  var PHONE = '(954) 559-1847';

  var LINES = {
    'GAF Timberline HDZ': {
      kind: 'Architectural asphalt shingle',
      page: '/shingle-roofing',
      pageLabel: 'More about shingle roofs',
      blurb: 'The lowest upfront cost of the three systems we install. Layered shingles with a wide nailing zone, so every shingle is fastened where the manufacturer intends.',
      specs: [
        ['Wind resistance', '130 to 150 mph as an installed system'],
        ['Approvals', 'Miami-Dade NOA and Florida Product Approval'],
        ['Algae protection', '25-year algae warranty'],
        ['Warranty', 'GAF Golden Pledge covers materials and labor'],
        ['Good fit for', 'Sloped roofs where budget matters most']
      ]
    },
    'Westlake Villa 900': {
      kind: 'Concrete roof tile, low-profile',
      page: '/tile-roofing',
      pageLabel: 'More about tile roofs',
      blurb: 'A low-profile concrete tile with an interlocking edge. It reads as a clean Mediterranean roof and holds its own NOA as a complete system.',
      specs: [
        ['Wind resistance', 'Rated up to 180 mph'],
        ['Fire and impact', 'Class A fire, Class 4 impact'],
        ['Approvals', 'Its own Miami-Dade NOA, HVHZ compliant'],
        ['Expected life', '50 years or more, limited lifetime warranty'],
        ['Good fit for', 'Homes with HOA tile requirements, long-term owners']
      ]
    },
    'Westlake Saxony 900': {
      kind: 'Concrete roof tile, flat shake profile',
      page: '/tile-roofing',
      pageLabel: 'More about tile roofs',
      blurb: 'A flat concrete tile with the texture of wood shake. Same Florida engineering as the rest of the Westlake range, with a more modern outline.',
      specs: [
        ['Wind resistance', 'Rated up to 180 mph'],
        ['Fire and impact', 'Class A fire, Class 4 impact'],
        ['Approvals', 'Its own Miami-Dade NOA, HVHZ compliant'],
        ['Expected life', '50 years or more, limited lifetime warranty'],
        ['Good fit for', 'Contemporary homes that want a flat roofline']
      ]
    },
    'Drexel 150SS': {
      kind: 'Standing seam metal, Galvalume steel',
      page: '/metal-roofing',
      pageLabel: 'More about metal roofs',
      blurb: 'Mechanically seamed steel panels with no exposed screws. Built for salt air, and approved on slopes as low as 2:12.',
      specs: [
        ['Wind uplift', 'UL 580 Class 90'],
        ['Impact', 'Class 4'],
        ['Approvals', 'Miami-Dade NOA, HVHZ compliant'],
        ['Warranty', '35 years, non-prorated'],
        ['Good fit for', 'Coastal homes, low slopes, modern architecture']
      ]
    }
  };

  var dlg, els, group = [], current = 0;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'ps';
    dlg.setAttribute('aria-labelledby', 'ps-name');
    dlg.innerHTML =
      '<div class="ps-card">' +
        '<div class="ps-photo"><img id="ps-img" alt="" width="1200" height="900"></div>' +
        '<div class="ps-info">' +
          '<p class="ps-kind" id="ps-kind"></p>' +
          '<p class="ps-name" id="ps-name"></p>' +
          '<p class="ps-series" id="ps-series"></p>' +
          '<p class="ps-blurb" id="ps-blurb"></p>' +
          '<dl class="ps-specs" id="ps-specs"></dl>' +
          '<div class="ps-colors" id="ps-colors-wrap">' +
            '<p class="ps-colors-label" id="ps-colors-label"></p>' +
            '<div class="ps-swatches" id="ps-swatches"></div>' +
          '</div>' +
          '<div class="ps-actions">' +
            '<a class="ps-call" id="ps-call" href="' + TEL + '">Call ' + PHONE + '</a>' +
            '<a class="ps-more" id="ps-more" href="#"></a>' +
          '</div>' +
          '<p class="ps-note">Free estimates. Licensed and insured, CCC1333039.</p>' +
        '</div>' +
        '<button class="ps-close" id="ps-close" aria-label="Close">' +
          '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 1l12 12M13 1L1 13"/></svg>' +
        '</button>' +
      '</div>';
    document.body.appendChild(dlg);

    els = {};
    ['img', 'kind', 'name', 'series', 'blurb', 'specs', 'colors-wrap', 'colors-label', 'swatches', 'more', 'close'].forEach(function (k) {
      els[k] = dlg.querySelector('#ps-' + k);
    });

    els.close.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    els.swatches.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (b) show(+b.getAttribute('data-i'));
    });
  }

  function show(i) {
    current = i;
    var item = group[i];
    var line = LINES[item.series] || null;

    els.img.src = item.img;
    els.img.alt = item.series + ' in ' + item.name;
    els.name.textContent = item.name;
    els.series.textContent = item.series;
    els.kind.textContent = line ? line.kind : '';
    els.blurb.textContent = line ? line.blurb : '';
    els.specs.innerHTML = line ? line.specs.map(function (s) {
      return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>';
    }).join('') : '';

    if (line && location.pathname !== line.page) {
      els.more.href = line.page;
      els.more.textContent = line.pageLabel;
      els.more.hidden = false;
    } else {
      els.more.hidden = true;
    }

    els['colors-wrap'].hidden = group.length < 2;
    els['colors-label'].textContent = group.length + ' colors in this line';
    els.swatches.innerHTML = group.map(function (g, n) {
      return '<button type="button" data-i="' + n + '"' + (n === i ? ' aria-pressed="true"' : ' aria-pressed="false"') +
        ' title="' + esc(g.name) + '" aria-label="' + esc(g.name) + '">' +
        '<img src="' + esc(g.img.replace(/\.webp$/, '-thumb.webp')) + '" alt="" width="44" height="44" loading="lazy"></button>';
    }).join('');
  }

  function open(item, siblings) {
    if (!dlg) build();
    group = siblings && siblings.length ? siblings : [item];
    var idx = 0;
    group.forEach(function (g, n) { if (g.img === item.img && g.name === item.name) idx = n; });
    show(idx);
    document.documentElement.style.overflow = 'hidden';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function read(el) {
    return {
      series: el.getAttribute('data-ps-series'),
      name: el.getAttribute('data-ps-name'),
      img: el.getAttribute('data-ps-img')
    };
  }

  function fromElement(el) {
    var item = read(el);
    var scope = el.parentNode;
    var sibs = [];
    scope.querySelectorAll('[data-ps-series]').forEach(function (s) {
      if (s.getAttribute('data-ps-series') === item.series) sibs.push(read(s));
    });
    open(item, sibs);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-ps-series]');
    if (!el || e.target.closest('a')) return;
    fromElement(el);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target;
    if (!el.matches || !el.matches('[data-ps-series]') || el.tagName === 'BUTTON') return;
    e.preventDefault();
    fromElement(el);
  });

  window.rsSheet = { open: open };
})();
