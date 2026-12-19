import { Link } from 'react-router-dom';
import { LuChevronRight, LuHouse } from 'react-icons/lu';
import { SplitText } from './SplitText';
import { BackgroundArt } from './BackgroundArt';
import { Reveal } from './Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface Crumb {
  name: string;
  path: string;
}

interface Props {
  title: string;
  intro: string;
  crumbs: Crumb[];
  backgroundImage?: string;
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path}>
              {last ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link to={c.path}>
                  {i === 0 ? <LuHouse aria-hidden="true" /> : null}
                  {c.name}
                </Link>
              )}
              {!last ? <LuChevronRight aria-hidden="true" className="crumbs__sep" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Consistent inner-page banner: breadcrumb, H1, intro and background shapes. */
export function PageHero({ title, intro, crumbs, backgroundImage }: Props) {
  const reduced = useReducedMotion();

  return (
    <section className={`page-hero${backgroundImage ? ' page-hero--image' : ''}`}>
      {backgroundImage ? (
        <img className="page-hero__image" src={backgroundImage} alt="" aria-hidden="true" decoding="async" />
      ) : !reduced ? (
        <video
          className="page-hero__video"
          src="/videos/bgbedcrump.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
      <div className="page-hero__overlay" aria-hidden="true" />
      <BackgroundArt variant="all" />
      <div className="container page-hero__inner">
        <Breadcrumbs crumbs={crumbs} />
        <SplitText as="h1" text={title} immediate className="page-hero__title" />
        <Reveal delay={0.15}>
          <p className="page-hero__intro">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}
