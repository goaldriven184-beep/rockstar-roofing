// City pages for the core service area: roughly 20 miles around the Pembroke Pines office.
// Each entry carries its own copy so the pages are not near-duplicates of one another.

export const CORE_CITIES = [
  'Pembroke Pines', 'Miramar', 'Cooper City', 'Southwest Ranches', 'Davie', 'Weston', 'Hollywood',
  'Plantation', 'Sunrise', 'Fort Lauderdale', 'Dania Beach', 'Hallandale Beach', 'Lauderhill', 'Tamarac',
  'Miami Gardens', 'Miami Lakes', 'Hialeah', 'Aventura', 'North Miami', 'Doral',
];

const CITIES = [
  {
    name: 'Pembroke Pines', county: 'Broward', title: 'Local Roofers in Pembroke Pines, FL | Neighborhood Guide', h1: 'Local roofers in Pembroke Pines, FL', img: '6a6389c1dc245b884fb66de1',
    lead: 'Pembroke Pines is home base. Our office is on NW 19 CT, so most jobs in the city are a few minutes from the shop.',
    homes: `<p>Most of west Pembroke Pines was built in the 1990s and early 2000s, almost all of it with concrete tile. Those original roofs are now reaching the age where the underlayment beneath the tile wears out, even when the tile itself still looks fine. That is the most common call we get from communities like Silver Lakes, Chapel Trail, Pembroke Falls and Towngate.</p>
<p>East of Flamingo Road the homes are older, and you see more <a href="/shingle-roofing">shingle roofs</a> and low-slope sections. We work on both.</p>`,
    local: 'Because we are based here, we can usually look at a roof in Pembroke Pines within a day or two of your call, and sooner after a storm.',
    near: ['miramar', 'cooper-city', 'davie', 'weston'],
  },
  {
    name: 'Miramar', county: 'Broward', img: '6a6389c14717852773bfed57',
    lead: 'Miramar sits directly south of our Pembroke Pines office. Our crews are on Miramar roofs most weeks of the year.',
    homes: `<p>Miramar is really two cities when it comes to roofs. West Miramar, in communities such as Silver Shores, Sunset Lakes and Riviera Isles, is mostly concrete tile from the late 1990s and 2000s, under HOA rules on color and profile.</p>
<p>East Miramar is older, with single-story homes from the 1950s and 60s. There you see far more <a href="/shingle-roofing">architectural shingle</a> and low-slope roofs, and many have been re-roofed more than once.</p>`,
    local: 'If your HOA needs to approve a roof color, pick one in our <a href="/#roof-visualizer">roof style picker</a> first so you have a name and a photo to submit.',
    near: ['pembroke-pines', 'hollywood', 'miami-gardens', 'cooper-city'],
  },
  {
    name: 'Hollywood', county: 'Broward', img: '65fa6c4b4d78690da4c6a428',
    lead: 'Hollywood is about ten miles east of our office, from the Hills to the Lakes and the beach.',
    homes: `<p>Hollywood has some of the oldest housing in Broward. In Hollywood Lakes and the neighborhoods near downtown, many homes date from the 1920s to the 1950s, with barrel tile, low-slope sections and roof decks that have been patched over decades. Hollywood Hills and Emerald Hills are newer, with more tile and shingle.</p>
<p>Closer to the water, salt air is hard on fasteners and flashing. <a href="/metal-roofing">Standing seam metal</a> with concealed fasteners holds up well there.</p>`,
    local: 'On an older Hollywood home we check the deck carefully during tear-off. Any rotted wood is shown to you and replaced before the new roof goes on.',
    near: ['pembroke-pines', 'miramar', 'davie', 'fort-lauderdale'],
  },
  {
    name: 'Davie', county: 'Broward', img: '65fa6c4b953439d8bfed7886',
    lead: 'Davie is a short drive north of our office, and its mix of acreage homes and newer neighborhoods keeps our crews busy.',
    homes: `<p>Davie has more variety than most Broward towns. Ranch-style homes on large lots sit next to gated communities and townhomes. Roofs are just as mixed: older <a href="/shingle-roofing">shingle</a>, concrete <a href="/tile-roofing">tile</a> in the newer developments, and a growing number of <a href="/metal-roofing">standing seam metal</a> roofs on homes, barns and outbuildings.</p>
<p>Large, simple rooflines are well suited to metal, and many Davie owners choose it for the lifespan.</p>`,
    local: 'Properties with several buildings can be quoted together. Tell us about barns, garages and guest houses when you call.',
    near: ['cooper-city', 'pembroke-pines', 'plantation', 'weston'],
  },
  {
    name: 'Weston', county: 'Broward', img: '6a6389c1cf9f8312dcc098ae',
    lead: 'Weston is about eight miles northwest of our office. It is one of the most tile-heavy cities we work in.',
    homes: `<p>Weston is a master-planned city, built mostly from the late 1980s through the early 2000s. Nearly every home has a concrete <a href="/tile-roofing">tile roof</a>, and nearly every community has an architectural review process for roof replacements.</p>
<p>That makes color and profile the first decision. We install Westlake Royal Villa and Saxony tile, both of which come in the blends Weston communities commonly approve.</p>`,
    local: 'Get the tile name and color in writing before you submit to your association. We give you both on the estimate.',
    near: ['davie', 'pembroke-pines', 'plantation', 'cooper-city'],
  },
  {
    name: 'Cooper City', county: 'Broward', img: '698ee2db24813c29c11d134e',
    lead: 'Cooper City borders Pembroke Pines to the north. It is about five miles from our office.',
    homes: `<p>Cooper City grew through the 1970s, 80s and 90s, so its roofs cover a wide age range. Older sections have single-story homes with <a href="/shingle-roofing">shingle roofs</a>. Communities such as Embassy Lakes and Rock Creek are mostly <a href="/tile-roofing">concrete tile</a>.</p>
<p>Many roofs here are on their second or third covering. If yours was last replaced after Hurricane Wilma in 2005, it is at the age where an inspection is worth the hour.</p>`,
    local: 'Not sure whether you need a repair or a new roof? A <a href="/roof-inspection">roof inspection</a> answers that before you spend anything.',
    near: ['pembroke-pines', 'davie', 'miramar', 'weston'],
  },
  {
    name: 'Plantation', county: 'Broward', img: '698ee2db899b881ac82d6069',
    lead: 'Plantation is about eleven miles north of our office, between Davie and Sunrise.',
    homes: `<p>Much of Plantation was built from the 1960s to the 1980s. In the central neighborhoods you see single-story homes with tile and <a href="/shingle-roofing">shingle roofs</a>, many with mature trees overhead. Plantation Acres has large lots and bigger roofs, and Jacaranda has newer tile communities.</p>
<p>Shade and leaf litter keep roofs damp, which shortens the life of shingles and clogs valleys. Regular cleaning and inspection matter more here than in open, newer developments.</p>`,
    local: 'A <a href="/roof-maintenance">maintenance plan</a> is the cheapest way to get more years from a roof under heavy tree cover.',
    near: ['davie', 'weston', 'fort-lauderdale', 'cooper-city'],
  },
  {
    name: 'Fort Lauderdale', county: 'Broward', img: '65f46a3f91bc71f72887a3eb',
    lead: 'Fort Lauderdale is about fifteen miles northeast of our office. We work across the city, from the western neighborhoods to the waterfront.',
    homes: `<p>Fort Lauderdale has everything: mid-century homes in neighborhoods like Victoria Park and Coral Ridge, waterfront properties along the canals, and commercial buildings throughout. Roofs range from barrel tile and shingle to low-slope and metal.</p>
<p>Near the Intracoastal and the ocean, wind exposure and salt are the main concerns. We install systems approved for the High-Velocity Hurricane Zone, and <a href="/metal-roofing">standing seam metal</a> is a strong choice close to the water.</p>`,
    local: 'We also handle <a href="/commercial-roofing">commercial roofing</a> in Fort Lauderdale, scheduled around your business hours.',
    near: ['hollywood', 'plantation', 'davie', 'pembroke-pines'],
  },
  {
    name: 'Hialeah', county: 'Miami-Dade', img: '6a6389c1fb06386ede002ee5',
    lead: 'Hialeah is about thirteen miles south of our office, straight down the Turnpike or I-75.',
    homes: `<p>Most of Hialeah was built between the 1950s and the 1970s. Homes are typically single-story concrete block, with tile or shingle on the sloped sections and low-slope roofs over additions and carports. Many have had work done in stages over the years.</p>
<p>Hialeah is in Miami-Dade County, so every product on the roof needs a Miami-Dade Notice of Acceptance. The <a href="/tile-roofing">tile</a>, <a href="/shingle-roofing">shingle</a> and <a href="/metal-roofing">metal</a> systems we install all have one.</p>`,
    local: 'Work done in stages often means mixed materials on one roof. We look at every section and quote the whole roof, not just the part that is leaking.',
    near: ['miami-gardens', 'miramar', 'pembroke-pines', 'hollywood'],
  },
  {
    name: 'Miami Gardens', county: 'Miami-Dade', img: '698ee2db899b887ae62d6068',
    lead: 'Miami Gardens is just across the county line from Miramar, about eight miles from our office.',
    homes: `<p>Miami Gardens is mostly single-story homes from the 1950s through the 1970s. <a href="/shingle-roofing">Architectural shingle</a> is the most common roof, along with older tile and low-slope sections. Many of these roofs were last replaced after the 2005 hurricane season and are now due.</p>
<p>The city is in Miami-Dade County, inside the High-Velocity Hurricane Zone. Products and installation both have to meet that standard, which is the standard we build to on every job.</p>`,
    local: 'A newer roof can lower your wind insurance premium. Ask us about the documents your insurer needs after the job.',
    near: ['miramar', 'hialeah', 'pembroke-pines', 'hollywood'],
  },
];

const slugOf = (name) => `roofing-${name.toLowerCase().replace(/ /g, '-')}`;

export const CITY_PAGES = CITIES.map((c) => ({
  slug: slugOf(c.name),
  label: `Roofing in ${c.name}`,
  kind: 'city',
  city: c.name,
  title: c.title || `Roofing Contractor in ${c.name}, FL | Rockstar Roofing`,
  desc: `Roof replacement, repair and inspection in ${c.name}, FL from a licensed Pembroke Pines roofer. Tile, shingle and metal. Free estimates: (954) 559-1847.`,
  h1: c.h1 || `Roofing contractor in ${c.name}, FL`,
  lead: c.lead,
  img: c.img,
  imgAlt: `Roof installed by Rockstar Roofing near ${c.name}, Florida`,
  facts: [['City', `${c.name}, FL`], ['County', c.county], ['Estimates', 'Free'], ['Storm emergencies', '24-hour response']],
  body: `
<h2>Roofs we see in ${c.name}</h2>
${c.homes}

<h2>What we do in ${c.name}</h2>
<ul>
  <li><a href="/roof-replacement">Roof replacement</a>, usually finished in one to three days</li>
  <li><a href="/roof-repair">Roof repair</a> for leaks and storm damage</li>
  <li><a href="/roof-inspection">Roof inspections</a> for buyers, sellers and insurers</li>
  <li><a href="/roof-maintenance">Maintenance plans</a> that keep small problems small</li>
  <li><a href="/residential-roofing">Residential</a> and <a href="/commercial-roofing">commercial</a> roofing</li>
</ul>
<p>${c.local}</p>

<h2>Permits and code in ${c.name}</h2>
<p>${c.name} is in ${c.county} County, part of Florida's High-Velocity Hurricane Zone. A re-roof needs a permit from the city's building department and inspections during the job. We pull the permit, schedule the inspections and close it out, so you do not have to deal with the city.</p>

<h2>Nearby areas we cover</h2>
<ul class="pg-cities">
  ${c.near.map((s) => `<li><a href="/roofing-${s}">${CITIES.find((x) => slugOf(x.name) === `roofing-${s}`).name}</a></li>`).join('')}
  <li><a href="/service-areas">All service areas</a></li>
</ul>`,
  faqs: [
    [`Do you offer free roof estimates in ${c.name}?`, `Yes. Estimates in ${c.name} are free and come with no obligation. Call (954) 559-1847 to book one.`],
    [`How far is Rockstar Roofing from ${c.name}?`, c.name === 'Pembroke Pines' ? 'Our office is in Pembroke Pines, at 13791 NW 19 CT.' : `Our office is at 13791 NW 19 CT in Pembroke Pines. ${c.name} is inside our main service area, within about 20 miles of the office.`],
    [`Do I need a permit to replace a roof in ${c.name}?`, `Yes. Roof replacements in ${c.name} need a building permit and inspections. We handle the permit and the inspections as part of the job.`],
    [`Which roof types do you install in ${c.name}?`, 'Westlake Royal concrete tile, GAF Timberline HDZ architectural shingles and Drexel Metals standing seam metal. All are approved for the High-Velocity Hurricane Zone.'],
  ],
  related: ['service-areas', 'roof-replacement', 'roof-repair', 'roof-inspection'],
}));
