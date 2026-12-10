// Content pages. build.mjs renders each entry through one template, so every page gets
// the same heading structure, breadcrumbs, structured data, FAQ and related links.
// Body HTML starts at <h2>; the template supplies the single <h1>.

export const NAV_GROUPS = {
  services: ['roof-replacement', 'roof-repair', 'roof-inspection', 'roof-maintenance', 'residential-roofing', 'commercial-roofing'],
  types: ['tile-roofing', 'shingle-roofing', 'metal-roofing'],
};

export const COLORS = {
  tile: [
    ['Westlake Villa 900', 'Espresso Blend', '6a6389c14717852773bfed57'],
    ['Westlake Villa 900', 'Sterling', '6a6389c1c1506d2c5f151bf5'],
    ['Westlake Villa 900', 'Gold Dust Blend', '6a6389c1cf9f8312dcc098ae'],
    ['Westlake Villa 900', 'Arizona Clay', '6a6389c1dc245b884fb66de1'],
    ['Westlake Villa 900', 'Casa Grande Blend', '65ef582260dfe6f458896da8'],
    ['Westlake Saxony 900', 'Dark Charcoal', '6a6389c1fb06386ede002ee5'],
    ['Westlake Saxony 900', 'Espresso Blend', '6a6389c2cf9f8312dcc098da'],
  ],
  shingle: [
    ['GAF Timberline HDZ', 'Shakewood', '65fa6c4b4d78690da4c6a428'],
    ['GAF Timberline HDZ', 'Charcoal Gray', '65f46a3f8fbeaee851487200'],
    ['GAF Timberline HDZ', 'Pewter Gray', '698ee2db899b881ac82d6069'],
    ['GAF Timberline HDZ', 'Barkwood', '698ee2db24813c29c11d134e'],
    ['GAF Timberline HDZ', 'Birchwood', '698ee2db899b887ae62d6068'],
    ['GAF Timberline HDZ', 'Hickory', '698ee2db772de914e2a37f1a'],
  ],
  metal: [
    ['Drexel 150SS', 'Antique Bronze', '65fa6c4b953439d8bfed7886'],
    ['Drexel 150SS', 'Charcoal Gray', '65f46a3f91bc71f72887a3eb'],
    ['Drexel 150SS', 'Medium Bronze', '65f46a3f963a1960dda9ab04'],
    ['Drexel 150SS', 'Midnight Bronze', '65f46a3f0013ad1a079a6432'],
    ['Drexel 150SS', 'Slate Gray', '65fa71804d78693f65c6a59d'],
    ['Drexel 150SS', 'Dark Bronze', '65fa6c4b1a91951ea78c2f09'],
  ],
};

export const PAGES = [
  {
    slug: 'roof-replacement',
    label: 'Roof Replacement',
    title: 'Roof Replacement in Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Tile, shingle and metal roof replacement in Miami-Dade, Broward and Palm Beach. Most re-roofs finish in 1 to 3 days. Licensed and insured. Call (954) 559-1847 for a free estimate.',
    h1: 'Roof replacement in South Florida, finished in days, not weeks',
    lead: 'When a roof is past repair, we take it down to the deck and build it back as a complete system: tile, shingle or standing seam metal, approved for the wind zone your home sits in.',
    img: '698ee22a24813c8c851ca7e2',
    imgAlt: 'New roof installed on a South Florida home by Rockstar Roofing',
    facts: [['Typical job', '1 to 3 days on site'], ['Systems', 'Tile, shingle, metal'], ['Estimate', 'Free, no obligation'], ['Financing', '0% options available']],
    body: `
<h2>Signs your roof is past repairing</h2>
<p>Age is the first clue. In South Florida sun, asphalt shingles usually last 15 to 25 years. Concrete tile can last 50 years or more, but the underlayment beneath it wears out sooner, and that layer is what keeps water out.</p>
<p>These are the signs we look for on an inspection:</p>
<ul>
  <li>Leaks that come back after they have been repaired</li>
  <li>Shingles that are curling, cracked or losing their granules</li>
  <li>Cracked or slipped tiles with brittle underlayment showing beneath</li>
  <li>Soft or sagging areas in the roof deck</li>
  <li>An insurer asking for a newer roof before it will renew the policy</li>
</ul>
<p>If the damage is limited to one area and the rest of the roof is sound, a <a href="/roof-repair">roof repair</a> is usually the better spend. A <a href="/roof-inspection">roof inspection</a> tells you which side of that line you are on.</p>

<h2>What happens on your roof, step by step</h2>
<ol>
  <li><strong>Estimate.</strong> We measure the roof, check the deck and attic where we can, and price the systems that suit the house.</li>
  <li><strong>Material and color.</strong> You choose between <a href="/tile-roofing">tile</a>, <a href="/shingle-roofing">shingle</a> and <a href="/metal-roofing">metal</a>, then pick a color.</li>
  <li><strong>Tear-off.</strong> The old roof comes off down to the wood deck. Damaged decking is replaced.</li>
  <li><strong>Dry-in.</strong> New underlayment and flashing go on so the house is watertight.</li>
  <li><strong>Installation.</strong> The finished roof is installed to the manufacturer's approved method.</li>
  <li><strong>Cleanup.</strong> Debris is hauled away and the property is cleared.</li>
</ol>
<p>Most replacements are finished in one to three days. Tile roofs and larger or steeper homes take longer.</p>

<h2>Tile, shingle or metal: choosing your new roof</h2>
<p>We install one product line in each category, chosen because it carries the approvals South Florida requires. You can compare them in detail on our <a href="/manufacturers">manufacturers page</a>.</p>
<h3>Concrete tile</h3>
<p>Westlake Royal tile is rated for winds up to 180 mph, carries Class A fire and Class 4 impact ratings, and is expected to last 50 years or more.</p>
<h3>Architectural shingle</h3>
<p>GAF Timberline HDZ has the lowest upfront cost. Installed as a system it resists winds of 130 to 150 mph and comes with a 25-year algae warranty.</p>
<h3>Standing seam metal</h3>
<p>Drexel Metals 150SS uses Galvalume steel with no exposed fasteners, works on slopes as low as 2:12, and carries a 35-year non-prorated warranty.</p>

<h2>Building code in Miami-Dade, Broward and Palm Beach</h2>
<p>Miami-Dade and Broward counties make up Florida's High-Velocity Hurricane Zone, which has the strictest roofing rules in the state. Roofing products used there need a Miami-Dade Notice of Acceptance or Florida Product Approval for that zone. Every product we install has it, which also keeps permits and inspections straightforward in Palm Beach County.</p>`,
    faqs: [
      ['How long does a roof replacement take?', 'Most roof replacements we do are completed in one to three days. Tile roofs, large homes and steep or complex roofs can take longer, and weather can add a day.'],
      ['How much does a new roof cost in South Florida?', 'It depends on the size and slope of the roof, the material you choose and the condition of the wood deck underneath. Shingle is the least expensive system, tile and metal cost more and last longer. We give free written estimates, so the quickest way to get a real number is to call (954) 559-1847.'],
      ['Can I finance a roof replacement?', 'Yes. We offer financing, including 0% options, so the cost of a new roof can be spread out. Ask about current terms when you call.'],
      ['Should I repair or replace my roof?', 'Repair makes sense when the damage is limited and the rest of the roof still has years left. Replacement makes sense when the roof is near the end of its life, leaks keep returning, or an insurer will not renew because of the roof age.'],
    ],
    related: ['roof-repair', 'roof-inspection', 'tile-roofing', 'shingle-roofing', 'metal-roofing'],
  },
  {
    slug: 'roof-repair',
    label: 'Roof Repair',
    title: 'Roof Repair in Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Roof leak and storm damage repair in Miami-Dade, Broward and Palm Beach. Tile, shingle and metal roofs. 24-hour response for storm emergencies. Call (954) 559-1847.',
    h1: 'Roof repair in South Florida that fixes the leak at its source',
    lead: 'A leak rarely starts where the stain shows up. We trace water back to its source, fix that, and tell you plainly how much life the rest of the roof has left.',
    img: 'photo-1635424824849-1b09bdcc55b1',
    imgAlt: 'Roofer repairing a damaged section of roof',
    facts: [['Storm emergencies', '24-hour response'], ['Roof types', 'Tile, shingle, metal'], ['Estimate', 'Free'], ['Hours', 'Mon to Fri, 8am to 6pm']],
    body: `
<h2>Roof problems we fix every week</h2>
<ul>
  <li><strong>Active leaks.</strong> Water stains on a ceiling, damp insulation or drips during heavy rain.</li>
  <li><strong>Wind damage.</strong> Lifted, creased or missing shingles, and tiles that have shifted or blown off.</li>
  <li><strong>Cracked or broken tile.</strong> Often caused by foot traffic, falling branches or impact.</li>
  <li><strong>Flashing failures.</strong> Around chimneys, skylights, vents and where a roof meets a wall.</li>
  <li><strong>Worn underlayment.</strong> The waterproof layer under tile that fails long before the tile does.</li>
  <li><strong>Soft or rotted decking.</strong> Wood that has been wet for a while and no longer holds fasteners.</li>
</ul>

<h2>What happens when we come out</h2>
<ol>
  <li><strong>Call us.</strong> Tell us what you are seeing and when it started.</li>
  <li><strong>We find the source.</strong> We check the roof surface, flashing and, where possible, the attic.</li>
  <li><strong>You get a clear answer.</strong> What is wrong, what it takes to fix, and whether the roof is otherwise healthy.</li>
  <li><strong>We make the repair.</strong> Using materials that match the existing roof as closely as possible.</li>
</ol>

<h2>After a storm: what to do first</h2>
<p>We respond to storm emergencies within 24 hours. Until we arrive, there are a few safe things you can do:</p>
<ul>
  <li>Stay off the roof. Wet tile and shingles are slippery, and damaged decking may not hold weight.</li>
  <li>Move belongings and catch water inside the house.</li>
  <li>Take photos of the damage from the ground and inside. Your insurer will ask for them.</li>
  <li>Write down the date and time the damage happened.</li>
</ul>

<h2>When a repair would be money wasted</h2>
<p>A repair is worth doing when the damage is local and the surrounding roof is sound. If the roof is at the end of its life, patching it buys little time. In that case we will say so and price a <a href="/roof-replacement">roof replacement</a> alongside the repair so you can compare.</p>
<p>To avoid surprise repairs, a yearly <a href="/roof-inspection">roof inspection</a> or a <a href="/roof-maintenance">maintenance plan</a> catches small problems while they are still cheap.</p>`,
    faqs: [
      ['How quickly can you come out for a roof leak?', 'For storm emergencies we respond within 24 hours. For other leaks, call (954) 559-1847 during business hours, Monday to Friday 8am to 6pm, and we will schedule the earliest visit available.'],
      ['Can you repair a tile roof without replacing it?', 'Often, yes. Individual cracked or slipped tiles can be replaced, and a leaking section can be lifted, given new underlayment and re-laid. If the underlayment has failed across the whole roof, replacement is usually the better value.'],
      ['Will you match my existing shingles or tile?', 'We match as closely as the current product ranges allow. Roofs fade in the sun, so a new piece can look slightly different at first, and some older tile profiles are no longer made.'],
      ['Do you work on storm damage?', 'Yes. We repair wind and storm damage on tile, shingle and metal roofs, and we can document what we find so you have a record for your insurance claim.'],
    ],
    related: ['roof-replacement', 'roof-inspection', 'roof-maintenance', 'service-areas'],
  },
  {
    slug: 'roof-inspection',
    label: 'Roof Inspection',
    title: 'Roof Inspection in Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Roof inspections for homeowners, buyers and sellers in Miami-Dade, Broward and Palm Beach. Find leaks and storm damage early. Call (954) 559-1847.',
    h1: 'Roof inspections in South Florida: know what your roof has left',
    lead: 'An inspection answers three questions: what condition the roof is in, what needs attention now, and roughly how many years it has left.',
    img: 'photo-1635424709870-cdc6e64f0e20',
    imgAlt: 'Roofer inspecting a roof surface',
    facts: [['Covers', 'Surface, flashing, deck'], ['Roof types', 'Tile, shingle, metal'], ['Best time', 'Before hurricane season'], ['Estimate', 'Free on any repair found']],
    body: `
<h2>When an inspection is worth the hour</h2>
<ul>
  <li>Before hurricane season, which runs from June 1 to November 30</li>
  <li>After a hurricane, tropical storm or hail</li>
  <li>When you are buying or selling a home</li>
  <li>When your insurer asks about the age or condition of the roof</li>
  <li>When you notice a stain, a musty smell in the attic or debris from the roof in the yard</li>
  <li>Once a year if the roof is more than ten years old</li>
</ul>

<h2>What we check, from ridge to gutter</h2>
<h3>The roof surface</h3>
<p>Cracked, slipped or missing tiles. Shingles that are lifted, curled or bald. Dents, loose seams or corrosion on metal panels.</p>
<h3>Flashing and penetrations</h3>
<p>Most leaks start at an edge or an opening. We check valleys, vents, skylights, chimneys and the joints where a roof meets a wall.</p>
<h3>Drainage</h3>
<p>Blocked gutters and valleys hold water against the roof. On low slopes we look for places where water ponds.</p>
<h3>Deck and attic</h3>
<p>Where there is access, we look for water staining, soft wood and daylight coming through.</p>

<h2>What you walk away with</h2>
<p>You get a plain explanation of what we found and what we recommend. That is usually one of three things: nothing needed, a <a href="/roof-repair">repair</a>, or a plan for <a href="/roof-replacement">replacement</a>. If you want the roof checked on a schedule, our <a href="/roof-maintenance">maintenance plans</a> include regular inspections.</p>

<h2>Inspections and insurance</h2>
<p>Florida insurers often ask for a wind mitigation inspection or a four-point inspection before they write or renew a policy. Those are separate reports completed on state forms by a qualified inspector. Our roof inspection is about the condition of the roof and what it needs. If one of those reports has flagged your roof, we can assess the issue and price the work to correct it.</p>`,
    faqs: [
      ['How often should a roof be inspected in Florida?', 'Once a year is a sensible baseline, ideally before hurricane season starts on June 1, and again after any major storm. Older roofs benefit most from regular checks.'],
      ['How long does a roof inspection take?', 'For a typical single-family home it usually takes under an hour. Larger, steeper or more complex roofs take longer.'],
      ['Can you inspect a roof I am about to buy?', 'Yes. We inspect roofs for buyers and sellers and explain the condition and the likely remaining life, so the roof does not become a surprise after closing.'],
      ['Do I need to be home during the inspection?', 'Not for the outside of the roof. If we need to look at the attic or at stains on a ceiling, someone will need to let us in.'],
    ],
    related: ['roof-maintenance', 'roof-repair', 'roof-replacement', 'residential-roofing'],
  },
  {
    slug: 'roof-maintenance',
    label: 'Roof Maintenance',
    title: 'Roof Maintenance Plans | Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Roof maintenance plans for homes and businesses in Miami-Dade, Broward and Palm Beach: scheduled inspections, minor repairs and debris clearing. Call (954) 559-1847.',
    h1: 'Roof maintenance in South Florida that adds years to your roof',
    lead: 'Heat, salt air, summer downpours and algae wear roofs out faster here than almost anywhere in the country. Regular upkeep is what gets a roof to its full lifespan.',
    img: 'photo-1633759593085-1eaeb724fc88',
    imgAlt: 'Roofer carrying out maintenance on a roof',
    facts: [['Includes', 'Scheduled inspections'], ['For', 'Homes and businesses'], ['Roof types', 'Tile, shingle, metal'], ['Plans', 'Tailored to the roof']],
    body: `
<h2>What we do on every maintenance visit</h2>
<ul>
  <li><strong>Inspection.</strong> The same checks as a full <a href="/roof-inspection">roof inspection</a>, repeated on a schedule so changes are noticed.</li>
  <li><strong>Debris clearing.</strong> Leaves and branches are removed from valleys, gutters and drains so water can run off.</li>
  <li><strong>Sealant and flashing.</strong> Sealant around vents and flashing dries out in the sun. We check it and renew it where it has failed.</li>
  <li><strong>Minor repairs.</strong> A slipped tile, a lifted shingle or a loose fastener is put right before it becomes a leak.</li>
  <li><strong>A record.</strong> You know what was checked and what was done on each visit.</li>
</ul>

<h2>Why maintenance pays for itself</h2>
<p>Small roof problems are cheap. A cracked tile costs little to replace. Left alone through a rainy season, it lets water reach the underlayment, then the deck, then the ceiling, and the bill grows at every step.</p>
<p>Maintenance also protects paperwork. Manufacturer warranties generally expect a roof to be looked after, and insurers ask about roof condition at renewal. A roof with a maintenance history is easier to defend on both counts.</p>

<h2>What your roof type needs</h2>
<h3>Tile</h3>
<p>Replace cracked and slipped tiles, keep valleys clear and watch the underlayment as the roof ages.</p>
<h3>Shingle</h3>
<p>Check for lifted or creased shingles after wind, granule loss and algae staining.</p>
<h3>Metal</h3>
<p>Check seams, fasteners at trim and flashing, and clear anything that traps moisture against the panels.</p>

<h2>A plan built around your building</h2>
<p>A newer home may only need a yearly visit. An older roof, a roof under heavy tree cover or a <a href="/commercial-roofing">commercial building</a> may need more. Call us and we will recommend a schedule that fits the roof you have.</p>`,
    faqs: [
      ['How often should a roof be maintained?', 'At least once a year for most homes, ideally before hurricane season. Older roofs, roofs under trees and commercial roofs often need two visits a year.'],
      ['Does maintenance extend the life of a roof?', 'Yes. Most roofs that fail early do so because a small, fixable problem was left until water reached the deck. Regular checks and minor repairs prevent that.'],
      ['Should I pressure wash my roof?', 'High-pressure washing can strip granules from shingles and crack or dislodge tiles. If a roof needs cleaning, use a low-pressure method and stay off the roof yourself.'],
      ['Do you offer maintenance for commercial buildings?', 'Yes. We set up maintenance plans for commercial properties with a visit schedule that suits the size and type of roof.'],
    ],
    related: ['roof-inspection', 'roof-repair', 'commercial-roofing', 'residential-roofing'],
  },
  {
    slug: 'residential-roofing',
    label: 'Residential Roofing',
    title: 'Residential Roofing in Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Residential roofing in Miami-Dade, Broward and Palm Beach: new roofs, replacements, repairs and inspections for tile, shingle and metal. Licensed and insured. Call (954) 559-1847.',
    h1: 'Residential roofing in South Florida from a crew your neighbors recommend',
    lead: 'More than 660 homeowners have given us five stars on Google. We replace, repair and look after roofs on houses, townhomes and villas from our base in Pembroke Pines.',
    img: '698ee2db24813c29c11d134e',
    imgAlt: 'South Florida home with a GAF Timberline HDZ shingle roof in Barkwood',
    facts: [['License', 'CCC1333039'], ['Google rating', '5.0 from 663 reviews'], ['Experience', '24 years combined'], ['Estimate', 'Free']],
    body: `
<h2>What we can do for your home</h2>
<ul>
  <li><a href="/roof-replacement">Roof replacement</a> when a roof has reached the end of its life</li>
  <li><a href="/roof-repair">Roof repair</a> for leaks, storm damage and broken tile</li>
  <li><a href="/roof-inspection">Roof inspections</a> before hurricane season or a home sale</li>
  <li><a href="/roof-maintenance">Maintenance plans</a> that keep a roof healthy between major work</li>
</ul>

<h2>The three roofs we put on South Florida homes</h2>
<p>We install three systems. Each one is approved for use in the High-Velocity Hurricane Zone.</p>
<h3><a href="/tile-roofing">Tile roofing</a></h3>
<p>The classic South Florida roof. Westlake Royal concrete tile is rated for 180 mph winds and is expected to last 50 years or more.</p>
<h3><a href="/shingle-roofing">Shingle roofing</a></h3>
<p>GAF Timberline HDZ architectural shingles. The most affordable way to get a fully approved, warrantied roof.</p>
<h3><a href="/metal-roofing">Metal roofing</a></h3>
<p>Drexel Metals standing seam panels in Galvalume steel. Long-lasting, low-maintenance and suited to coastal air.</p>

<h2>HOA rules, color and curb appeal</h2>
<p>Many South Florida communities set rules on roof material and color. Check your HOA guidelines before choosing, then use the <a href="/#roof-visualizer">roof style picker</a> to compare colors, or the <a href="/before-and-after">before and after visualizer</a> to see a new roof on a house.</p>

<h2>Why homeowners call us</h2>
<ul>
  <li>State-certified roofing contractor, license CCC1333039, fully insured</li>
  <li>A 5.0 Google rating across 663 reviews</li>
  <li>Most replacements finished in one to three days</li>
  <li>Free estimates and financing, including 0% options</li>
</ul>`,
    faqs: [
      ['What is the best roof for a home in South Florida?', 'It depends on budget, the style of the house and how long you plan to stay. Tile lasts longest and has the highest wind rating, shingle costs least upfront, and standing seam metal is durable and handles salt air well. All three systems we install are approved for the hurricane zone.'],
      ['Do I need a permit to replace my roof in Florida?', 'Yes. A roof replacement in Florida requires a building permit and inspections by the local building department. Roofing work must be done by a licensed contractor.'],
      ['Are you licensed and insured?', 'Yes. Rockstar Roofing, Inc. is a state-certified roofing contractor, license CCC1333039, and also holds general contractor license CGC1530151. We are fully insured.'],
      ['Which areas do you cover?', 'We work across Miami-Dade, Broward and Palm Beach counties from our office in Pembroke Pines.'],
    ],
    related: ['roof-replacement', 'tile-roofing', 'shingle-roofing', 'metal-roofing', 'service-areas'],
  },
  {
    slug: 'commercial-roofing',
    label: 'Commercial Roofing',
    title: 'Commercial Roofing in Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Commercial roofing in Miami-Dade, Broward and Palm Beach: replacement, repair, inspections and maintenance plans for business properties. Licensed and insured. Call (954) 559-1847.',
    h1: 'Commercial roofing in South Florida that works around your business',
    lead: 'A leak in a commercial building interrupts tenants, stock and trading hours. We plan the work around how the building is used and keep you informed from estimate to final inspection.',
    img: 'photo-1672269012288-3a4b18eb949e',
    imgAlt: 'Roof of a commercial building',
    facts: [['Licenses', 'CCC1333039, CGC1530151'], ['Work', 'Replace, repair, maintain'], ['Coverage', 'Dade, Broward, Palm Beach'], ['Estimate', 'Free']],
    body: `
<h2>What we do for commercial properties</h2>
<ul>
  <li><strong>Roof replacement.</strong> Full tear-off and a new system on business premises.</li>
  <li><strong>Repairs.</strong> Leaks, storm damage and flashing failures, with 24-hour response for storm emergencies.</li>
  <li><strong>Inspections.</strong> Condition reports for owners, buyers and property managers.</li>
  <li><strong>Maintenance plans.</strong> Scheduled visits that keep a roof performing and documented.</li>
</ul>

<h2>Buildings we work on</h2>
<p>Retail units and plazas, offices, warehouses, restaurants, places of worship and multi-family properties such as condominiums and apartment buildings.</p>

<h2>Your doors stay open while we work</h2>
<p>Before we start, we agree where materials will be stored, which entrances and parking stay open, and when the noisy work will happen. On occupied buildings the roof is kept watertight at the end of each working day.</p>

<h2>Roof systems for commercial properties</h2>
<p>Sloped commercial roofs can take any of the three systems we install. For low slopes, Drexel Metals 150SS <a href="/metal-roofing">standing seam metal</a> is approved down to a 2:12 pitch and has no exposed fasteners to work loose. If your building has a flat roof, call us to talk through the options for it.</p>

<h2>Keeping the new roof earning its keep</h2>
<p>A commercial roof is one of the most expensive parts of a building to replace. A <a href="/roof-maintenance">maintenance plan</a> with regular <a href="/roof-inspection">inspections</a> finds problems early, supports warranty and insurance requirements, and lets you budget for replacement instead of being forced into it.</p>`,
    faqs: [
      ['Can you work while my business stays open?', 'In most cases, yes. We plan access, material storage and the noisiest stages around your opening hours, and keep the roof watertight at the end of each day.'],
      ['Do you offer maintenance plans for commercial roofs?', 'Yes. We set a schedule of inspections and minor repairs based on the size, age and type of the roof, and keep a record of each visit.'],
      ['Are you licensed for commercial work?', 'Yes. Rockstar Roofing, Inc. holds Florida certified roofing contractor license CCC1333039 and certified general contractor license CGC1530151, and is fully insured.'],
      ['How do I get a quote for a commercial roof?', 'Call (954) 559-1847. We will arrange a site visit, measure and assess the roof, and give you a free written estimate.'],
    ],
    related: ['roof-maintenance', 'roof-inspection', 'roof-repair', 'metal-roofing'],
  },
  {
    slug: 'tile-roofing',
    label: 'Tile Roofing',
    kind: 'type',
    colors: 'tile',
    title: 'Tile Roofing in South Florida | Westlake Concrete Tile | Rockstar Roofing',
    desc: 'Concrete tile roof installation and replacement in Miami-Dade, Broward and Palm Beach. Westlake Royal tile rated to 180 mph, 50+ year lifespan. Call (954) 559-1847.',
    h1: 'Tile roofing in South Florida, built to outlast the mortgage',
    lead: 'Concrete tile is the roof South Florida is known for. It handles heat, salt and hurricane winds better than any other material, and a well-built tile roof lasts 50 years or more.',
    img: '6a6389c1dc245b884fb66de1',
    imgAlt: 'Westlake Villa 900 concrete tile roof in Arizona Clay',
    facts: [['Wind rating', 'Up to 180 mph'], ['Expected life', '50 years or more'], ['Ratings', 'Class A fire, Class 4 impact'], ['Warranty', 'Limited lifetime']],
    body: `
<h2>Why tile wins in South Florida</h2>
<ul>
  <li><strong>Wind.</strong> Westlake Royal tile is rated for winds up to 180 mph, the highest of the systems we install.</li>
  <li><strong>Longevity.</strong> Concrete tile is expected to last 50 years or more, compared with 15 to 25 for shingles.</li>
  <li><strong>Heat.</strong> Solar reflective finishes and the air gap under the tile reduce the heat that reaches the attic.</li>
  <li><strong>Fire and impact.</strong> Class A fire rating and Class 4 impact rating, which may help with insurance.</li>
  <li><strong>Appearance.</strong> Tile is what most HOAs in the region expect, and it holds its look for decades.</li>
</ul>

<h2>The tile profiles we install</h2>
<p>We install Westlake Royal Roofing concrete tile. Each profile carries its own Miami-Dade Notice of Acceptance, tested as a complete system for the High-Velocity Hurricane Zone.</p>
<h3>Villa 900</h3>
<p>A low-profile tile with a gentle curve and an interlocking edge. The most popular choice for Mediterranean and traditional Florida homes.</p>
<h3>Saxony 900</h3>
<p>A flat tile with a shake or slate texture. It gives a cleaner, more contemporary roofline.</p>
<h3>Barcelona 900</h3>
<p>The classic S-curve profile for a Spanish barrel-tile look.</p>
<!--@colors-->

<h2>What is under the tile matters most</h2>
<p>Tile sheds most of the rain, but the underlayment beneath it is the waterproof layer. On older tile roofs the underlayment usually wears out long before the tile. That is why a tile roof can look fine from the street and still leak.</p>
<p>When we <a href="/roof-replacement">replace a tile roof</a>, the old tile and underlayment come off, the deck is checked and repaired, and new underlayment and flashing go down before any tile is laid.</p>

<h2>Tile roof repair</h2>
<p>Cracked and slipped tiles can be replaced individually, and a leaking area can be lifted and re-laid over new underlayment. See <a href="/roof-repair">roof repair</a> for how that works. For a full comparison of tile with other systems, read our <a href="/manufacturers">manufacturers guide</a>.</p>`,
    faqs: [
      ['How long does a tile roof last in Florida?', 'Westlake concrete tile is expected to last 50 years or more. The underlayment beneath the tile has a shorter life and is usually what needs replacing first on an older roof.'],
      ['Can a tile roof withstand a hurricane?', 'The Westlake tile systems we install are rated for winds up to 180 mph and hold Miami-Dade Notices of Acceptance for the High-Velocity Hurricane Zone. Correct installation to the approved method is what makes that rating real.'],
      ['Is my house strong enough for a tile roof?', 'Tile is heavier than shingle or metal. Homes built with tile roofs are framed for the load. If you are switching from shingle to tile, the structure needs to be checked first.'],
      ['Is a tile roof worth the extra cost?', 'Tile costs more upfront than shingle but lasts two to three times as long, with a higher wind rating and better heat performance. It tends to pay off for owners who plan to stay in the home.'],
    ],
    related: ['roof-replacement', 'shingle-roofing', 'metal-roofing', 'manufacturers'],
  },
  {
    slug: 'shingle-roofing',
    label: 'Shingle Roofing',
    kind: 'type',
    colors: 'shingle',
    title: 'Shingle Roofing in South Florida | GAF Timberline HDZ | Rockstar Roofing',
    desc: 'Architectural shingle roof installation and replacement in Miami-Dade, Broward and Palm Beach. GAF Timberline HDZ, Miami-Dade NOA approved. Call (954) 559-1847.',
    h1: 'Shingle roofing in South Florida: a fully approved roof for less',
    lead: 'An architectural shingle roof is the most affordable way to get a fully approved, warrantied roof on a South Florida home, and it goes on fast.',
    img: '65fa6c4b4d78690da4c6a428',
    imgAlt: 'GAF Timberline HDZ shingle roof in Shakewood',
    facts: [['Wind resistance', '130 to 150 mph system'], ['Algae warranty', '25 years'], ['Approvals', 'Miami-Dade NOA'], ['Warranty', 'Materials and labor']],
    body: `
<h2>Why homeowners choose shingles</h2>
<ul>
  <li><strong>Lowest upfront cost</strong> of the three systems we install</li>
  <li><strong>Quick installation.</strong> Many shingle roofs are replaced in a day or two.</li>
  <li><strong>Lighter weight.</strong> Suits homes that were not framed for tile.</li>
  <li><strong>Wide color range</strong> to match the house and satisfy an HOA</li>
</ul>

<h2>GAF Timberline HDZ</h2>
<p>We install GAF Timberline HDZ, an architectural shingle built from fused layers. Installed as a full GAF system it resists winds of 130 to 150 mph.</p>
<h3>A wider nailing zone</h3>
<p>Shingles blow off when nails miss the reinforced strip. The HDZ has the widest nailing area in its category, so fasteners land where they should.</p>
<h3>Algae protection</h3>
<p>Dark streaks on roofs are algae, and humid climates grow plenty of it. HDZ shingles carry a 25-year algae warranty.</p>
<h3>Approvals and warranty</h3>
<p>The HDZ holds a Miami-Dade Notice of Acceptance and Florida Product Approval. GAF's Golden Pledge warranty covers both materials and labor.</p>
<!--@colors-->

<h2>How long shingles really last here</h2>
<p>In South Florida's sun and humidity, asphalt shingles typically last 15 to 25 years. Good attic ventilation and a yearly <a href="/roof-inspection">inspection</a> help a shingle roof reach the upper end of that range.</p>

<h2>Shingle, tile or metal?</h2>
<p>If you plan to stay in the home for decades, <a href="/tile-roofing">tile</a> or <a href="/metal-roofing">metal</a> will last longer and may cost less over time. If budget or timing matters most, shingle is the practical choice. Our <a href="/manufacturers">manufacturers guide</a> compares all three side by side.</p>`,
    faqs: [
      ['How long does a shingle roof last in Florida?', 'Typically 15 to 25 years. Sun, heat and humidity age asphalt faster here than in cooler states, so ventilation and regular inspections make a real difference.'],
      ['Are shingle roofs allowed in Miami-Dade and Broward?', 'Yes, provided the product is approved for the High-Velocity Hurricane Zone. GAF Timberline HDZ holds a Miami-Dade Notice of Acceptance and Florida Product Approval.'],
      ['What wind speed can GAF Timberline HDZ handle?', 'Installed as a complete GAF system, Timberline HDZ resists winds of 130 to 150 mph.'],
      ['What causes black streaks on a shingle roof?', 'Algae. It is common in humid climates and mostly cosmetic. Timberline HDZ shingles include algae protection backed by a 25-year warranty.'],
    ],
    related: ['roof-replacement', 'tile-roofing', 'metal-roofing', 'manufacturers'],
  },
  {
    slug: 'metal-roofing',
    label: 'Metal Roofing',
    kind: 'type',
    colors: 'metal',
    title: 'Metal Roofing in South Florida | Standing Seam | Rockstar Roofing',
    desc: 'Standing seam metal roof installation in Miami-Dade, Broward and Palm Beach. Drexel Metals 150SS Galvalume, Miami-Dade NOA approved, 35-year warranty. Call (954) 559-1847.',
    h1: 'Metal roofing in South Florida: sharp lines, almost no upkeep',
    lead: 'Standing seam metal gives a house a sharp, modern roofline and shrugs off salt air. Installed properly, it is one of the lowest-maintenance roofs you can own.',
    img: '65fa6c4b953439d8bfed7886',
    imgAlt: 'Drexel 150SS standing seam metal roof in Antique Bronze',
    facts: [['Wind uplift', 'UL 580 Class 90'], ['Warranty', '35 years, non-prorated'], ['Impact', 'Class 4'], ['Minimum slope', '2:12']],
    body: `
<h2>Why owners choose a metal roof</h2>
<ul>
  <li><strong>Coastal durability.</strong> Galvalume steel resists the corrosion that salt air causes.</li>
  <li><strong>No exposed screws.</strong> Fasteners are hidden under the seams, where they cannot back out and leak.</li>
  <li><strong>Works on low slopes.</strong> Approved down to a 2:12 pitch.</li>
  <li><strong>Cooler attic.</strong> PVDF paint finishes reflect solar heat.</li>
  <li><strong>Low maintenance</strong> over a long service life</li>
</ul>

<h2>Drexel Metals 150SS</h2>
<p>We install the Drexel Metals 150SS, a mechanically seamed standing seam system. It holds a Miami-Dade Notice of Acceptance and is compliant for the High-Velocity Hurricane Zone.</p>
<h3>Galvalume steel</h3>
<p>Galvalume is steel coated in an aluminum-zinc alloy. It protects cut edges from rust and outperforms ordinary galvanized steel in humid, salty air.</p>
<h3>Mechanically seamed panels</h3>
<p>Panels are locked together along raised seams and held by floating clips. The roof can expand and contract in the heat without stressing the fasteners.</p>
<h3>Ratings and warranty</h3>
<p>UL 580 Class 90 wind uplift, Class 4 impact resistance, and a 35-year non-prorated warranty.</p>
<!--@colors-->

<h2>Standing seam and screw-down panels compared</h2>
<p>Cheaper metal roofs are screwed through the face of the panel. Every screw is a hole in the roof sealed by a rubber washer, and those washers dry out in the Florida sun. Standing seam hides its fasteners under the seam, which removes the most common cause of leaks in metal roofing.</p>

<h2>Is metal right for your home or building?</h2>
<p>Metal suits modern architecture, homes near the coast, and low-slope sections where tile and shingle cannot be used. It also works well on <a href="/commercial-roofing">commercial buildings</a>. To compare it with <a href="/tile-roofing">tile</a> and <a href="/shingle-roofing">shingle</a>, see our <a href="/manufacturers">manufacturers guide</a>, or go straight to <a href="/roof-replacement">roof replacement</a> to see how a job runs.</p>`,
    faqs: [
      ['Are metal roofs noisy in the rain?', 'On a house, no more than other roofs. The panels sit over a solid deck and underlayment, with attic insulation below, which absorbs the sound.'],
      ['Do metal roofs rust near the ocean?', 'Galvalume steel is made for this. Its aluminum-zinc coating protects the panel, including cut edges, far better than standard galvanized steel in salt air.'],
      ['Does a metal roof make a house hotter?', 'No. Metal with a PVDF finish reflects solar heat, which helps keep the attic cooler and can reduce air conditioning use.'],
      ['How long does a standing seam metal roof last?', 'The Drexel Metals 150SS carries a 35-year non-prorated warranty, and a well-installed standing seam roof commonly lasts longer than that.'],
    ],
    related: ['roof-replacement', 'tile-roofing', 'shingle-roofing', 'commercial-roofing', 'manufacturers'],
  },
  {
    slug: 'service-areas',
    label: 'Service Areas',
    kind: 'area',
    title: 'Roofing Service Areas | Pembroke Pines & South Florida | Rockstar Roofing',
    desc: 'Rockstar Roofing works mainly within 20 miles of Pembroke Pines and covers all of Broward, Miami-Dade and Palm Beach counties. Call (954) 559-1847.',
    h1: 'Roofing in Pembroke Pines and across South Florida',
    lead: 'Our office is in Pembroke Pines. Most of our work is within 20 miles of it, and our crews also travel across Broward, Miami-Dade and Palm Beach counties.',
    img: '65ef29cd7473a13307a0a404',
    imgAlt: 'Rockstar Roofing crew at work on a South Florida roof',
    facts: [['Office', 'Pembroke Pines, FL'], ['Main area', '20 miles around the office'], ['Also covering', 'Three counties'], ['Storm emergencies', '24-hour response']],
    body: `
<h2>Our main service area: 20 miles around Pembroke Pines</h2>
<p>Most of the roofs we install and repair are within about 20 miles of our office. Crews are close, estimates happen quickly and we can be on site fast after a storm. Each city below has its own page with local detail.</p>
<ul class="pg-cities">
  <li><a href="/roofing-pembroke-pines">Pembroke Pines</a></li><li><a href="/roofing-miramar">Miramar</a></li><li><a href="/roofing-cooper-city">Cooper City</a></li><li><a href="/roofing-davie">Davie</a></li><li><a href="/roofing-weston">Weston</a></li><li><a href="/roofing-hollywood">Hollywood</a></li><li><a href="/roofing-plantation">Plantation</a></li><li><a href="/roofing-fort-lauderdale">Fort Lauderdale</a></li><li><a href="/roofing-miami-gardens">Miami Gardens</a></li><li><a href="/roofing-hialeah">Hialeah</a></li>
</ul>
<p>The same area includes:</p>
<ul class="pg-cities">
  <li>Southwest Ranches</li><li>Sunrise</li><li>Dania Beach</li><li>Hallandale Beach</li><li>Lauderhill</li><li>Tamarac</li><li>Miami Lakes</li><li>Aventura</li><li>North Miami</li><li>Doral</li>
</ul>

<h2>The rest of Broward County</h2>
<ul class="pg-cities">
  <li>Coral Springs</li><li>Parkland</li><li>Pompano Beach</li><li>Deerfield Beach</li><li>Coconut Creek</li><li>Margate</li><li>Lighthouse Point</li>
</ul>

<h2>The rest of Miami-Dade County</h2>
<ul class="pg-cities">
  <li>Miami</li><li>Miami Beach</li><li>Coral Gables</li><li>Kendall</li><li>Pinecrest</li><li>Palmetto Bay</li><li>Cutler Bay</li><li>Homestead</li>
</ul>

<h2>Palm Beach County</h2>
<ul class="pg-cities">
  <li>Boca Raton</li><li>Delray Beach</li><li>Boynton Beach</li><li>Lake Worth Beach</li><li>Wellington</li><li>Royal Palm Beach</li><li>West Palm Beach</li><li>Palm Beach Gardens</li><li>Jupiter</li>
</ul>
<p>If your city is not listed, call us. If it is in one of these three counties, we cover it.</p>

<h2>One region, two sets of roofing rules</h2>
<p>Miami-Dade and Broward counties form Florida's High-Velocity Hurricane Zone. Roofing products installed there must be approved for that zone, usually through a Miami-Dade Notice of Acceptance. Palm Beach County follows the Florida Building Code's wind requirements outside that zone.</p>
<p>We keep it simple by installing products that meet the stricter standard everywhere: <a href="/tile-roofing">Westlake concrete tile</a>, <a href="/shingle-roofing">GAF Timberline HDZ shingles</a> and <a href="/metal-roofing">Drexel standing seam metal</a>.</p>

<h2>Services available in every area</h2>
<ul>
  <li><a href="/roof-replacement">Roof replacement</a></li>
  <li><a href="/roof-repair">Roof repair and storm damage</a></li>
  <li><a href="/roof-inspection">Roof inspections</a></li>
  <li><a href="/roof-maintenance">Roof maintenance plans</a></li>
  <li><a href="/residential-roofing">Residential roofing</a> and <a href="/commercial-roofing">commercial roofing</a></li>
</ul>`,
    faqs: [
      ['Which counties does Rockstar Roofing serve?', 'Miami-Dade, Broward and Palm Beach counties. Our office is at 13791 NW 19 CT in Pembroke Pines.'],
      ['Do you charge for estimates outside Broward?', 'No. Estimates are free anywhere in the three counties we serve.'],
      ['How fast can you respond after a storm?', 'We respond to storm emergencies within 24 hours across our service area.'],
      ['Are your roofing products approved in Miami-Dade?', 'Yes. The tile, shingle and metal systems we install all hold a Miami-Dade Notice of Acceptance for the High-Velocity Hurricane Zone.'],
    ],
    related: ['roof-replacement', 'roof-repair', 'residential-roofing', 'commercial-roofing'],
  },
];
