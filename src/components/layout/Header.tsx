import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronDown, LuMenu, LuX, LuSend } from 'react-icons/lu';
import { NAV } from '@/data/nav';
import { LOGO } from '@/data/images';
import { useEnquiry } from '@/app/EnquiryContext';
import { Button } from '@/components/ui/Button';
import { MobileDrawer } from './MobileDrawer';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { openEnquiry } = useEnquiry();
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setDrawer(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onDoc = (e: MouseEvent): void => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="Aero Platina Technologies Private Limited, home">
          <img src={LOGO.src} alt="Aero Platina Technologies Private Limited" width={LOGO.width} height={LOGO.height} />
        </Link>

        <nav className="nav" aria-label="Primary" ref={navRef}>
          <ul className="nav__list">
            {NAV.map((item) => {
              const hasKids = Boolean(item.children?.length);
              const isOpen = openMenu === item.label;
              return (
                <li
                  key={item.label}
                  className={`nav__item ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => hasKids && setOpenMenu(item.label)}
                  onMouseLeave={() => hasKids && setOpenMenu(null)}
                >
                  <div className="nav__row">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                    >
                      {item.label}
                    </NavLink>
                    {hasKids ? (
                      <button
                        type="button"
                        className="nav__toggle"
                        aria-expanded={isOpen}
                        aria-label={`${item.label} submenu`}
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                      >
                        <LuChevronDown aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                  <AnimatePresence>
                    {hasKids && isOpen ? (
                      <motion.ul
                        className="dropdown"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                      >
                        {item.children?.map((c) => (
                          <li key={c.to}>
                            <Link to={c.to}>{c.label}</Link>
                          </li>
                        ))}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header__actions">
          <span className="header__cta">
            <Button onClick={openEnquiry} icon={<LuSend />}>
              Get a Quote
            </Button>
          </span>
          <button
            type="button"
            className="icon-btn header__burger"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer((d) => !d)}
          >
            {drawer ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} onQuote={() => { setDrawer(false); openEnquiry(); }} />
    </header>
  );
}
