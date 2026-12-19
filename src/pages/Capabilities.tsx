import { useCallback, useEffect, useRef } from 'react';
import { LuArrowRight, LuChevronLeft, LuChevronRight, LuCog, LuMicroscope, LuRuler, LuWrench } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { PAGE_SEO } from '@/data/seo';
import { img } from '@/data/images';
import type { ImageAsset, Shape } from '@/types';
import { CtaBanner } from '@/components/sections/HomeSections';
import { content, article, extraFaqs } from '@/data/content';
import type { Detail } from '@/data/content';
import { ProductDetail } from '@/components/sections/ProductDetail';
import { ArticleBlock } from '@/components/sections/ArticleBlock';
import { useReducedMotion } from '@/hooks/useReducedMotion';
/* ADDED: client content */
import { ServiceDivisions } from '@/components/sections/ServiceDivisions';
import { ApproachBlock } from '@/components/sections/ApproachBlock';
import { CommitmentBand } from '@/components/sections/CommitmentBand';
import { commitment, services as clientServices } from '@/data/servicesIndustries';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/capabilities' },
];

const services = [
  {
    title: 'Precision CNC Machining',
    image: img('services/Precision CNC machining image', 'CNC machine cutting a precision aerospace component'),
    description: 'High-precision aerospace parts in batch and mass production, supported by 3-, 4- and 5-axis machining.',
    href: '#precision-machining-more',
  },
  {
    title: 'Quality Assurance and Metrology',
    image: img('services/Quality assurance and metrology', 'Coordinate measuring machine inspecting a machined aerospace part'),
    description: 'CMM inspection and metrology help verify critical dimensions against engineering requirements.',
    href: '/quality',
  },
  {
    title: 'Aerospace Component Manufacturing',
    image: img('services/Aerospace components manufacturing', 'Precision-machined aerospace components arranged for inspection'),
    description: 'Controlled production of aerospace components, from machining through inspection and delivery.',
    href: '#precision-machining-more',
  },
  {
    title: 'Tooling, Jigs and Fixtures',
    image: img('services/Aerospace components, tooling, jigs ad fixtures', 'Aerospace assembly structure held in a large precision fixture'),
    description: 'Integrated tooling and fixture support for accurate, repeatable aerospace manufacturing.',
    href: '#tooling-more',
  },
  {
    title: 'Aerospace Jigs and Fixtures',
    image: img('services/Aerospace jigsaw and fixtures', 'Precision aerospace components and fixtures on an inspection table'),
    description: 'Modular sub-assembly and main assembly jigs manufactured in-house.',
    href: '#jigs-fixtures-more',
  },
];

interface FeatureProps {
  id: string;
  tone?: 'white' | 'tint';
  eyebrow: string;
  icon: IconType;
  title: string;
  image: ImageAsset;
  shape: Shape;
  detail: Detail;
}

function Feature({ id, tone = 'white', eyebrow, icon, title, image, shape, detail }: FeatureProps) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`} className="service-feature">
      <div className="split service-feature__split">
        <Reveal className="service-feature__media-reveal" direction="left">
          <div className="service-feature__media">
            <ShapeImage image={image} shape={shape} ratio={shape === 'diamond' || shape === 'hexagon' ? '1 / 1' : '4 / 3'} />
          </div>
        </Reveal>
        <div className="split__text service-feature__text">
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} icon={icon} title={title} />
          <ProductDetail detail={detail} tone={tone} embedded />
        </div>
      </div>
    </Section>
  );
}

export default function Capabilities() {
  const servicesSlider = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const moveServices = useCallback((direction: -1 | 1) => {
    const viewport = servicesSlider.current;
    const track = viewport?.querySelector<HTMLElement>('.services-grid');
    const slides = track ? Array.from(track.querySelectorAll<HTMLElement>('.service-slide')) : [];
    if (!viewport || !track || slides.length === 0) return;

    const stride = slides.length > 1
      ? slides[1].offsetLeft - slides[0].offsetLeft
      : slides[0].offsetWidth;
    if (stride <= 0) return;

    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap) || 0;
    const visibleCount = Math.max(1, Math.floor((viewport.clientWidth + gap) / stride));
    const lastIndex = Math.max(0, slides.length - visibleCount);
    const currentIndex = Math.round(viewport.scrollLeft / stride);
    const nextIndex = currentIndex + direction;
    const wrappedIndex = nextIndex > lastIndex ? 0 : nextIndex < 0 ? lastIndex : nextIndex;

    viewport.scrollTo({
      left: wrappedIndex * stride,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      const viewport = servicesSlider.current;
      if (viewport && !viewport.matches(':hover') && !viewport.contains(document.activeElement)) {
        moveServices(1);
      }
    }, 2000);

    return () => window.clearInterval(timer);
  }, [moveServices, reducedMotion]);

  return (
    <>
      <Seo {...PAGE_SEO.capabilities} crumbs={crumbs} />
      <PageHero
        title="Services"
        intro="Precision machining, aerospace components, tooling, jigs and fixtures, assemblies and quality assurance — coordinated through one AS9100D system."
        crumbs={crumbs}
        backgroundImage="/images/gallery/aero-best%20part%20manufacturing%20(8).jpeg"
      />

      {/* ADDED: client content */}
      <Section tone="white" labelledBy="service-overview-title" className="si-service-overview">
        <SectionHeading
          id="service-overview-title"
          eyebrow="Service Overview"
          icon={LuCog}
          title="Manufacturing Services for Aerospace and Defence"
          align="center"
        />
        <div className="si-industry-intro">
          {clientServices.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Section>

      {/* ADDED: client content */}
      <ServiceDivisions divisions={clientServices.divisions} />

      <Section tone="tint" labelledBy="services-overview-title" className="services-showcase">
        <SectionHeading
          id="services-overview-title"
          eyebrow="Manufacturing Services"
          icon={LuCog}
          title="What We Do"
          intro="A complete manufacturing partner, from tooling through precision production, assembly and inspection."
          align="center"
        />
        <div className="services-carousel">
          <div
            className="services-viewport"
            ref={servicesSlider}
            role="region"
            aria-label="Our services"
            tabIndex={0}
          >
            <div className="services-grid">
              {services.map((service, index) => (
                <Reveal key={service.title} className="service-slide" delay={(index % 3) * 0.08}>
                  <article className="service-card" role="group" aria-label={`${service.title}, ${index + 1} of ${services.length}`}>
                    <div className="service-card__image">
                      <img
                        src={service.image.src}
                        alt={service.image.alt}
                        width={service.image.width}
                        height={service.image.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="service-card__number" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="service-card__body">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <a className="service-card__link" href={service.href} aria-label={`Explore ${service.title}`}>
                        <span>Explore service</span>
                        <LuArrowRight aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="services-carousel__controls">
            <button type="button" aria-label="Previous services" onClick={() => moveServices(-1)}>
              <LuChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next services" onClick={() => moveServices(1)}>
              <LuChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </Section>

      <Feature
        id="precision-machining"
        eyebrow="Precision Machining"
        icon={LuCog}
        title="High-Precision Components, Batch and Mass Production"
        image={img('components/component-50', 'Precision machined aerospace aluminium component')}
        shape="hexagon"
        detail={content.capabilities.precisionMachining}
      />

      <Feature
        id="tooling"
        tone="tint"
        eyebrow="Tooling"
        icon={LuWrench}
        title="Tools Manufactured In-House"
        image={img('tooling/tooling-76', 'Tooling plate with locating pins')}
        shape="slant"
        detail={content.capabilities.tooling}
      />

      <Feature
        id="jigs-fixtures"
        eyebrow="Jigs and Fixtures"
        icon={LuRuler}
        title="Modular Jigs and Main Assembly Jigs"
        image={img('tooling/tooling-77', 'Machining fixture with clamps')}
        shape="diamond"
        detail={content.capabilities.jigsFixtures}
      />

      {/* ADDED: client content */}
      <Section id="quality-metrology" tone="white" labelledBy="quality-metrology-title">
        <SectionHeading
          id="quality-metrology-title"
          eyebrow="Quality Assurance"
          icon={LuMicroscope}
          title="Quality Assurance and Metrology"
          align="center"
        />
        <div className="sp-card">
          <ul className="ticks">
            {clientServices.divisions[2].bullets.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </Section>

      {/* ADDED: more content */}
    
      {/* ADDED: client content */}
      <ApproachBlock title={clientServices.approach.title} items={clientServices.approach.items} />

      <ArticleBlock
        id="precision-article-more"
        eyebrow={article.eyebrow}
        title={article.title}
        intro={article.intro}
        items={article.items}
        faqItems={extraFaqs}
      />

      {/* ADDED: client content */}
      <CommitmentBand headline={commitment.headline} text={commitment.text} />

      <CtaBanner />
    </>
  );
}
