import { LuBadgeCheck, LuLayers3, LuRepeat2, LuRocket, LuShieldCheck, LuTarget } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import type { ArticleItem } from '@/data/content';
import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: ArticleItem[];
  faqItems?: { question: string; answer: string }[];
}

const icons: Record<ArticleItem['icon'], IconType> = {
  target: LuTarget,
  repeat: LuRepeat2,
  layers: LuLayers3,
  shield: LuShieldCheck,
  rocket: LuRocket,
  badge: LuBadgeCheck,
};

export function ArticleBlock({ id, eyebrow, title, intro, items, faqItems = [] }: Props) {
  return (
    <Section id={id} tone="tint" labelledBy={`${id}-title`} className="cx-flush-top">
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} icon={LuTarget} title={title} intro={intro} align="center" />
      <div className="cx-article-grid">
        {items.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <Reveal as="article" key={item.title} delay={(i % 3) * 0.08} className="cx-article-card">
              <span className="why-card__icon" aria-hidden="true"><Icon /></span>
              <h3>{item.title}</h3>
              {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
          );
        })}
      </div>
      {faqItems.length > 0 ? (
        <div className="cx-extra-faq">
          <h3>Frequently asked questions</h3>
          <Accordion
            items={faqItems.map((item, i) => ({
              id: `content-faq-${i}`,
              title: item.question,
              content: <p>{item.answer}</p>,
            }))}
          />
        </div>
      ) : null}
    </Section>
  );
}
