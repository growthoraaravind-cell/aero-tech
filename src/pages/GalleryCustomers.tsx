import { LuImages } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { PAGE_SEO } from '@/data/seo';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { CtaBanner } from '@/components/sections/HomeSections';
/* ADDED: client content */
import { IndustryCards } from '@/components/sections/IndustryCards';
import { ApproachBlock } from '@/components/sections/ApproachBlock';
import { industries } from '@/data/servicesIndustries';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: '/gallery' },
];

export default function GalleryCustomers() {
  return (
    <>
      <Seo {...PAGE_SEO.gallery} crumbs={crumbs} />
      <PageHero
        title="Industries"
        intro="Components and tooling from our shop floor, and the organisations that trust us."
        crumbs={crumbs}
      />

      <Section id="gallery" labelledBy="gallery-title">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          icon={LuImages}
          title="Manufacturing Across Industries"
          intro="Explore manufacturing and inspection imagery alongside aerospace, defence and space applications. Select an image to enlarge it."
          align="center"
        />
        <GalleryGrid />
      </Section>

      {/* ADDED: client content */}
      <IndustryCards items={industries.items} intro={industries.intro} />
      <ApproachBlock title={industries.approach.title} items={industries.approach.items} />

      {/* <Section id="customers" tone="tint" labelledBy="customers-title">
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
      </Section> */}
      <CtaBanner />
    </>
  );
}
