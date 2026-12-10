// Spanish mirror of cities.mjs: same slugs, images, related pages and generation logic,
// with the per-city copy and the shared template text translated.
// Terminology follows src/i18n/es.mjs (teja, shingle, estimados gratis, con licencia y seguro).

const CITIES = [
  {
    name: 'Pembroke Pines', county: 'Broward', img: '6a6389c1dc245b884fb66de1',
    lead: 'Pembroke Pines es nuestra casa. Nuestra oficina está en NW 19 CT, así que la mayoría de los trabajos en la ciudad quedan a pocos minutos del taller.',
    homes: `<p>La mayor parte del oeste de Pembroke Pines se construyó en los años 90 y a principios de los 2000, casi todo con teja de concreto. Esos techos originales están llegando a la edad en que la membrana base (underlayment) debajo de la teja se desgasta, aunque la teja todavía se vea bien. Es la llamada más común que recibimos de comunidades como Silver Lakes, Chapel Trail, Pembroke Falls y Towngate.</p>
<p>Al este de Flamingo Road las casas son más antiguas, y se ven más <a href="/shingle-roofing">techos de shingle</a> y secciones de poca pendiente. Trabajamos en ambos.</p>`,
    local: 'Como nuestra base está aquí, por lo general podemos revisar un techo en Pembroke Pines uno o dos días después de su llamada, y antes si acaba de pasar una tormenta.',
    near: ['miramar', 'cooper-city', 'davie', 'weston'],
  },
  {
    name: 'Miramar', county: 'Broward', img: '6a6389c14717852773bfed57',
    lead: 'Miramar queda justo al sur de nuestra oficina en Pembroke Pines. Nuestras cuadrillas están sobre techos de Miramar la mayoría de las semanas del año.',
    homes: `<p>En cuestión de techos, Miramar es en realidad dos ciudades. El oeste de Miramar, en comunidades como Silver Shores, Sunset Lakes y Riviera Isles, es sobre todo teja de concreto de finales de los años 90 y de los 2000, bajo reglas de HOA sobre color y perfil.</p>
<p>El este de Miramar es más antiguo, con casas de una planta de los años 50 y 60. Allí se ven muchos más techos de <a href="/shingle-roofing">shingle arquitectónico</a> y de poca pendiente, y muchos se han reemplazado más de una vez.</p>`,
    local: 'Si su HOA tiene que aprobar el color del techo, elija uno primero en nuestro <a href="/#roof-visualizer">selector de estilos de techo</a> para tener un nombre y una foto que presentar.',
    near: ['pembroke-pines', 'hollywood', 'miami-gardens', 'cooper-city'],
  },
  {
    name: 'Hollywood', county: 'Broward', img: '65fa6c4b4d78690da4c6a428',
    lead: 'Hollywood queda a unas diez millas al este de nuestra oficina, desde los Hills hasta los Lakes y la playa.',
    homes: `<p>Hollywood tiene algunas de las viviendas más antiguas de Broward. En Hollywood Lakes y en los vecindarios cercanos al centro, muchas casas datan de los años 20 a los 50, con teja de barril, secciones de poca pendiente y bases de techo (decks) que se han parchado durante décadas. Hollywood Hills y Emerald Hills son más nuevos, con más teja y shingle.</p>
<p>Más cerca del agua, el aire salado castiga los sujetadores y los tapajuntas (flashing). El <a href="/metal-roofing">metal de junta alzada (standing seam)</a> con sujetadores ocultos resiste bien allí.</p>`,
    local: 'En una casa antigua de Hollywood revisamos la base del techo con cuidado al retirar el techo viejo. Cualquier madera podrida se le muestra y se reemplaza antes de instalar el techo nuevo.',
    near: ['pembroke-pines', 'miramar', 'davie', 'fort-lauderdale'],
  },
  {
    name: 'Davie', county: 'Broward', img: '65fa6c4b953439d8bfed7886',
    lead: 'Davie queda a poca distancia en auto al norte de nuestra oficina, y su mezcla de casas con terreno amplio y vecindarios más nuevos mantiene ocupadas a nuestras cuadrillas.',
    homes: `<p>Davie tiene más variedad que la mayoría de las ciudades de Broward. Casas estilo rancho en lotes grandes conviven con comunidades cerradas y townhomes. Los techos son igual de variados: <a href="/shingle-roofing">shingle</a> más antiguo, <a href="/tile-roofing">teja</a> de concreto en los desarrollos más nuevos y un número creciente de techos de <a href="/metal-roofing">metal de junta alzada (standing seam)</a> en casas, establos y construcciones anexas.</p>
<p>Los techos grandes y de líneas sencillas se prestan muy bien para el metal, y muchos propietarios de Davie lo eligen por su vida útil.</p>`,
    local: 'Las propiedades con varias construcciones se pueden cotizar juntas. Cuando llame, cuéntenos sobre establos, garajes y casas de huéspedes.',
    near: ['cooper-city', 'pembroke-pines', 'plantation', 'weston'],
  },
  {
    name: 'Weston', county: 'Broward', img: '6a6389c1cf9f8312dcc098ae',
    lead: 'Weston queda a unas ocho millas al noroeste de nuestra oficina. Es una de las ciudades con más teja en las que trabajamos.',
    homes: `<p>Weston es una ciudad planificada, construida en su mayoría desde finales de los años 80 hasta principios de los 2000. Casi todas las casas tienen un <a href="/tile-roofing">techo de teja</a> de concreto, y casi todas las comunidades tienen un proceso de revisión arquitectónica para los reemplazos de techo.</p>
<p>Por eso el color y el perfil son la primera decisión. Instalamos teja Westlake Royal Villa y Saxony, y ambas vienen en las mezclas de color que las comunidades de Weston suelen aprobar.</p>`,
    local: 'Obtenga por escrito el nombre y el color de la teja antes de presentar la solicitud a su asociación. Nosotros le damos ambos en el estimado.',
    near: ['davie', 'pembroke-pines', 'plantation', 'cooper-city'],
  },
  {
    name: 'Cooper City', county: 'Broward', img: '698ee2db24813c29c11d134e',
    lead: 'Cooper City colinda con Pembroke Pines por el norte. Queda a unas cinco millas de nuestra oficina.',
    homes: `<p>Cooper City creció durante los años 70, 80 y 90, así que sus techos abarcan un rango amplio de edades. Las secciones más antiguas tienen casas de una planta con <a href="/shingle-roofing">techos de shingle</a>. Comunidades como Embassy Lakes y Rock Creek son en su mayoría de <a href="/tile-roofing">teja de concreto</a>.</p>
<p>Muchos techos aquí van por su segunda o tercera cubierta. Si el suyo se reemplazó por última vez después del huracán Wilma en 2005, ya tiene la edad en que una inspección bien vale la hora que toma.</p>`,
    local: '¿No sabe si necesita una reparación o un techo nuevo? Una <a href="/roof-inspection">inspección de techo</a> se lo responde antes de que gaste nada.',
    near: ['pembroke-pines', 'davie', 'miramar', 'weston'],
  },
  {
    name: 'Plantation', county: 'Broward', img: '698ee2db899b881ac82d6069',
    lead: 'Plantation queda a unas once millas al norte de nuestra oficina, entre Davie y Sunrise.',
    homes: `<p>Gran parte de Plantation se construyó entre los años 60 y los 80. En los vecindarios del centro se ven casas de una planta con teja y <a href="/shingle-roofing">techos de shingle</a>, muchas con árboles grandes encima. Plantation Acres tiene lotes amplios y techos más grandes, y Jacaranda tiene comunidades de teja más nuevas.</p>
<p>La sombra y las hojas caídas mantienen los techos húmedos, lo que acorta la vida de los shingles y tapa las limahoyas (valleys). La limpieza y la inspección periódicas importan más aquí que en los desarrollos nuevos y despejados.</p>`,
    local: 'Un <a href="/roof-maintenance">plan de mantenimiento</a> es la forma más económica de sacarle más años a un techo bajo mucha arboleda.',
    near: ['davie', 'weston', 'fort-lauderdale', 'cooper-city'],
  },
  {
    name: 'Fort Lauderdale', county: 'Broward', img: '65f46a3f91bc71f72887a3eb',
    lead: 'Fort Lauderdale queda a unas quince millas al noreste de nuestra oficina. Trabajamos en toda la ciudad, desde los vecindarios del oeste hasta la zona frente al agua.',
    homes: `<p>Fort Lauderdale tiene de todo: casas de mediados del siglo pasado en vecindarios como Victoria Park y Coral Ridge, propiedades frente al agua a lo largo de los canales y edificios comerciales por toda la ciudad. Los techos van desde teja de barril y shingle hasta techos de poca pendiente y metal.</p>
<p>Cerca del Intracoastal y del mar, la exposición al viento y la sal son las principales preocupaciones. Instalamos sistemas aprobados para la Zona de Huracanes de Alta Velocidad, y el <a href="/metal-roofing">metal de junta alzada (standing seam)</a> es una opción sólida cerca del agua.</p>`,
    local: 'También hacemos <a href="/commercial-roofing">techos comerciales</a> en Fort Lauderdale, programados en torno al horario de su negocio.',
    near: ['hollywood', 'plantation', 'davie', 'pembroke-pines'],
  },
  {
    name: 'Hialeah', county: 'Miami-Dade', img: '6a6389c1fb06386ede002ee5',
    lead: 'Hialeah queda a unas trece millas al sur de nuestra oficina, directo por el Turnpike o la I-75.',
    homes: `<p>La mayor parte de Hialeah se construyó entre los años 50 y los 70. Las casas suelen ser de bloque de concreto y de una planta, con teja o shingle en las secciones inclinadas y techos de poca pendiente sobre ampliaciones y cocheras techadas. En muchas se han hecho trabajos por etapas a lo largo de los años.</p>
<p>Hialeah está en el condado de Miami-Dade, así que cada producto del techo necesita un Notice of Acceptance (NOA) de Miami-Dade. Los sistemas de <a href="/tile-roofing">teja</a>, <a href="/shingle-roofing">shingle</a> y <a href="/metal-roofing">metal</a> que instalamos lo tienen.</p>`,
    local: 'Los trabajos hechos por etapas suelen dejar materiales mezclados en un mismo techo. Revisamos cada sección y cotizamos el techo completo, no solo la parte que tiene la gotera.',
    near: ['miami-gardens', 'miramar', 'pembroke-pines', 'hollywood'],
  },
  {
    name: 'Miami Gardens', county: 'Miami-Dade', img: '698ee2db899b887ae62d6068',
    lead: 'Miami Gardens queda justo al otro lado de la línea del condado desde Miramar, a unas ocho millas de nuestra oficina.',
    homes: `<p>Miami Gardens es en su mayoría casas de una planta de los años 50 a los 70. El <a href="/shingle-roofing">shingle arquitectónico</a> es el techo más común, junto con teja más antigua y secciones de poca pendiente. Muchos de estos techos se reemplazaron por última vez después de la temporada de huracanes de 2005 y ya les toca.</p>
<p>La ciudad está en el condado de Miami-Dade, dentro de la Zona de Huracanes de Alta Velocidad. Tanto los productos como la instalación tienen que cumplir esa norma, que es la norma con la que construimos en cada trabajo.</p>`,
    local: 'Un techo más nuevo puede bajar su prima de seguro contra viento. Pregúntenos por los documentos que su aseguradora necesita después del trabajo.',
    near: ['miramar', 'hialeah', 'pembroke-pines', 'hollywood'],
  },
];

const titleOf = (name) => {
  // Pembroke Pines is also the home page's city, so its page gets its own title.
  if (name === 'Pembroke Pines') return 'Reemplazo de Techos en Pembroke Pines | Rockstar Roofing';
  const full = `Contratista de Techos en ${name}, FL | Rockstar Roofing`;
  return full.length <= 62 ? full : `Techos en ${name}, FL | Rockstar Roofing`;
};

const slugOf = (name) => `roofing-${name.toLowerCase().replace(/ /g, '-')}`;

export const CITY_PAGES_ES = CITIES.map((c) => ({
  slug: slugOf(c.name),
  label: `Techos en ${c.name}`,
  kind: 'city',
  city: c.name,
  // Fort Lauderdale would run to 63 characters with the full pattern, so it takes the short form.
  title: titleOf(c.name),
  desc: `Techos en ${c.name}, FL: reemplazo, reparación e inspección. Techero licenciado de Pembroke Pines. Teja, shingle y metal. Estimados gratis: (954) 559-1847`,
  h1: `Contratista de techos en ${c.name}, FL`,
  lead: c.lead,
  img: c.img,
  imgAlt: `Techo instalado por Rockstar Roofing cerca de ${c.name}, Florida`,
  facts: [['Ciudad', `${c.name}, FL`], ['Condado', c.county], ['Estimados', 'Gratis'], ['Emergencias por tormenta', 'Respuesta en 24 horas']],
  body: `
<h2>Los techos que vemos en ${c.name}</h2>
${c.homes}

<h2>Lo que hacemos en ${c.name}</h2>
<ul>
  <li><a href="/roof-replacement">Reemplazo de techo</a>, por lo general terminado en uno a tres días</li>
  <li><a href="/roof-repair">Reparación de techos</a> por goteras y daños de tormenta</li>
  <li><a href="/roof-inspection">Inspecciones de techo</a> para compradores, vendedores y aseguradoras</li>
  <li><a href="/roof-maintenance">Planes de mantenimiento</a> que evitan que los problemas pequeños crezcan</li>
  <li>Techos <a href="/residential-roofing">residenciales</a> y <a href="/commercial-roofing">comerciales</a></li>
</ul>
<p>${c.local}</p>

<h2>Permisos y código en ${c.name}</h2>
<p>${c.name} está en el condado de ${c.county}, parte de la Zona de Huracanes de Alta Velocidad de Florida. Un cambio de techo necesita un permiso del departamento de construcción de la ciudad e inspecciones durante el trabajo. Nosotros sacamos el permiso, programamos las inspecciones y lo cerramos, para que usted no tenga que tratar con la ciudad.</p>

<h2>Zonas cercanas que atendemos</h2>
<ul class="pg-cities">
  ${c.near.map((s) => `<li><a href="/roofing-${s}">${CITIES.find((x) => slugOf(x.name) === `roofing-${s}`).name}</a></li>`).join('')}
  <li><a href="/service-areas">Todas las zonas de servicio</a></li>
</ul>`,
  faqs: [
    [`¿Ofrecen estimados de techo gratis en ${c.name}?`, `Sí. Los estimados en ${c.name} son gratis y sin compromiso. Llame al (954) 559-1847 para agendar el suyo.`],
    [`¿Qué tan lejos está Rockstar Roofing de ${c.name}?`, c.name === 'Pembroke Pines' ? 'Nuestra oficina está en Pembroke Pines, en 13791 NW 19 CT.' : `Nuestra oficina está en 13791 NW 19 CT, en Pembroke Pines. ${c.name} está dentro de nuestra zona de servicio principal, a unas 20 millas o menos de la oficina.`],
    [`¿Necesito un permiso para reemplazar un techo en ${c.name}?`, `Sí. Los reemplazos de techo en ${c.name} necesitan un permiso de construcción e inspecciones. Nosotros nos encargamos del permiso y de las inspecciones como parte del trabajo.`],
    [`¿Qué tipos de techo instalan en ${c.name}?`, 'Teja de concreto Westlake Royal, shingles arquitectónicos GAF Timberline HDZ y metal de junta alzada (standing seam) Drexel Metals. Todos están aprobados para la Zona de Huracanes de Alta Velocidad.'],
  ],
  related: ['service-areas', 'roof-replacement', 'roof-repair', 'roof-inspection'],
}));
