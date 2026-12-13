// Run from the repo root after editing rates, before committing them.
// node scripts/update-rate-sitemap.mjs [YYYY-MM-DD] (Pakistan publication date)
// Include public/sitemap.xml in the same commit. No network or packages needed.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { RATES } from '../src/rates.js';

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Karachi' }).format(new Date());
const date = process.argv[2] ?? today;
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date || date > today) {
  throw new Error('Expected a valid publication date through today (Pakistan time)');
}
const previous = path => execFileSync('git', ['show', 'HEAD:' + path], {encoding:'utf8'});
const oldLive = JSON.parse(previous('public/rates.json'));
const live = JSON.parse(readFileSync('public/rates.json', 'utf8'));
const oldGold = Number(previous('src/rates.js').match(/\bgoldTola:\s*([\d.]+)\s*[,}]/)?.[1]);
function changed(a, b) {
  if (![a,b].every(n => Number.isFinite(n) && n > 0)) throw new Error('Invalid rate');
  return a !== b;
}
const petrol = changed(oldLive.petrol, live.petrol);
const diesel = changed(oldLive.diesel, live.diesel);
const pages = {
  'petrol-price-pakistan-today': petrol || diesel,
  'fuel-trip-cost-calculator-pakistan-ogra': petrol || diesel,
  'fuel-average-calculator-pakistan-km-per-litre': petrol,
  'gold-price-pakistan-today-1-tola-calculator': changed(oldLive.goldTola, live.goldTola),
  'zakat-calculator-pakistan-cash-gold': changed(oldGold, RATES.goldTola),
};
const file = 'public/sitemap.xml';
const original = readFileSync(file, 'utf8');
let xml = original;
for (const [slug, update] of Object.entries(pages)) {
  if (!update) continue;
  const loc = '<loc>https://kalkio.vercel.app/tools/' + slug + '/</loc>';
  if (xml.split(loc).length !== 2) throw new Error('Missing or duplicate ' + slug);
  const start = xml.indexOf(loc) + loc.length;
  const tail = xml.slice(start);
  const match = tail.match(/^(\s*<lastmod>)(\d{4}-\d{2}-\d{2})<\/lastmod>/);
  if (!match) throw new Error('Check lastmod for ' + slug);
  if (match[2] >= date) continue;
  const offset = start + match[1].length;
  xml = xml.slice(0, offset) + date + xml.slice(offset + date.length);
  console.log(date, slug);
}
if (xml !== original) writeFileSync(file, xml);
