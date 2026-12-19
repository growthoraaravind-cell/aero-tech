import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectFade, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { LuArrowRight, LuChevronDown, LuPause, LuPlay, LuSend } from 'react-icons/lu';
import { HERO_SLIDES } from '@/data/media';
import type { HeroSlide } from '@/data/media';
import { useEnquiry } from '@/app/EnquiryContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Button } from '@/components/ui/Button';

function SlideMedia({
  slide,
  active,
  playing,
  onEnded,
  onProgress,
}: {
  slide: Extract<HeroSlide, { kind: 'video' }>;
  active: boolean;
  playing: boolean;
  onEnded: () => void;
  onProgress: (progress: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && playing) void v.play().catch(() => undefined);
    else v.pause();
  }, [active, playing]);

  return (
    <video
      ref={ref}
      className="hero__media"
      poster={slide.poster.src}
      muted
      playsInline
      preload={active ? 'auto' : 'none'}
      aria-hidden="true"
      tabIndex={-1}
      onEnded={onEnded}
      onError={onEnded}
      onTimeUpdate={(event) => {
        const video = event.currentTarget;
        if (video.duration) onProgress((video.currentTime / video.duration) * 100);
      }}
    >
      <source src={slide.mp4} type="video/mp4" />
    </video>
  );
}

export function Hero() {
  const { openEnquiry } = useEnquiry();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [progress, setProgress] = useState(0);
  const swiper = useRef<SwiperType | null>(null);
  const slide = HERO_SLIDES[active];

  useEffect(() => {
    if (!playing || slide.kind !== 'image') return;

    const startedAt = window.performance.now();
    const progressTimer = window.setInterval(() => {
      const nextProgress = Math.min(((window.performance.now() - startedAt) / slide.durationMs) * 100, 100);
      setProgress(nextProgress);
      if (nextProgress === 100) {
        window.clearInterval(progressTimer);
        swiper.current?.slideNext();
      }
    }, 50);

    return () => window.clearInterval(progressTimer);
  }, [active, playing, slide]);

  const toggle = (): void => {
    setPlaying((value) => !value);
  };

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured highlights">
      <Swiper
        modules={[EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop
        keyboard={{ enabled: true }}
        a11y={{ enabled: true }}
        onSwiper={(s) => {
          swiper.current = s;
        }}
        onSlideChange={(s) => {
          setActive(s.realIndex);
          setProgress(0);
        }}
        className="hero__swiper"
      >
        {HERO_SLIDES.map((s, i) => (
          <SwiperSlide key={s.id} aria-label={`${i + 1} of ${HERO_SLIDES.length}`}>
            {s.kind === 'video' ? (
              <SlideMedia
                slide={s}
                active={i === active}
                playing={playing}
                onEnded={() => {
                  if (i === active) swiper.current?.slideNext();
                }}
                onProgress={(value) => {
                  if (i === active) setProgress(value);
                }}
              />
            ) : (
              <img
                className="hero__media"
                src={s.image.src}
                alt={s.image.alt}
                width={s.image.width}
                height={s.image.height}
              />
            )}
            <div className="hero__veil" aria-hidden="true" />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="container hero__content">
        <div className="hero__copy" key={slide.id}>
          {active === 0 ? (
            <h1 className="hero__title">{slide.headline}</h1>
          ) : (
            <h2 className="hero__title">{slide.headline}</h2>
          )}
          <div className="hero__cta">
            <Button to="/capabilities" icon={<LuArrowRight />}>
              Our Services
            </Button>
            <Button variant="secondary" onClick={openEnquiry} icon={<LuSend />}>
              Request a Quote
            </Button>
          </div>
        </div>

      </div>

      <div className="hero__controls">
        <div className="container hero__controls-inner">
          <ol className="hero__bars" aria-label="Slides">
            {HERO_SLIDES.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={`hero__bar ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
                  onClick={() => swiper.current?.slideToLoop(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === active}
                >
                  <span style={{ width: `${i < active ? 100 : i === active ? progress : 0}%` }} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="icon-btn" onClick={toggle} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            {playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
          </button>
        </div>
      </div>

      <a href="#trust" className="hero__scroll" aria-label="Scroll down">
        <LuChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
