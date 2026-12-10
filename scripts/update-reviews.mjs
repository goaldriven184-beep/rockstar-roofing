// Refreshes src/content/reviews.json with the current rating and review count.
// Source: the public review widget from Rockstar Roofing's reputation dashboard, which totals
// every review site connected there (Google, plus Facebook if it is connected).
// Runs before every production build (see Dockerfile). It never fails the build: on any
// problem it keeps the last known numbers.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/content/reviews.json', import.meta.url);
const WIDGET = 'https://reputationhub.site/reputation/widgets/review_widget/UwYxWLuUDmneA84VhDjP?widgetId=69c4c30bf946e086d20e249b';

const prev = JSON.parse(readFileSync(FILE, 'utf8'));
try {
  const res = await fetch(WIDGET, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const m = html.match(/"aggregateData":\{"totalReviews":(\d+),"totalRating":([\d.]+)\}/);
  if (!m) throw new Error('rating data not found');
  const count = Number(m[1]), rating = Number(m[2]);
  // Guard against a bad read: counts only grow, and never by more than half in one go.
  if (!(rating >= 1 && rating <= 5) || count < prev.count * 0.9 || count > prev.count * 1.5) {
    throw new Error(`implausible values: ${rating} / ${count} (last ${prev.rating} / ${prev.count})`);
  }
  const next = { rating, count, checked: new Date().toISOString().slice(0, 10) };
  writeFileSync(FILE, JSON.stringify(next, null, 1) + '\n');
  console.log(`Reviews: ${rating} from ${count} (was ${prev.count})`);
} catch (err) {
  console.log(`Reviews: kept ${prev.rating} from ${prev.count} (${err.message})`);
}
