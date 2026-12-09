import { Link } from 'react-router-dom';
import { LuMail, LuMapPin, LuPhone, LuGlobe, LuAward } from 'react-icons/lu';
import { CONTACT, ADDRESS_ONE_LINE } from '@/data/contact';
import { FOOTER_LINKS, NAV } from '@/data/nav';
import { LOGO } from '@/data/images';
import { BackgroundArt } from '@/components/ui/BackgroundArt';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__art" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero/aerospace_footerMobile.webp" width={900} height={1400} />
          <img
            src="/images/hero/aerospace_footer.webp"
            alt=""
            width={1920}
            height={720}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <BackgroundArt variant="gear" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <img src={LOGO.src} alt="Aero Platina Technologies Private Limited" width={LOGO.width} height={LOGO.height} loading="lazy" decoding="async" />
          </div>
          <p>
            Precision Engineering for Aerospace &amp; Defence. An AS9100D certified MSME established in 2018 at the Hi-Tech
            Defence &amp; Aerospace Park, Devanahalli, Bengaluru.
          </p>
          <p className="footer__cert">
            <LuAward aria-hidden="true" /> AS9100D Certified
          </p>
        </div>

        <nav aria-label="Footer" className="footer__col">
          <h2 className="footer__h">Explore</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__h">Capabilities</h2>
          <ul>
            <li><Link to="/capabilities#precision-machining">Precision Machining</Link></li>
            <li><Link to="/capabilities#jigs-fixtures">Jigs and Fixtures</Link></li>
            <li><Link to="/capabilities#cnc-programming">CNC Programming</Link></li>
            <li><Link to="/capabilities#special-processes">Special Processes</Link></li>
            <li><Link to="/infrastructure#machines-360">360° Machine Gallery</Link></li>
          </ul>
        </div>

        <address className="footer__col footer__contact">
          <h2 className="footer__h">Contact</h2>
          <ul>
            <li>
              <LuMapPin aria-hidden="true" />
              <span>{ADDRESS_ONE_LINE}</span>
            </li>
            <li>
              <LuPhone aria-hidden="true" />
              <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <LuMail aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <LuGlobe aria-hidden="true" />
              <a href={CONTACT.website} target="_blank" rel="noopener noreferrer">
                www.aeroplatinatechnologies.com
              </a>
            </li>
          </ul>
        </address>
      </div>
      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>© {year} {CONTACT.companyName}. All rights reserved.</p>
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
