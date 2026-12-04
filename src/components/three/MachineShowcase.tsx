import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { GiGearHammer, GiCctvCamera } from 'react-icons/gi';
import { MdPrecisionManufacturing } from 'react-icons/md';
import { TbEngine } from 'react-icons/tb';
import { LuChevronLeft, LuChevronRight, LuPause, LuPlay, LuArrowRight } from 'react-icons/lu';
import { MACHINES } from '@/data/machines';
import type { MachineVariant } from '@/types';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { Rotate360 } from './Rotate360';

const MachineViewer = lazy(() => import('./MachineViewer'));

const ICONS: Record<MachineVariant, ReactElement> = {
  umc5: <MdPrecisionManufacturing />,
  vmc5: <GiGearHammer />,
  vmc4: <MdPrecisionManufacturing />,
  vmc4dark: <GiGearHammer />,
  vmc3: <MdPrecisionManufacturing />,
  lathe: <TbEngine />,
  cmm: <GiCctvCamera />,
};

const SLIDE_MS = 16000;
const STEP_MS = 3200;

interface Props {
  mode?: 'full' | 'teaser';
}

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/** 360° machine showcase: auto-sliding carousel + auto-rotating 3D viewer + animated "How it works". */
export default function MachineShowcase({ mode = 'full' }: Props) {
  const machines = MACHINES.filter((m) => m.in360);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [processPlaying, setProcessPlaying] = useState(true);
  const [autoSlide, setAutoSlide] = useState(true);
  const [gl, setGl] = useState(true);
  const swiper = useRef<SwiperType | null>(null);
  const machine = machines[index];

  useEffect(() => {
    setGl(webglAvailable());
  }, []);

  // reset the process animation whenever the machine changes
  useEffect(() => {
    setStep(0);
  }, [index]);

  useEffect(() => {
    if (!processPlaying) return undefined;
    const id = window.setInterval(() => setStep((s) => (s + 1) % machine.steps.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [processPlaying, machine.steps.length]);

  useEffect(() => {
    if (!autoSlide) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % machines.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [autoSlide, machines.length]);

  useEffect(() => {
    swiper.current?.slideTo(index);
  }, [index]);

  const go = useCallback(
    (i: number): void => {
      setAutoSlide(false);
      setIndex((i + machines.length) % machines.length);
    },
    [machines.length],
  );

  const viewer = !gl ? (
    machine.frames ? (
      <Rotate360 basePath={machine.frames.basePath} count={machine.frames.count} ext={machine.frames.ext} alt={`${machine.name} 360 degree view`} />
    ) : (
      <ShapeImage image={machine.image} shape="rounded" ratio="4 / 3" zoomOnHover={false} />
    )
  ) : (
    <Suspense fallback={<div className="viewer viewer--loading"><Loader label="Loading 3D viewer" /></div>}>
      <MachineViewer machine={machine} step={step} processPlaying={processPlaying} onFail={() => setGl(false)} />
    </Suspense>
  );

  return (
    <div className={`showcase showcase--${mode}`}>
      <div className="showcase__stage">
        {viewer}
        <div className="showcase__nav">
          <button type="button" className="icon-btn" onClick={() => go(index - 1)} aria-label="Previous machine">
            <LuChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setAutoSlide((a) => !a)}
            aria-pressed={autoSlide}
            aria-label={autoSlide ? 'Pause automatic machine slideshow' : 'Play automatic machine slideshow'}
          >
            {autoSlide ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
          </button>
          <button type="button" className="icon-btn" onClick={() => go(index + 1)} aria-label="Next machine">
            <LuChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="showcase__info" aria-live="polite">
        <p className="eyebrow">{machine.type}</p>
        <h3 className="showcase__name">{machine.name}</h3>
        <p>{machine.summary}</p>

        <table className="spec-table">
          <caption className="sr-only">{machine.name} specifications</caption>
          <tbody>
            {machine.specs.map((s) => (
              <tr key={s.label}>
                <th scope="row">{s.label}</th>
                <td>{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {mode === 'full' ? (
          <div className="how">
            <div className="how__head">
              <h4>How it works</h4>
              <button
                type="button"
                className="icon-btn icon-btn--sm"
                onClick={() => setProcessPlaying((p) => !p)}
                aria-pressed={processPlaying}
                aria-label={processPlaying ? 'Pause process animation' : 'Play process animation'}
              >
                {processPlaying ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
              </button>
            </div>
            <ol className="how__steps">
              {machine.steps.map((s, i) => (
                <li key={s.title} className={`${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}>
                  <button type="button" onClick={() => { setProcessPlaying(false); setStep(i); }} aria-current={i === step ? 'step' : undefined}>
                    <span className="how__num">{i + 1}</span>
                    <span className="how__txt">
                      <strong>{s.title}</strong>
                      {i === step ? <span>{s.text}</span> : null}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="how__bar" aria-hidden="true">
              <span style={{ width: `${((step + 1) / machine.steps.length) * 100}%` }} />
            </div>
          </div>
        ) : (
          <Button to="/infrastructure#machines-360" icon={<LuArrowRight />}>
            Explore all machines in 360°
          </Button>
        )}
      </div>

      <div className="showcase__thumbs">
        <Swiper
          modules={[A11y, Keyboard]}
          onSwiper={(s) => {
            swiper.current = s;
          }}
          slidesPerView={2.2}
          spaceBetween={12}
          keyboard={{ enabled: true }}
          breakpoints={{ 640: { slidesPerView: 3.2 }, 1024: { slidesPerView: 6, spaceBetween: 16 } }}
          a11y={{ enabled: true }}
        >
          {machines.map((m, i) => (
            <SwiperSlide key={m.id}>
              <button
                type="button"
                className={`thumb ${i === index ? 'is-active' : ''}`}
                onClick={() => go(i)}
                aria-pressed={i === index}
                aria-label={`Show ${m.name}`}
                data-cursor="drag"
              >
                <span className="thumb__icon" aria-hidden="true">
                  {ICONS[m.variant]}
                </span>
                <span className="thumb__name">{m.name}</span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
