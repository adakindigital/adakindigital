// Remembers where a visitor came from (a ?ref= link on a partner site, or utm tags)
// for the rest of the visit, so every lead says which funnel it came through.
const KEY = 'adakin-referral';

export function captureReferral(search, pathname) {
  const params = new URLSearchParams(search);
  const ref = params.get('ref');
  const source = params.get('utm_source');
  const campaign = params.get('utm_campaign');
  if (!ref && !source && !campaign) return;
  try {
    // First touch wins: the link that brought them in is the one that counts.
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, JSON.stringify({ ref, source, campaign, landing: pathname }));
  } catch {
    // Storage can be blocked (private mode); attribution is best effort.
  }
}

export function getReferral() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}
