import { LuCog, LuLayers, LuMicroscope, LuPuzzle, LuRuler } from 'react-icons/lu';
import type { Division } from '@/data/servicesIndustries';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';

const icons = {
  cnc: LuCog,
  assembly: LuPuzzle,
  tooling: LuRuler,
  quality: LuMicroscope,
};

export function ServiceDivisions({ divisions }: { divisions: Division[] }) {
  return (
    <Section tone="white" labelledBy="service-divisions-title" className="si-service-section">
      <SectionHeading
        id="service-divisions-title"
        eyebrow="Services"
        icon={LuLayers}
        title="Core Service Divisions"
        intro="Core services, delivered through one accountable manufacturing partner under an AS9100D quality system."
        align="center"
      />
      <div className="si-service-grid">
        {divisions.map((division, index) => {
          const Icon = icons[division.icon];
          const card = (
            <article className="si-service-card">
              <div className="si-service-card__head">
                <span className="si-service-number" aria-hidden="true">{division.number}</span>
                <span className="si-service-icon" aria-hidden="true"><Icon /></span>
              </div>
              <h3>{division.title}</h3>
              <ul className="ticks si-service-list">
                {division.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              {division.anchor ? (
                <a className="si-service-link" href={division.anchor} aria-label={`Learn more about ${division.title}`}>
                  Learn more
                </a>
              ) : null}
            </article>
          );
          return (
            <Reveal key={division.title} as="div" className={`si-service-cell si-service-cell--${index + 1}`} delay={(index % 3) * 0.08}>
              {card}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
