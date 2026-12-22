// Anonymous usage stats via Matomo (see the snippet in index.html).
// Safe by design: does nothing when Matomo isn't loaded (localhost, blockers)
// and never sends names or anything personal. Events show up in Matomo under
// Behaviour > Events as category / action / name, with a numeric value.
let off = false;

export const stats = {
  disable() { off = true; }, // debug/cheat runs must not pollute the numbers
  event(category, action, name, value) {
    if (off || !window._paq) return;
    const e = ['trackEvent', category, action];
    if (name !== undefined) e.push(name);
    if (value !== undefined) e.push(Math.round(value));
    window._paq.push(e);
  },
};

// How long a run lasted, as a bucket so Matomo can show a distribution.
export function durationBucket(seconds) {
  if (seconds < 10) return '00-10s';
  if (seconds < 20) return '10-20s';
  if (seconds < 30) return '20-30s';
  if (seconds < 45) return '30-45s';
  if (seconds < 60) return '45-60s';
  if (seconds < 90) return '60-90s';
  if (seconds < 120) return '90-120s';
  return '120s+';
}
