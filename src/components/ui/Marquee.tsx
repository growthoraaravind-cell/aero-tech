import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** seconds for one full loop */
  duration?: number;
  label: string;
}

/** CSS-only infinite marquee. Content is duplicated once; the duplicate is hidden from assistive tech. */
export function Marquee({ children, duration = 40, label }: Props) {
  return (
    <div className="marquee" role="group" aria-label={label}>
      <div className="marquee__track" style={{ animationDuration: `${duration}s` }}>
        <div className="marquee__row">{children}</div>
        <div className="marquee__row" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
