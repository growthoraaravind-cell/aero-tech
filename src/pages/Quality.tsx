import { useState } from 'react';
import { LuAward, LuGraduationCap, LuScrollText, LuMaximize2 } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { PAGE_SEO } from '@/data/seo';
import { COMPANY } from '@/data/company';
import { img } from '@/data/images';
import type { GalleryItem } from '@/types';
import { SingleLightbox } from '@/components/gallery/Lightbox';
import { TeamStrength } from '@/components/sections/PageSections';
import { CtaBanner } from '@/components/sections/HomeSections';
import { quality } from '@/data/content';
import { ProductDetail } from '@/components/sections/ProductDetail';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Quality and Certifications', path: '/quality' },
];

const certificate: GalleryItem = {
  id: 'as9100d',
  category: 'Facility',
  image: img('quality/as9100d-certificate', 'AS9100:2016 certificate issued to Aero Platina Technologies Private Limited by Novo Star Management Systems Solutions India Pvt Ltd'),
  caption: 'AS9100:2016 certificate',
};

export default function Quality() {
  const [open, setOpen] = useState(false);
  const t = COMPANY.training;
  return (
    <>
      <Seo {...PAGE_SEO.quality} crumbs={crumbs} />
      <PageHero
        title="Quality and Certifications"
        intro="AS9100D certification, a clear quality policy and a trained, hands-on workforce."
        crumbs={crumbs}
      />

      <Section id="certificate" labelledBy="cert-title">
        <div className="split">
          <div className="split__text">
            <SectionHeading id="cert-title" eyebrow="AS9100D Certificate" icon={LuAward} title="Certified to AS9100:2016" />
            <Reveal>
              <p>
                <strong>Standard:</strong> {COMPANY.certificate.standard}
                <br />
                <strong>Issued by:</strong> {COMPANY.certificate.issuer}
              </p>
              <p>
                <strong>Scope:</strong> {COMPANY.certificate.scope}
              </p>
              <p>Select the certificate to view it full size.</p>
            </Reveal>
          </div>
          <Reveal direction="right">
            <button type="button" className="cert" onClick={() => setOpen(true)} aria-label="View the AS9100D certificate full size" data-cursor="view">
              <img src={certificate.image.src} alt={certificate.image.alt} width={certificate.image.width} height={certificate.image.height} loading="lazy" decoding="async" />
              <span className="cert__badge">
                <LuMaximize2 aria-hidden="true" /> View
              </span>
            </button>
          </Reveal>
        </div>
        <SingleLightbox item={certificate} open={open} onClose={() => setOpen(false)} />
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={quality.certificate} tone="white" />

      <Section id="policy" tone="tint" labelledBy="policy-title">
        <SectionHeading id="policy-title" eyebrow="Quality Policy" icon={LuScrollText} title="Our Commitment to Customers" align="center" />
        <Reveal>
          <div className="policy">
            <p>{COMPANY.qualityPolicy.lead}</p>
            <ol className="policy__list">
              {COMPANY.qualityPolicy.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={quality.policy} tone="tint" />

      <Section id="training" labelledBy="train-title">
        <SectionHeading id="train-title" eyebrow="Training and Skills" icon={LuGraduationCap} title="A Workforce Trained Hands-On" intro={t.text} align="center" />
        <div className="train">
          <Reveal direction="left">
            <div className="ring" role="img" aria-label={`${t.handsOn} percent hands-on and ${t.theory} percent theory training`}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="50" className="ring__bg" />
                <circle cx="60" cy="60" r="50" className="ring__fg" strokeDasharray={`${(t.handsOn / 100) * 314} 314`} />
              </svg>
              <div className="ring__txt">
                <strong>{t.handsOn}%</strong>
                <span>hands-on</span>
                <small>{t.theory}% theory</small>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right">
            <ul className="ticks">
              <li>CNC machining, programming, operation and maintenance</li>
              <li>CMM inspection methods for quality inspectors</li>
              <li>Operators hold at least an ITI qualification</li>
              <li>Minimum two years of practical experience for machine operators</li>
              <li>Planned training in planning, communication, engineering fundamentals and quality</li>
            </ul>
          </Reveal>
        </div>
        <TeamStrength />
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={quality.training} tone="white" />

      <CtaBanner />
    </>
  );
}
