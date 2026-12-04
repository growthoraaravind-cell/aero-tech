import { lazy, Suspense } from 'react';
import { useInView } from '@/hooks/useInView';
import { Loader } from '@/components/ui/Loader';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const MachineShowcase = lazy(() => import('./MachineShowcase'));

/** Loads the three.js bundle only once the section scrolls close to the viewport. */
export function LazyMachineShowcase({ mode = 'full' }: { mode?: 'full' | 'teaser' }) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '300px 0px', threshold: 0 });
  return (
    <div ref={ref} className="showcase-wrap">
      {inView ? (
        <ErrorBoundary fallback={<p className="text-center">The 3D viewer could not be loaded on this device.</p>}>
          <Suspense fallback={<div className="viewer viewer--loading"><Loader label="Loading 3D viewer" /></div>}>
            <MachineShowcase mode={mode} />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <div className="viewer viewer--loading" aria-hidden="true" />
      )}
    </div>
  );
}
