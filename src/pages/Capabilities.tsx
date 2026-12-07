import type { ReactNode } from 'react';
import { LuCog, LuFlaskConical, LuRoute, LuRuler, LuScanLine, LuWrench, LuPlaneTakeoff } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { PAGE_SEO } from '@/data/seo';
import { COMPANY } from '@/data/company';
import { GALLERY } from '@/data/gallery';
import { img } from '@/data/images';
import type { ImageAsset, Shape } from '@/types';
import { ProcessFlow } from '@/components/sections/Diagrams';
import { CtaBanner } from '@/components/sections/HomeSections';
import { content, article, gseItems, extraFaqs } from '@/data/content';
import { Link } from 'react-router-dom';
import { ProductDetail } from '@/components/sections/ProductDetail';
import { MiniDetailGrid } from '@/components/sections/MiniDetailGrid';
import { ArticleBlock } from '@/components/sections/ArticleBlock';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Capabilities', path: '/capabilities' },
];

interface FeatureProps {
  id: string;
  tone?: 'white' | 'tint';
  eyebrow: string;
  icon: IconType;
  title: string;
  image: ImageAsset;
  shape: Shape;
  flip?: boolean;
  children: ReactNode;
}

function Feature({ id, tone = 'white', eyebrow, icon, title, image, shape, flip = false, children }: FeatureProps) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <div className={`split ${flip ? 'split--flip' : ''}`}>
        <div className="split__text">
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} icon={icon} title={title} />
          <Reveal>{children}</Reveal>
        </div>
        <Reveal direction={flip ? 'left' : 'right'}>
          <ShapeImage image={image} shape={shape} ratio={shape === 'diamond' || shape === 'hexagon' ? '1 / 1' : '4 / 3'} />
        </Reveal>
      </div>
    </Section>
  );
}

export default function Capabilities() {
  const ghe = GALLERY.filter((g) => g.category === 'GHE & GSE');
  return (
    <>
      <Seo {...PAGE_SEO.capabilities} crumbs={crumbs} />
      <PageHero
        title="Aerospace Manufacturing Capabilities"
        intro="Precision machining, tooling, GHE and GSE, CNC programming and special processes, coordinated through one AS9100D system."
        crumbs={crumbs}
      />

      <Feature
        id="precision-machining"
        eyebrow="Precision Machining"
        icon={LuCog}
        title="High-Precision Components, Batch and Mass Production"
        image={img('components/component-50', 'Precision machined aerospace aluminium component')}
        shape="hexagon"
      >
        <p>
          APT produces high-precision components, mechanical assemblies, sub-systems and sub-assemblies in batch and mass production.
          Ten CNC machines, including 5-axis Haas UMC 750 SS and VF-5XT/40, plus 4-axis and 3-axis machining centres and a CNC lathe, give
          the flexibility to machine complex aerospace geometries.
        </p>
        <ul className="ticks">
          <li>5-axis, 4-axis and 3-axis milling, plus CNC turning</li>
          <li>CMM-backed inspection with CAD-based measurement</li>
          <li>All machines on UPS backup for uninterrupted cutting</li>
        </ul>
      </Feature>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.precisionMachining} tone="white" />

      <Feature
        id="tooling"
        tone="tint"
        eyebrow="Tooling"
        icon={LuWrench}
        title="Tools Designed and Made In-House"
        image={img('tooling/tooling-76', 'Tooling plate with locating pins')}
        shape="slant"
        flip
      >
        <p>
          APT designs and manufactures its own tooling, which shortens lead time and keeps process control in-house: machining fixtures,
          sheet-metal tools, contour templates and drill templates built with the same precision as the parts they support.
        </p>
      </Feature>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.tooling} tone="tint" />

      <Feature
        id="jigs-fixtures"
        eyebrow="Jigs and Fixtures"
        icon={LuRuler}
        title="Modular Jigs and Main Assembly Jigs"
        image={img('tooling/tooling-77', 'Machining fixture with clamps')}
        shape="diamond"
      >
        <p>
          Modular jigs for aerospace sub-assembly and main assembly jigs for various modules, along with machining fixtures that hold
          components accurately across set-ups.
        </p>
        <ul className="ticks">
          <li>Machining fixtures</li>
          <li>Sheet-metal tools and contour templates</li>
          <li>Drill templates</li>
          <li>Modular jigs for aerospace sub-assembly</li>
          <li>Main assembly jigs for various modules</li>
        </ul>
      </Feature>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.jigsFixtures} tone="white" />

      <Section id="ghe-gse" tone="tint" labelledBy="ghe-title">
        <SectionHeading
          id="ghe-title"
          eyebrow="GHE and GSE"
          icon={LuPlaneTakeoff}
          title="Ground Handling and Ground Support Equipment"
          intro="ALH blade dolly, assembly jig platform, ALH ground locks, Jaguar wing air transport jig, ladders, Hawk assembly platform and engine mounting stand."
          align="center"
        />
        <ul className="grid grid--4 ghe-grid">
          {ghe.map((g, i) => {
            const product = gseItems[i];
            return (
              <Reveal as="li" key={g.id} delay={(i % 4) * 0.08}>
                <Link to={`/products/${product.slug}`} className="cx-product-link">
                  <figure className="machine-fig">
                    <ShapeImage image={g.image} shape="rounded" ratio="4 / 3" />
                    <figcaption>
                      <strong>{g.caption}</strong>
                      <span>View product details</span>
                    </figcaption>
                  </figure>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.gheGse} tone="tint" />
      <MiniDetailGrid id="ghe-gse-items" items={gseItems} />

      <Feature
        id="cnc-programming"
        eyebrow="CNC Programming"
        icon={LuScanLine}
        title="SolidCAM Integrated in SOLIDWORKS"
        image={img('quality/solidcam', 'SolidCAM iMachining CAM software')}
        shape="rounded"
      >
        <p>{COMPANY.cnc.text}</p>
        <ul className="ticks">
          {COMPANY.cnc.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Feature>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.cncProgramming} tone="white" />

      <Section id="special-processes" tone="tint" labelledBy="sp-title">
        <SectionHeading
          id="sp-title"
          eyebrow="Special Processes (Outsourced)"
          icon={LuFlaskConical}
          title="Qualified Suppliers for Every Special Process"
          intro={COMPANY.outsourced.text}
          align="center"
        />
        <div className="grid grid--2 sp">
          <Reveal direction="left">
            <div className="sp-card">
              <h3>Heat treatment</h3>
              <ul className="chips">
                {COMPANY.outsourced.heatTreatment.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="sp-card">
              <h3>Surface and joining processes</h3>
              <ul className="chips">
                {COMPANY.outsourced.special.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.specialProcesses} tone="tint" />

      <Section id="process-flow" labelledBy="flow-title-sec">
        <SectionHeading
          id="flow-title-sec"
          eyebrow="Process Flow"
          icon={LuRoute}
          title="From Customer RFQ to Delivery"
          intro="A controlled path from enquiry to dispatch, with inspection before anything leaves the plant."
          align="center"
        />
        <ProcessFlow />
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={content.capabilities.processFlow} tone="white" />
      <ArticleBlock
        id="precision-article-more"
        eyebrow={article.eyebrow}
        title={article.title}
        intro={article.intro}
        items={article.items}
        faqItems={extraFaqs}
      />

      <CtaBanner />
    </>
  );
}
