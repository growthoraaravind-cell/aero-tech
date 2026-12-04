import { GEAR_MARK } from '@/data/images';

/** Branded Suspense fallback with the rotating gear logo. */
export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <img src={GEAR_MARK.src} alt="" width={72} height={72} className="loader__gear" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
