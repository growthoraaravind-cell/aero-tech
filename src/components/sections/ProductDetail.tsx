import { LuArrowRight } from 'react-icons/lu';
import type { Detail } from '@/data/content';
import { useEnquiry } from '@/app/EnquiryContext';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';

interface Props {
  detail: Detail;
  tone: 'white' | 'tint';
  embedded?: boolean;
}

export function ProductDetail({ detail, tone, embedded = false }: Props) {
  const { openEnquiry } = useEnquiry();
  const content = (
    <div className={`cx-product-grid${embedded ? ' cx-product-grid--embedded' : ''}`}>
      <Reveal>
        <article className="cx-product-card">
          {!embedded ? <h3 className="cx-product-card__title">{detail.title}</h3> : null}
          <div className="cx-product-overview">
            {detail.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {detail.offer.length > 0 ? (
            <>
              <h4>What we offer</h4>
              <ul className="ticks cx-offer-list">
                {detail.offer.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          ) : null}
          {detail.steps.length > 0 ? (
            <>
              <h4>How we work</h4>
              <ol className="policy__list cx-step-list">
                {detail.steps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span className="cx-step-text">{step.text}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {detail.applications.length > 0 ? (
            <>
              <h4>Typical applications</h4>
              <ul className="chips cx-chips">
                {detail.applications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          ) : null}
        </article>
      </Reveal>
      <Reveal direction="left">
        <aside className="cx-glance" aria-label="At a glance">
          <h4>At a glance</h4>
          <dl>
            {detail.glance.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <Button onClick={openEnquiry} magnetic>Request a quote</Button>
        </aside>
      </Reveal>
    </div>
  );

  if (embedded) {
    return <div id={detail.id} className="cx-product-detail-embedded">{content}</div>;
  }

  return (
    <Section id={detail.id} tone={tone} labelledBy={`${detail.id}-title`} className="cx-flush-top">
      <SectionHeading id={`${detail.id}-title`} eyebrow={detail.eyebrow} icon={LuArrowRight} title={detail.title} />
      {content}
    </Section>
  );
}
