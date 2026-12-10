// Internal linking and outside references, kept in one place.
//
// RELATED: the next pages a visitor on a landing page is most likely to want.
// OFFICIAL: government and code sources that back up what a page says (opens in a new tab).
// AUTOLINK: the first plain mention of a phrase in a guide or service page becomes a link to the
//   page that owns that topic. Longest phrases first; a page never links to itself.

export const RELATED = {
  'free-roof-estimate': ['/roof-replacement', '/blog/roof-replacement-cost-pembroke-pines', '/roof-inspection', '/blog/tile-vs-shingle-vs-metal-roof', '/pembroke-falls', '/before-and-after'],
  'storm-damage': ['/roof-repair', '/blog/roof-checklist-after-hurricane', '/blog/roof-insurance-claim-florida', '/blog/roof-leaking-during-rain', '/blog/florida-25-percent-roof-rule', '/roof-inspection'],
  'roof-insurance': ['/roof-inspection', '/blog/florida-15-year-roof-rule', '/blog/wind-mitigation-inspection-roof', '/roof-replacement', '/blog/repair-or-replace-roof', '/blog/roof-insurance-claim-florida'],
  'pembroke-falls': ['/roofing-pembroke-pines', '/tile-roofing', '/metal-roofing', '/blog/pembroke-falls-roof-colors', '/blog/hoa-roof-approval-pembroke-pines', '/before-and-after'],
};

// Service page -> the landing page that is the natural next step from it.
export const NEXT_STEP = {
  'roof-replacement': '/free-roof-estimate', 'residential-roofing': '/free-roof-estimate',
  'tile-roofing': '/pembroke-falls', 'shingle-roofing': '/free-roof-estimate', 'metal-roofing': '/free-roof-estimate',
  'roof-repair': '/storm-damage', 'roof-inspection': '/roof-insurance', 'roof-maintenance': '/roof-insurance',
  'roofing-pembroke-pines': '/pembroke-falls',
};

const LICENSE = { href: 'https://www.myfloridalicense.com/wl11.asp', label: 'Florida contractor license lookup', note: 'Florida DBPR' };
const REROOF = { href: 'https://www.ppines.com/DocumentCenter/View/14503/Residential-ReRoof-Checklist', label: 'Residential re-roof checklist', note: 'City of Pembroke Pines' };
const PRODUCTS = { href: 'https://www.floridabuilding.org/pr/pr_app_srch.aspx', label: 'Florida product approval search', note: 'Florida Building Commission' };
const S553 = { href: 'https://www.flsenate.gov/Laws/Statutes/2025/553.844', label: 'Section 553.844: roof repairs and the 25% rule', note: 'Florida Statutes' };
const S7011 = { href: 'https://www.flsenate.gov/Laws/Statutes/2025/627.7011', label: 'Section 627.7011: roof age and homeowners policies', note: 'Florida Statutes' };
const S0629 = { href: 'https://www.flsenate.gov/Laws/Statutes/2025/627.0629', label: 'Section 627.0629: wind mitigation discounts', note: 'Florida Statutes' };
const S70132 = { href: 'https://www.flsenate.gov/Laws/Statutes/2025/627.70132', label: 'Section 627.70132: deadlines to report a claim', note: 'Florida Statutes' };
const NHC = { href: 'https://www.nhc.noaa.gov/', label: 'National Hurricane Center', note: 'NOAA' };
const NWS = { href: 'https://www.weather.gov/mfl/', label: 'Weather service office for South Florida', note: 'National Weather Service, Miami' };
const BCPA = { href: 'https://bcpa.net/', label: 'Broward County Property Appraiser', note: 'Look up your home and its permits' };
const CFO = { href: 'https://www.myfloridacfo.com/division/consumers', label: 'Insurance consumer help', note: 'Florida Department of Financial Services' };
const FDEM = { href: 'https://www.floridadisaster.org/', label: 'Florida Division of Emergency Management', note: 'Storm preparation and recovery' };

export const OFFICIAL = {
  'roof-replacement': [REROOF, PRODUCTS, LICENSE],
  'residential-roofing': [REROOF, LICENSE],
  'commercial-roofing': [PRODUCTS, LICENSE],
  'tile-roofing': [PRODUCTS, REROOF],
  'shingle-roofing': [PRODUCTS, REROOF],
  'metal-roofing': [PRODUCTS, REROOF],
  'roof-repair': [S553, LICENSE],
  'roof-inspection': [S7011, S0629],
  'roof-maintenance': [S7011, NWS],
  'service-areas': [LICENSE, BCPA],
  'storm-damage': [S70132, NHC, NWS, CFO, FDEM],
  'roof-insurance': [S7011, S0629, CFO],
  'free-roof-estimate': [LICENSE, REROOF],
  'pembroke-falls': [BCPA, REROOF],
  'roofing-pembroke-pines': [REROOF, BCPA],
};

export const AUTOLINK = [
  ['wind mitigation inspection', '/blog/wind-mitigation-inspection-roof'],
  ['wind mitigation', '/blog/wind-mitigation-inspection-roof'],
  ['25% rule', '/blog/florida-25-percent-roof-rule'],
  ['15-year rule', '/blog/florida-15-year-roof-rule'],
  ['15-year roof rule', '/blog/florida-15-year-roof-rule'],
  ['Notice of Acceptance', '/blog/miami-dade-noa-roofing'],
  ['Miami-Dade NOA', '/blog/miami-dade-noa-roofing'],
  ['underlayment', '/blog/tile-roof-underlayment-replacement'],
  ['roof permit', '/blog/roof-permit-pembroke-pines'],
  ['re-roof permit', '/blog/roof-permit-pembroke-pines'],
  ['insurance claim', '/blog/roof-insurance-claim-florida'],
  ['HOA', '/blog/hoa-roof-approval-pembroke-pines'],
  ['Pembroke Falls', '/pembroke-falls'],
  ['roof visualizer', '/before-and-after'],
  ['storm damage', '/storm-damage'],
  ['free estimate', '/free-roof-estimate'],
  ['roof replacement', '/roof-replacement'],
  ['roof repair', '/roof-repair'],
  ['roof inspection', '/roof-inspection'],
  ['roof maintenance', '/roof-maintenance'],
  ['concrete tile', '/tile-roofing'],
  ['tile roof', '/tile-roofing'],
  ['standing seam', '/metal-roofing'],
  ['metal roof', '/metal-roofing'],
  ['architectural shingle', '/shingle-roofing'],
  ['shingle roof', '/shingle-roofing'],
  ['commercial roof', '/commercial-roofing'],
  ['Southwest Ranches', '/service-areas'],
  ['Fort Lauderdale', '/roofing-fort-lauderdale'],
  ['Miami Gardens', '/roofing-miami-gardens'],
  ['Cooper City', '/roofing-cooper-city'],
  ['Pembroke Pines', '/roofing-pembroke-pines'],
  ['Plantation', '/roofing-plantation'],
  ['Hollywood', '/roofing-hollywood'],
  ['Miramar', '/roofing-miramar'],
  ['Hialeah', '/roofing-hialeah'],
  ['Weston', '/roofing-weston'],
  ['Davie', '/roofing-davie'],
];

// Adds links to the first plain mention of each phrase. Only touches text inside <p> and <li>,
// never inside an existing link, heading, summary or button, and never links a page to itself
// or to a page it already links to. `known` limits targets to pages that exist.
export function autolink(html, self, known, max = 5) {
  const linked = new Set([self, ...[...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1])]);
  let added = 0, depthA = 0, depthBlock = 0, inText = 0;
  const parts = html.split(/(<[^>]+>)/);
  for (let i = 0; i < parts.length; i++) {
    const t = parts[i];
    if (t.startsWith('<')) {
      const m = t.match(/^<(\/?)([a-z0-9]+)/i); if (!m) continue;
      const close = m[1] === '/', tag = m[2].toLowerCase();
      if (tag === 'a') depthA += close ? -1 : 1;
      else if (/^(h[1-6]|summary|button|strong|figcaption|script|style)$/.test(tag)) depthBlock += close ? -1 : 1;
      else if (tag === 'p' || tag === 'li') inText += close ? -1 : 1;
      continue;
    }
    if (added >= max || depthA > 0 || depthBlock > 0 || inText <= 0 || !t.trim()) continue;
    for (const [phrase, href] of AUTOLINK) {
      if (added >= max) break;
      if (linked.has(href) || !known.has(href)) continue;
      const re = new RegExp(`(^|[^\\w-])(${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\w-])`, phrase === 'HOA' ? '' : 'i');
      const hit = parts[i].match(re);
      if (!hit) continue;
      const at = hit.index + hit[1].length;
      parts[i] = `${parts[i].slice(0, at)}<a href="${href}">${hit[2]}</a>${parts[i].slice(at + hit[2].length)}`;
      linked.add(href); added++;
      // The rest of this text node now holds a link; stop here and let later nodes take the rest.
      break;
    }
  }
  return parts.join('');
}
