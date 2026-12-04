import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronDown, LuPhone, LuMail, LuSend } from 'react-icons/lu';
import { NAV } from '@/data/nav';
import { CONTACT } from '@/data/contact';
import { Button } from '@/components/ui/Button';

interface Props {
  open: boolean;
  onClose: () => void;
  onQuote: () => void;
}

/** Full-screen animated drawer with accordion dropdowns. */
export function MobileDrawer({ open, onClose, onQuote }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (open) html.classList.add('lenis-stopped');
    return () => html.classList.remove('lenis-stopped');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-drawer"
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: 'circle(0% at 92% 4%)' }}
          animate={{ clipPath: 'circle(150% at 92% 4%)' }}
          exit={{ clipPath: 'circle(0% at 92% 4%)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Mobile" className="drawer__nav">
            <ul>
              {NAV.map((item, i) => {
                const hasKids = Boolean(item.children?.length);
                const isOpen = expanded === item.label;
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05 }}
                  >
                    <div className="drawer__row">
                      <Link to={item.to} onClick={onClose} className="drawer__link">
                        {item.label}
                      </Link>
                      {hasKids ? (
                        <button
                          type="button"
                          className="drawer__toggle"
                          aria-expanded={isOpen}
                          aria-label={`${item.label} submenu`}
                          onClick={() => setExpanded(isOpen ? null : item.label)}
                        >
                          <LuChevronDown aria-hidden="true" className={isOpen ? 'is-flipped' : ''} />
                        </button>
                      ) : null}
                    </div>
                    {hasKids ? (
                      <div className={`drawer__sub ${isOpen ? 'is-open' : ''}`}>
                        <ul>
                          {item.children?.map((c) => (
                            <li key={c.to}>
                              <Link to={c.to} onClick={onClose}>
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </motion.li>
                );
              })}
            </ul>
          </nav>
          <div className="drawer__foot">
            <Button onClick={onQuote} icon={<LuSend />}>
              Get a Quote
            </Button>
            <a href={`tel:${CONTACT.phoneTel}`} className="drawer__contact">
              <LuPhone aria-hidden="true" /> {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="drawer__contact">
              <LuMail aria-hidden="true" /> {CONTACT.email}
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
