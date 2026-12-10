/* 30-second roof check: age, typical lifespan and Florida's 15-year insurance rule.
   Lifespans match what the rest of the site says about each roof. */
(function () {
  var root = document.getElementById('roof-check');
  if (!root) return;
  var es = document.documentElement.lang === 'es';
  var NOW = new Date().getFullYear();
  var MATS = {
    shingle: { lo: 15, hi: 25, max: 30 },
    tile: { lo: 50, hi: 50, max: 60, underlay: true },
    metal: { lo: 35, hi: 35, max: 45 }
  };
  var T = es ? {
    yr: ['año', 'años'], legend: {
      shingle: 'Vida típica de un techo de shingle en el sur de la Florida: 15 a 25 años.',
      tile: 'La teja de concreto puede durar 50 años o más; la capa impermeable debajo se desgasta antes.',
      metal: 'El metal de junta alzada Drexel tiene garantía de 35 años y comúnmente dura más.'
    },
    young: 'Su techo está en buena etapa. Una revisión cada uno o dos años lo mantiene así.',
    mid: 'Con más de diez años, vale la pena una inspección cada año para detectar problemas pequeños a tiempo.',
    late: 'Su techo se acerca al final de su vida típica. Es buen momento para una inspección y para planear el reemplazo.',
    past: 'Su techo ya pasó su vida típica. Le recomendamos una inspección pronto, sobre todo antes de la temporada de huracanes.',
    tileUnder: 'La teja dura mucho, pero a esta edad la capa impermeable debajo suele ser lo primero que falla. Vale la pena revisarla.',
    ins15: 'Menos de 15 años: según la ley de Florida (s. 627.7011), su aseguradora no puede negarse a emitir o renovar su póliza de vivienda solo por la edad del techo.',
    insOld: '15 años o más: antes de exigir un reemplazo, su aseguradora debe permitirle una inspección del techo (a su costo). Si muestra al menos cinco años de vida útil, la edad por sí sola no es motivo para no renovar.'
  } : {
    yr: ['year old', 'years old'], legend: {
      shingle: 'Typical life of a shingle roof in South Florida: 15 to 25 years.',
      tile: 'Concrete tile can last 50 years or more; the underlayment beneath it wears out sooner.',
      metal: 'Drexel standing seam metal carries a 35-year warranty and commonly lasts longer.'
    },
    young: 'Your roof is in a good stretch. A check every year or two keeps it that way.',
    mid: 'Past ten years, a yearly inspection is worth it to catch small problems early.',
    late: 'Your roof is nearing the end of its typical life. Good time for an inspection and to plan ahead.',
    past: 'Your roof is past its typical life. We recommend an inspection soon, especially before hurricane season.',
    tileUnder: 'The tile itself lasts, but at this age the underlayment beneath it is usually the first thing to fail. Worth having it checked.',
    ins15: 'Under 15 years: Florida law (s. 627.7011) says your insurer cannot refuse to write or renew your homeowner policy solely because of the roof’s age.',
    insOld: '15 years or older: before your insurer requires a replacement, it must let you have the roof inspected (at your cost). If it shows at least five years of useful life, age alone cannot be the reason to drop you.'
  };
  var mat = 'shingle';
  var range = document.getElementById('rc-year');
  range.max = NOW;
  var $ = function (id) { return document.getElementById(id); };

  function update() {
    var y = +range.value, age = Math.max(0, NOW - y), m = MATS[mat];
    $('rc-year-out').textContent = y;
    range.setAttribute('aria-valuetext', y + ' (' + age + ')');
    $('rc-age').textContent = age;
    $('rc-age-unit').textContent = T.yr[age === 1 ? 0 : 1];
    var pct = Math.min(100, age / m.max * 100);
    var fill = $('rc-fill');
    fill.style.width = pct + '%';
    var state = age < 10 ? 'young' : age < m.lo ? 'mid' : age <= m.hi && m.lo !== m.hi ? 'late' : age < m.lo ? 'mid' : 'past';
    if (mat !== 'shingle') state = age < 10 ? 'young' : age < m.lo - 5 ? 'mid' : age < m.lo ? 'late' : 'past';
    fill.className = 'rc-meter-fill is-' + state;
    $('rc-mark').style.left = Math.min(100, m.lo / m.max * 100) + '%';
    $('rc-legend').textContent = T.legend[mat];
    var v = T[state];
    if (m.underlay && age >= 20) v = T.tileUnder;
    $('rc-verdict').textContent = v;
    var ins = $('rc-insure');
    ins.textContent = age < 15 ? T.ins15 : T.insOld;
    ins.classList.toggle('is-warn', age >= 15);
  }
  root.querySelectorAll('.rc-mat').forEach(function (b) {
    b.addEventListener('click', function () {
      mat = b.getAttribute('data-mat');
      root.querySelectorAll('.rc-mat').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      update();
    });
  });
  range.addEventListener('input', update);
  update();
})();
