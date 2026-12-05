import { LuClock, LuExternalLink, LuMail, LuMapPin, LuPhone, LuGlobe } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { PAGE_SEO } from '@/data/seo';
import { ADDRESS_ONE_LINE, CONTACT, whatsappLink } from '@/data/contact';
import { EnquiryForm } from '@/components/widgets/EnquiryForm';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function Contact() {
  const rows = [
    { icon: LuMapPin, label: 'Address', node: <address>{ADDRESS_ONE_LINE}</address> },
    { icon: LuPhone, label: 'Phone', node: <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a> },
    { icon: LuMail, label: 'Email', node: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> },
    { icon: LuGlobe, label: 'Website', node: <a href={CONTACT.website} target="_blank" rel="noopener noreferrer">www.aeroplatinatechnologies.com</a> },
    { icon: LuClock, label: 'Working hours', node: <span>{CONTACT.hours}</span> },
  ];
  return (
    <>
      <Seo {...PAGE_SEO.contact} crumbs={crumbs} />
      <PageHero
        title="Contact Aero Platina Technologies Private Limited"
        intro="Send us your drawing or requirement. We are at the Hi-Tech Defence and Aerospace Park, Devanahalli, Bengaluru."
        crumbs={crumbs}
      />

      <Section labelledBy="contact-title">
        <div className="contact">
          <div>
            <SectionHeading id="contact-title" eyebrow="Get in Touch" icon={LuMail} title="We Would Like to Hear from You" />
            <Reveal>
              <ul className="contact__list">
                {rows.map((r) => (
                  <li key={r.label}>
                    <span className="contact__icon" aria-hidden="true">
                      <r.icon />
                    </span>
                    <span>
                      <strong>{r.label}</strong>
                      {r.node}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="contact__actions">
                <a className="btn btn--secondary" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <span className="btn__label">Chat on WhatsApp</span>
                  <span className="btn__icon" aria-hidden="true"><FaWhatsapp /></span>
                </a>
                <a className="btn btn--ghost" href={CONTACT.mapLinkUrl} target="_blank" rel="noopener noreferrer">
                  <span className="btn__label">Open in Maps</span>
                  <span className="btn__icon" aria-hidden="true"><LuExternalLink /></span>
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div className="contact__form">
              <h2 className="contact__form-title">Send an enquiry</h2>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>

        <div className="map">
          <iframe
            title="Map showing the Aero Platina Technologies Private Limited location at Hi-Tech Defence and Aerospace Park, Devanahalli"
            src={CONTACT.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Section>
    </>
  );
}
