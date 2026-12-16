// Central rates file - ONE place for rates that change.
// Fuel and gold change often (OGRA daily mechanism; APGJSA sarafa rate daily).
// Live site: tools first try /rates.json (public folder) so updating that
// one JSON file on the server updates every visitor WITHOUT a rebuild.
// If /rates.json cannot be fetched, these built-in values are used.
export const RATES = {
  fuelUpdated: '2026-12-16',
  fuelSource: 'OGRA notified rates, 16 Dec 2026',
  petrol: 311.0,
  diesel: 319.0,
  goldUpdated: '2026-12-15',
  goldSource: 'All-Pakistan Gems and Jewellers Sarafa Association rate, 15 Dec 2026',
  goldTola: 392736,
};
export function fuelAgeDays(updatedISO) {
  try {
    const d = new Date(updatedISO + 'T00:00:00+05:00');
    return Math.floor((Date.now() - d.getTime()) / 86400000);
  } catch { return 0; }
}
