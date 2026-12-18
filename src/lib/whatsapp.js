import { contact } from '../content/site';
import { getReferral } from './referral';

// A WhatsApp link that says which page the visitor was on and which link brought them,
// so a chat can be traced back to its funnel the same way a form lead is.
export function whatsappLink(page) {
  const referral = getReferral();
  const via = referral?.ref || referral?.source;
  const text = `Hi Adakin, I'm on your ${page} page${via ? ` (via ${via})` : ''}.`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
