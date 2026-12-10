// Standalone sales pages: no menu, one job each, every button is a phone call.
// Built for ads, door hangers, yard signs and texts. Facts here match the rest of the site.

const CALL = '<a class="lp-btn" href="tel:+19545591847">Call (954) 559-1847</a>';

export const SALES_PAGES = [
  {
    slug: 'free-roof-estimate',
    title: 'Free Roof Estimate in Pembroke Pines, FL | Rockstar Roofing',
    desc: 'Get a free, no-pressure roof estimate from a licensed Pembroke Pines roofer. Clear written price, most roofs done in 1 to 3 days. Call (954) 559-1847.',
    eyebrow: 'Free roof estimate',
    h1: 'Free roof estimate in Pembroke Pines. Know exactly what your roof needs.',
    sub: 'A roofer comes out, inspects and measures, and gives you a clear price in writing. No pressure to sign.',
    photo: '698ee22a24813c8c851ca7e2',
    body: `
<section class="lp-sec">
  <h2>How it works</h2>
  <ol class="lp-steps">
    <li><span>1</span><h3>Call us</h3><p>Tell us what is going on. You talk to a roofer, and we book a visit.</p></li>
    <li><span>2</span><h3>We inspect</h3><p>We check the roof, measure it and show you what we found.</p></li>
    <li><span>3</span><h3>You get a price</h3><p>Clear, in writing, with no obligation.</p></li>
    <li><span>4</span><h3>We build it</h3><p>Most replacements are finished in 1 to 3 days.</p></li>
  </ol>
</section>
<section class="lp-sec lp-sec-wash">
  <h2>Why homeowners pick us</h2>
  <ul class="lp-cards">
    <li><strong>{{RATING}} stars</strong><span>from {{REVIEWS}} customer reviews</span></li>
    <li><strong>Licensed</strong><span>and insured, CCC1333039</span></li>
    <li><strong>0% financing</strong><span>options available</span></li>
    <li><strong>1 to 3 days</strong><span>for most replacements</span></li>
  </ul>
</section>
<section class="lp-sec">
  <h2>Every roof we install</h2>
  <ul class="lp-split">
    <li><a href="/tile-roofing"><strong>Tile</strong><span>Westlake Royal concrete tile, rated to 180 mph</span></a></li>
    <li><a href="/shingle-roofing"><strong>Shingle</strong><span>GAF Timberline HDZ, a fully approved roof for less</span></a></li>
    <li><a href="/metal-roofing"><strong>Metal</strong><span>Drexel Metals standing seam, 35-year warranty</span></a></li>
  </ul>
</section>`,
    cta: 'Book your free estimate',
  },
  {
    slug: 'storm-damage',
    title: 'Storm Damage Roof Repair in Pembroke Pines | 24-Hr Response',
    desc: 'Roof damaged by a hurricane or storm in South Florida? Licensed Pembroke Pines roofer with 24-hour storm response. Call (954) 559-1847.',
    eyebrow: 'Storm damage',
    h1: 'Storm damage roof repair. We respond within 24 hours.',
    sub: 'We respond within 24 hours to storm emergencies and tell you plainly what the roof needs.',
    photo: 'photo-1635424824849-1b09bdcc55b1',
    body: `
<section class="lp-sec">
  <h2>What to do right now</h2>
  <ol class="lp-steps">
    <li><span>1</span><h3>Stay off the roof</h3><p>Wet, damaged roofs are dangerous. Look from the ground.</p></li>
    <li><span>2</span><h3>Take photos</h3><p>Outside from the ground, and any ceiling stains or leaks inside.</p></li>
    <li><span>3</span><h3>Call your insurer</h3><p>Report the damage and ask about your next steps.</p></li>
    <li><span>4</span><h3>Call us</h3><p>We inspect the roof and tell you if it needs a repair or a replacement.</p></li>
  </ol>
</section>
<section class="lp-sec lp-sec-navy">
  <h2>Watch out for storm chasers</h2>
  <p class="lp-note">After big storms, out-of-town crews knock on doors. Before anyone touches your roof, check their Florida license on <a href="https://www.myfloridalicense.com/wl11.asp" target="_blank" rel="noopener">myfloridalicense.com</a>. Ours are CCC1333039 and CGC1530151, and we are based right here in Pembroke Pines.</p>
</section>
<section class="lp-sec">
  <h2>Why call Rockstar</h2>
  <ul class="lp-cards">
    <li><strong>24 hours</strong><span>response for storm emergencies</span></li>
    <li><strong>{{RATING}} stars</strong><span>from {{REVIEWS}} customer reviews</span></li>
    <li><strong>Local</strong><span>office in Pembroke Pines</span></li>
    <li><strong>Approved</strong><span>Miami-Dade NOA roofing systems</span></li>
  </ul>
</section>`,
    cta: 'Storm damage? We answer.',
  },
  {
    slug: 'roof-insurance',
    title: 'Roof Too Old for Insurance? Florida\'s 15-Year Roof Rule',
    desc: "Insurer worried about your roof's age? Check your roof in 30 seconds, learn Florida's 15-year rule, and get a free inspection. Call (954) 559-1847.",
    eyebrow: 'Roof age and insurance',
    h1: 'Roof too old for your insurer? Know Florida\'s 15-year rule.',
    sub: "Florida's 15-year roof rule gives you options. Check where your roof stands in 30 seconds.",
    photo: '698ee2db24813c29c11d134e',
    roofCheck: true,
    body: `
<!--@include roofcheck-->
<section class="lp-sec">
  <h2>What the rule says</h2>
  <ul class="lp-split lp-split-text">
    <li><strong>Under 15 years</strong><span>Your insurer cannot refuse to write or renew your homeowner policy solely because of the roof's age.</span></li>
    <li><strong>15 years or older</strong><span>Before requiring a replacement, your insurer must let you have the roof inspected. If it shows at least five years of useful life, age alone cannot be the reason.</span></li>
  </ul>
  <p class="lp-fine">Florida Statutes s. 627.7011. General information, not legal or insurance advice. Insurers can still act on a roof's condition; ask your agent about your policy.</p>
</section>
<section class="lp-sec lp-sec-wash">
  <h2>How we help</h2>
  <ul class="lp-cards">
    <li><strong>Inspection</strong><span>An honest look at what your roof has left</span></li>
    <li><strong>Repair</strong><span>Fix what is failing if the roof has life left</span></li>
    <li><strong>Replace</strong><span>Most roofs done in 1 to 3 days</span></li>
    <li><strong>0% financing</strong><span>options available</span></li>
  </ul>
</section>`,
    cta: 'Get your roof checked',
  },
];
