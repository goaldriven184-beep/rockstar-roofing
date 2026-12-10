// One source of truth for every Pembroke Falls number on the site (the /pembroke-falls page,
// the blog post, schema). Counts use completed jobs only; scheduled jobs are reported apart.
import { readFileSync } from 'node:fs';

export const JOBS = JSON.parse(readFileSync(new URL('./jobs.json', import.meta.url), 'utf8'));
const tally = (arr, f) => [...arr.reduce((m, j) => m.set(f(j), (m.get(f(j)) || 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1]);
const known = (v) => v && !/^(TBD|—|-)$/.test(v);

const done = JOBS.filter((j) => j.done);
const tile = done.filter((j) => j.type === 'Tile');

export const STATS = {
  total: JOBS.length,
  done: done.length,
  scheduled: JOBS.length - done.length,
  tile: tile.length,
  metal: done.length - tile.length,
  makers: tally(done, (j) => j.maker).filter(([k]) => known(k)),
  profiles: tally(tile, (j) => j.profile).filter(([k]) => known(k)),
  colors: tally(done, (j) => `${j.type}|${j.color}`).filter(([k]) => known(k.split('|')[1])),
  hoods: tally(done, (j) => j.neighborhood),
};
STATS.profiled = STATS.profiles.reduce((s, [, n]) => s + n, 0);
