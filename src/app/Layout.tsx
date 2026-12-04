import { Suspense, useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Loader } from '@/components/ui/Loader';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { FloatingWidgets } from '@/components/widgets/FloatingWidgets';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Scrolls to top on route change, or to the #hash target (also when only the hash changes). */
function ScrollManager() {
  const { pathname, hash, search } = useLocation();
  const { scrollTo } = useLenis();
  const first = useRef(true);

  useEffect(() => {
    const go = (): void => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          scrollTo(el, { offset: -130 });
          return;
        }
      }
      if (!first.current || pathname !== '/') scrollTo(0);
    };
    // wait one frame (and a little for lazy pages) so the target exists
    const t1 = window.setTimeout(go, hash ? 350 : 0);
    first.current = false;
    return () => window.clearTimeout(t1);
  }, [pathname, hash, search, scrollTo]);

  return null;
}

export function Layout() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const outlet = useOutlet();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <ScrollManager />
      <div className="site-top">
        <TopBar />
        <Header />
      </div>
      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <Suspense fallback={<Loader label="Loading page" />}>{outlet}</Suspense>
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
