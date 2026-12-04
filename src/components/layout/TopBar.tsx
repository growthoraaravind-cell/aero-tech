import { LuMail, LuMapPin, LuPhone, LuAward } from 'react-icons/lu';
import { CONTACT } from '@/data/contact';

/** Contact strip shown above the header on every page. */
export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__list">
          <li>
            <a href={`tel:${CONTACT.phoneTel}`} aria-label={`Call ${CONTACT.phoneDisplay}`}>
              <LuPhone aria-hidden="true" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`}>
              <LuMail aria-hidden="true" />
              <span className="topbar__email">{CONTACT.email}</span>
            </a>
          </li>
          <li className="topbar__loc">
            <a href={CONTACT.mapLinkUrl} target="_blank" rel="noopener noreferrer" aria-label="Open location in maps">
              <LuMapPin aria-hidden="true" />
              <span>Devanahalli, Bengaluru</span>
            </a>
          </li>
        </ul>
        <p className="topbar__badge">
          <LuAward aria-hidden="true" />
          <span>AS9100D Certified</span>
        </p>
      </div>
    </div>
  );
}
