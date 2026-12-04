import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuMail, LuPhone } from 'react-icons/lu';
import { CONTACT, whatsappLink } from '@/data/contact';

const items = [
  { id: 'wa', label: 'WhatsApp', href: whatsappLink(), icon: <FaWhatsapp />, cls: 'qc--wa', external: true },
  { id: 'call', label: 'Call', href: `tel:${CONTACT.phoneTel}`, icon: <LuPhone />, cls: 'qc--call', external: false },
  { id: 'mail', label: 'Email', href: `mailto:${CONTACT.email}`, icon: <LuMail />, cls: 'qc--mail', external: false },
];

/** Left-bottom quick contact stack: WhatsApp, Call, Mail. */
export function QuickContact() {
  return (
    <ul className="qc" aria-label="Quick contact">
      {items.map((it, i) => (
        <motion.li
          key={it.id}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 + i * 0.12, duration: 0.5 }}
        >
          <a
            href={it.href}
            className={`qc__btn ${it.cls}`}
            aria-label={it.label}
            {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            data-cursor="link"
          >
            {it.icon}
            <span className="qc__tip" role="presentation">
              {it.label}
            </span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
