import { useEffect, useRef } from 'react';
import { GEAR_MARK } from '@/data/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Props {
  variant?: 'gear' | 'blueprint' | 'shapes' | 'all';
  className?: string;
}

/** Decorative layer: faint rotating gear watermark, blueprint grid, floating diamonds/hexagons with parallax. */
export function BackgroundArt({ variant = 'all', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || variant === 'gear' || variant === 'blueprint') return undefined;
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.setProperty('--py', `${(center * -0.08).toFixed(1)}px`);
    };
    const onScroll = (): void => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, variant]);

  const show = (v: Props['variant']): boolean => variant === 'all' || variant === v;

  return (
    <div ref={ref} className={`bgart ${className}`.trim()} aria-hidden="true">
      {show('blueprint') ? <div className="bgart__grid" /> : null}
      {show('gear') ? (
        <img src={GEAR_MARK.src} alt="" className="bgart__gear" width={GEAR_MARK.width} height={GEAR_MARK.height} loading="lazy" decoding="async" />
      ) : null}
      {show('shapes') ? (
        <>
          <span className="bgart__shape bgart__shape--diamond" />
          <span className="bgart__shape bgart__shape--hex" />
          <span className="bgart__shape bgart__shape--diamond2" />
          <svg className="bgart__plane" viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M10 62 L120 56 L170 20 L182 22 L150 58 L192 60 L196 66 L150 70 L182 104 L170 106 L120 72 L10 68 Z" />
            <path d="M30 62 H110 M30 68 H110" strokeDasharray="3 4" />
          </svg>
        </>
      ) : null}
    </div>
  );
}

export function WaveDivider({ flip = false, tone = 'tint' }: { flip?: boolean; tone?: 'tint' | 'white' }) {
  return (
    <div className={`wave wave--${tone} ${flip ? 'wave--flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0 40 C 240 100 480 -10 720 40 C 960 90 1200 0 1440 40 L1440 80 L0 80 Z" />
      </svg>
    </div>
  );
}
