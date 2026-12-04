import type { EnquiryPayload } from '@/types';
import { CONTACT } from '@/data/contact';

export type SendResult = 'sent' | 'mailto';

const env = import.meta.env;

const buildMailto = (p: EnquiryPayload): string => {
  const subject = encodeURIComponent(`Website enquiry from ${p.name}`);
  const body = encodeURIComponent(`Name: ${p.name}\nEmail: ${p.email}\nPhone: ${p.phone}\n\n${p.message}`);
  return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
};

/**
 * Sends an enquiry without a backend.
 * Provider is chosen with VITE_FORM_PROVIDER (emailjs | web3forms | formspree).
 * If keys are missing, falls back to opening the visitor's mail app (mailto:).
 */
export async function sendEnquiry(payload: EnquiryPayload): Promise<SendResult> {
  // honeypot: pretend success for bots, send nothing
  if (payload.website) return 'sent';

  const provider = (env.VITE_FORM_PROVIDER ?? 'emailjs').toLowerCase();

  if (provider === 'emailjs' && env.VITE_EMAILJS_SERVICE_ID && env.VITE_EMAILJS_TEMPLATE_ID && env.VITE_EMAILJS_PUBLIC_KEY) {
    const emailjs = (await import('@emailjs/browser')).default;
    await emailjs.send(
      env.VITE_EMAILJS_SERVICE_ID,
      env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: payload.name,
        from_email: payload.email,
        phone: payload.phone,
        message: payload.message,
        to_email: CONTACT.email,
      },
      { publicKey: env.VITE_EMAILJS_PUBLIC_KEY },
    );
    return 'sent';
  }

  if (provider === 'web3forms' && env.VITE_WEB3FORMS_ACCESS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: env.VITE_WEB3FORMS_ACCESS_KEY,
        subject: `Website enquiry from ${payload.name}`,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
      }),
    });
    if (!res.ok) throw new Error(`Web3Forms error ${res.status}`);
    return 'sent';
  }

  if (provider === 'formspree' && env.VITE_FORMSPREE_ENDPOINT) {
    const res = await fetch(env.VITE_FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
      }),
    });
    if (!res.ok) throw new Error(`Formspree error ${res.status}`);
    return 'sent';
  }

  // no keys configured: mailto fallback
  window.location.href = buildMailto(payload);
  return 'mailto';
}
