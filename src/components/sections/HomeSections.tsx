import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  LuArrowRight,
  LuBadgeCheck,
  LuBookOpen,
  LuCog,
  LuHandshake,
  LuImages,
  LuInfo,
  LuRotate3D,
  LuSend,
  LuCircleHelp,
} from 'react-icons/lu';
import {
  CAPABILITIES,
  COMPANY,
  STATS,
  TRUST_POINTS,
  WHY_CHOOSE,
} from '@/data/company';
import { CUSTOMERS } from '@/data/customers';
import { GALLERY_PREVIEW } from '@/data/gallery';
import { FAQS } from '@/data/chatbot';
import { content } from '@/data/content';
import { img } from '@/data/images';
import { useEnquiry } from '@/app/EnquiryContext';
import { Button } from '@/components/ui/Button';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { TiltCard } from '@/components/ui/TiltCard';
import { CountUp } from '@/components/ui/CountUp';
import { Marquee } from '@/components/ui/Marquee';
import { Accordion } from '@/components/ui/Accordion';
import { BackgroundArt } from '@/components/ui/BackgroundArt';
import { LazyMachineShowcase } from '@/components/three/LazyMachineShowcase';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function TrustStrip() {
  return (
    <section id="trust" className="trust" aria-label="Why customers trust APT">
      <div className="container trust__inner">
        <ul className="trust__list">
          {TRUST_POINTS.map((t) => (
            <li key={t.label}>
              <t.icon aria-hidden="true" />
              <span>{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <Section tone="white" labelledBy="about-preview-title" className="about-prev">
      <BackgroundArt variant="gear" />
      <div className="split">
        <div className="split__text">
          <SectionHeading
            id="about-preview-title"
            eyebrow="About APT"
            icon={LuInfo}
            title="AS9100D Certified Aerospace Manufacturer in Bengaluru"
          />
          <Reveal>
            <p>{COMPANY.intro}</p>
            <p>{COMPANY.intro2}</p>
            {/* ADDED: more content */}
            <p>{content.home.aboutExtra}</p>
            <ul className="ticks">
              <li>Batch and mass production of high-precision components and assemblies</li>
              <li>In-house tooling, jigs and fixtures</li>
              <li>CAD/CAM programming and CMM-backed inspection</li>
            </ul>
            <Button to="/about" icon={<LuArrowRight />}>
              Discover Our Story
            </Button>
          </Reveal>
        </div>
        <div className="collage" aria-hidden={false}>
          <Reveal direction="scale" className="collage__a">
            <ShapeImage image={img('facility/facility-exterior', 'Aero Platina Technologies Private Limited building at the Hi-Tech Defence and Aerospace Park')} shape="diamond" ratio="1 / 1" />
          </Reveal>
          <Reveal direction="scale" delay={0.15} className="collage__b">
            <ShapeImage image={img('facility/facility-haas-line', 'Haas CNC machining centres on the APT shop floor')} shape="diamond" ratio="1 / 1" />
          </Reveal>
          <Reveal direction="scale" delay={0.3} className="collage__c">
            <ShapeImage image={img('facility/facility-operator-cnc', 'Operator working at a CNC machine')} shape="hexagon" ratio="1 / 1" />
          </Reveal>
          <Reveal direction="scale" delay={0.45} className="collage__d">
            <ShapeImage image={img('quality/quality-zeiss-cmm', 'Carl Zeiss CMM inspecting a part')} shape="circle" ratio="1 / 1" />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function CapabilityCards() {
  return (
    <Section tone="tint" labelledBy="cap-title" className="has-waves">
      <SectionHeading
        id="cap-title"
        eyebrow="What We Do"
        icon={LuCog}
        title="Services Built for Aerospace and Defence"
        intro="From a single fixture to batch production of flight-critical parts, under one AS9100D quality system."
        align="center"
      />
      <ul className="grid grid--3 cards cards--capabilities">
        {CAPABILITIES.map((c, i) => (
          <Reveal as="li" key={c.id} delay={(i % 3) * 0.1} className="cards__cell">
            <TiltCard className="cap-card">
              <div className="cap-card__media">
                <ShapeImage image={c.image} shape="slant" ratio="16 / 10" />
                <span className="cap-card__icon" aria-hidden="true">
                  <c.icon />
                </span>
              </div>
              <div className="cap-card__body">
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <ul className="ticks ticks--sm">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="cap-card__foot">
                <Link to={c.to} className="link-arrow" aria-label={`Learn more about ${c.title}`}>
                  Learn more <LuArrowRight aria-hidden="true" />
                </Link>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function StatsBand() {
  return (
    <section className="stats" aria-label="APT at a glance">
      <BackgroundArt variant="blueprint" />
      <div className="container">
        <ul className="stats__grid">
          {STATS.map((s) => (
            <li key={s.label} className="stat">
              <s.icon aria-hidden="true" className="stat__icon" />
              <p className="stat__num">
                {s.text ? s.text : <CountUp to={s.value ?? 0} prefix={s.prefix} suffix={s.suffix} plain={s.plain} />}
              </p>
              <p className="stat__label">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MachineTeaser() {
  return (
    <Section tone="white" labelledBy="m360-title">
      <SectionHeading
        id="m360-title"
        eyebrow="Machines in 360°"
        icon={LuRotate3D}
        title="Meet the Machines That Make Your Parts"
        intro="Rotate, zoom and see how each machine turns a billet into a finished aerospace component."
        align="center"
      />
      <LazyMachineShowcase mode="teaser" />
    </Section>
  );
}

export function GalleryPreview() {
  const reduced = useReducedMotion();
  const gridRef = useRef<HTMLUListElement>(null);
  const gridInView = useInView(gridRef, { amount: 0.15 });
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!gridInView || reduced) {
      setShowDetails(false);
      return;
    }

    let cycleTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      setShowDetails(true);
      cycleTimer = window.setInterval(() => {
        setShowDetails((current) => !current);
      }, 1500);
    }, 400);
    return () => {
      window.clearTimeout(showTimer);
      if (cycleTimer !== undefined) window.clearInterval(cycleTimer);
    };
  }, [gridInView, reduced]);

  return (
    <Section tone="tint" labelledBy="gal-prev-title" className="gal-prev">
      <SectionHeading
        id="gal-prev-title"
        eyebrow="Our Work"
        icon={LuImages}
        title="Components, Tooling and Precision Manufacturing"
        intro="Selected precision components and tooling from our shop floor."
        align="center"
      />
      <ul className="gal-prev__grid" ref={gridRef}>
        {GALLERY_PREVIEW.map((g, i) => {
          const topRow = i < 4;
          const delay = topRow ? i * 0.06 : (7 - i) * 0.06;
          return (
            <li className="gal-prev__item" key={g.id}>
              <motion.figure
                className="gal-card"
                animate={{
                  x: showDetails ? (topRow ? -140 : 140) : 0,
                  opacity: showDetails ? 0 : 1,
                  scale: showDetails ? 0.94 : 1,
                }}
                transition={{ duration: 0.5, delay, ease: 'easeInOut' }}
                aria-hidden={showDetails}
              >
                <ShapeImage image={g.image} shape="rounded" ratio="1 / 1" />
                <figcaption>{g.caption}</figcaption>
              </motion.figure>
              <motion.div
                className="gal-card__details"
                animate={{
                  x: showDetails ? 0 : topRow ? 140 : -140,
                  opacity: showDetails ? 1 : 0,
                  scale: showDetails ? 1 : 0.94,
                }}
                transition={{ duration: 0.5, delay, ease: 'easeInOut' }}
                aria-hidden={!showDetails}
              >
                <div className="gal-card__meta">
                  <p className="gal-card__category">{g.category}</p>
                  <span className="gal-card__index">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{g.caption}</h3>
                <span className="gal-card__rule" aria-hidden="true" />
                <p>{g.image.alt}</p>
              </motion.div>
            </li>
          );
        })}
      </ul>
      <div className="text-center section__cta">
        <Button to="/gallery" icon={<LuArrowRight />}>
          View Industries
        </Button>
      </div>
    </Section>
  );
}

export function CustomerMarquee() {
  return (
    <Section tone="white" labelledBy="cust-title" className="cust">
      <header className="sec-head sec-head--center cust__heading">
        <Reveal direction="none">
          <p className="eyebrow">
            <LuHandshake aria-hidden="true" /> TRUSTED BY
          </p>
        </Reveal>
        <h2 id="cust-title" className="sec-head__title cust__title">
          Major Direct Customers
        </h2>
        <Reveal direction="none" delay={0.2}>
          <div className="cust__underlines" aria-hidden="true">
            <span className="cust__underline cust__underline--primary" />
            <span className="cust__underline cust__underline--secondary" />
          </div>
          <p className="sec-head__intro">Aerospace, defence, space and engineering leaders rely on APT.</p>
        </Reveal>
      </header>
      <div className="cust__logo-strip">
        <Marquee label="Customer logos" duration={40}>
          {CUSTOMERS.map((c) => (
            <div className="logo-tile" key={c.name}>
              <img src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" />
            </div>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}

export function WhyChoose() {
  return (
    <Section tone="white" labelledBy="why-title">
      <SectionHeading
        id="why-title"
        eyebrow="Why Choose APT"
        icon={LuBadgeCheck}
        title="Quality, Delivery and Capacity You Can Plan Around"
        align="center"
      />
      <ul className="grid grid--3 why">
        {WHY_CHOOSE.map((w, i) => (
          <Reveal as="li" key={w.title} delay={(i % 3) * 0.1} className="why__item">
            <div className="why-card">
              <span className="why-card__icon" aria-hidden="true">
                <w.icon />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section tone="tint" labelledBy="faq-title">
      <SectionHeading
        id="faq-title"
        eyebrow="FAQ"
        icon={LuCircleHelp}
        title="Frequently Asked Questions"
        align="center"
      />
      <div className="faq">
        <Accordion
          defaultOpen="faq-0"
          items={FAQS.map((f, i) => ({
            id: `faq-${i}`,
            title: f.question,
            content: <p>{f.answer}</p>,
          }))}
        />
      </div>
    </Section>
  );
}

export function CtaBanner() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="cta" aria-labelledby="cta-title">
      <BackgroundArt variant="all" />
      <div className="container cta__inner">
        <div>
          <h2 id="cta-title">Have a drawing or requirement? Let us quote it.</h2>
          <p>Send your part details and the APT team will respond with a clear proposal.</p>
        </div>
        <div className="cta__actions">
          <Button onClick={openEnquiry} icon={<LuSend />}>
            Request a Quote
          </Button>
          <Button variant="secondary" to="/contact" icon={<LuBookOpen />}>
            Contact Details
          </Button>
        </div>
      </div>
    </section>
  );
}

