import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

interface SectionProps {
  id?: string;
  tone?: 'white' | 'tint' | 'navy';
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}

export function Section({ id, tone = 'white', children, className = '', labelledBy }: SectionProps) {
  return (
    <section id={id} className={`section section--${tone} ${className}`.trim()} aria-labelledby={labelledBy}>
      <div className="container section__inner">{children}</div>
    </section>
  );
}

interface HeadingProps {
  eyebrow: string;
  icon: IconType;
  title: string;
  intro?: string;
  id: string;
  align?: 'left' | 'center';
  /** use h1 (only for the one page-level heading) */
  level?: 'h2' | 'h3';
}

/** One consistent heading pattern: eyebrow + icon, title, accent underline, intro. */
export function SectionHeading({ eyebrow, icon: Icon, title, intro, id, align = 'left', level = 'h2' }: HeadingProps) {
  return (
    <header className={`sec-head sec-head--${align}`}>
      <Reveal>
        <p className="eyebrow">
          <Icon aria-hidden="true" /> {eyebrow}
        </p>
      </Reveal>
      <SplitText as={level} text={title} id={id} className="sec-head__title" />
      <Reveal delay={0.1}>
        <span className="sec-head__rule" aria-hidden="true" />
        {intro ? <p className="sec-head__intro">{intro}</p> : null}
      </Reveal>
    </header>
  );
}
