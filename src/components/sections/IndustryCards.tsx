import {
  LuFactory,
  LuFlaskConical,
  LuPlane,
  LuPlaneTakeoff,
  LuSatellite,
  LuShield,
} from 'react-icons/lu';
import type { IndustryItem } from '@/data/servicesIndustries';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { TiltCard } from '@/components/ui/TiltCard';

const icons = {
  aerospace: LuPlane,
  defence: LuShield,
  space: LuSatellite,
  aviation: LuPlaneTakeoff,
  industrial: LuFactory,
  research: LuFlaskConical,
};

interface Props {
  items: IndustryItem[];
  intro?: string[];
  compact?: boolean;
}

export function IndustryCards({ items, intro, compact = false }: Props) {
  if (compact) {
    return (
      <Section tone="tint" labelledBy="home-industries-title" className="si-industries-si si-industries-si--compact">
        <SectionHeading
          id="home-industries-title"
          eyebrow="Industries We Serve"
          icon={LuFactory}
          title="Industries We Serve"
          align="center"
        />
        <div className="si-industry-grid si-industry-grid--compact">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} className="si-industry-chip-wrap">
                <a className="si-industry-chip" href="/gallery#industries-served">
                  <span className="si-industry-chip__icon" aria-hidden="true"><Icon /></span>
                  <span>{item.title}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
        <div className="si-industries-cta">
          <a className="btn btn--primary" href="/gallery#industries-served">View all industries</a>
        </div>
      </Section>
    );
  }

  return (
    <Section id="industries-served" tone="white" labelledBy="industries-served-title" className="si-industries-si">
      <SectionHeading
        id="industries-served-title"
        eyebrow="Industries Served"
        icon={LuFactory}
        title="Industries We Serve"
        align="center"
      />
      {intro?.length ? (
        <div className="si-industry-intro">
          {intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      ) : null}
      <div className="si-industry-grid">
        {items.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal as="div" key={item.title} className="si-industry-cell" delay={(index % 3) * 0.08}>
              <TiltCard className="si-industry-card">
                <span className="si-industry-icon" aria-hidden="true"><Icon /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
