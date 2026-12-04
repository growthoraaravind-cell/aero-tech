import { LuHandshake, LuImages } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { PAGE_SEO } from '@/data/seo';
import { CUSTOMERS } from '@/data/customers';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { CtaBanner, PipelineStrip } from '@/components/sections/HomeSections';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Gallery and Customers', path: '/gallery' },
];

export default function GalleryCustomers() {
  return (
    <>
      <Seo {...PAGE_SEO.gallery} crumbs={crumbs} />
      <PageHero
        title="Gallery and Customers"
        intro="Components, tooling and ground support equipment from our shop floor, and the organisations that trust us."
        crumbs={crumbs}
      />

      <Section id="gallery" labelledBy="gallery-title">
        <SectionHeading id="gallery-title" eyebrow="Gallery" icon={LuImages} title="Components, Tooling, GHE and GSE" intro="Filter by category and select any image to enlarge." align="center" />
        <GalleryGrid />
      </Section>

      <Section id="customers" tone="tint" labelledBy="customers-title">
        <SectionHeading id="customers-title" eyebrow="Major Customers" icon={LuHandshake} title="Direct Customers across Aerospace, Defence and Space" align="center" />
        <ul className="logo-wall">
          {CUSTOMERS.map((c, i) => (
            <Reveal as="li" key={c.name} delay={(i % 5) * 0.05}>
              <div className="logo-tile logo-tile--wall" title={c.name}>
                <img src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" />
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <PipelineStrip id="pipeline" />
      <CtaBanner />
    </>
  );
}
