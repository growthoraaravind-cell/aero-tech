import { useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LuPlane } from 'react-icons/lu';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  magnetic?: boolean;
  'aria-label'?: string;
}

type ButtonProps =
  | (BaseProps & { to: string; href?: never; onClick?: () => void; type?: never; disabled?: never })
  | (BaseProps & { href: string; to?: never; onClick?: never; type?: never; disabled?: never; external?: boolean })
  | (BaseProps & {
      to?: never;
      href?: never;
      onClick?: () => void;
      type?: 'button' | 'submit';
      disabled?: boolean;
    });

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, icon, className = '', magnetic = true } = props;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const cls = `btn btn--${variant} ${className}`.trim();

  const onMove = (e: MouseEvent<HTMLElement>): void => {
    if (!magnetic || reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = (): void => {
    if (ref.current) ref.current.style.transform = '';
  };

  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {!reduced ? (
        <span className="btn__flight" aria-hidden="true">
          <LuPlane />
        </span>
      ) : null}
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link
        to={props.to}
        className={cls}
        onClick={props.onClick}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        ref={(n) => {
          ref.current = n;
        }}
        aria-label={props['aria-label']}
        data-cursor="link"
      >
        {inner}
      </Link>
    );
  }
  if (props.href !== undefined) {
    const external = /^https?:/.test(props.href);
    return (
      <a
        href={props.href}
        className={cls}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        ref={(n) => {
          ref.current = n;
        }}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={props['aria-label']}
        data-cursor="link"
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type={props.type ?? 'button'}
      className={cls}
      onClick={props.onClick}
      disabled={props.disabled}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      ref={(n) => {
        ref.current = n;
      }}
      aria-label={props['aria-label']}
      data-cursor="link"
    >
      {inner}
    </button>
  );
}
