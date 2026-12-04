import { createContext, useContext, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

interface LenisApi {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number }) => void;
}

const LenisContext = createContext<LenisApi>({
  scrollTo: (target, opts) => {
    if (typeof target === 'number') window.scrollTo({ top: target });
    else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView();
    } else target.scrollIntoView();
    void opts;
  },
});

export const useLenis = (): LenisApi => useContext(LenisContext);

/** Smooth inertial scrolling. Disabled automatically for prefers-reduced-motion. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (time: number): void => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const api: LenisApi = {
    scrollTo: (target, opts) => {
      const offset = opts?.offset ?? -120;
      const l = lenisRef.current;
      if (l) {
        l.scrollTo(target, { offset });
        return;
      }
      if (typeof target === 'number') window.scrollTo({ top: target });
      else {
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'auto' });
        }
      }
    },
  };

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}
