import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

type Mode = 'default' | 'link' | 'view' | 'drag';

/** Dot + trailing ring. Off for touch devices and reduced motion. */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('default');
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return undefined;
    document.documentElement.classList.add('has-cursor');
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const onMove = (e: MouseEvent): void => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as Element | null;
      const el = t?.closest?.('[data-cursor], a, button, input, textarea, select, label');
      const attr = el?.getAttribute('data-cursor');
      if (attr === 'view' || attr === 'drag') setMode(attr);
      else setMode(el ? 'link' : 'default');
    };
    const loop = (): void => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true">
      <div ref={dot} className="cursor__dot" />
      <div ref={ring} className={`cursor__ring cursor__ring--${mode}`}>
        <span>{mode === 'view' ? 'View' : mode === 'drag' ? 'Drag' : ''}</span>
      </div>
    </div>
  );
}
