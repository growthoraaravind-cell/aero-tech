import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

interface Options {
  rootMargin?: string;
  threshold?: number;
  /** stay true after first intersection */
  once?: boolean;
}

export function useInView<T extends Element>(
  options: Options = {},
): [RefObject<T>, boolean] {
  const { rootMargin = '0px', threshold = 0.15, once = true } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold, once]);

  return [ref, inView];
}
