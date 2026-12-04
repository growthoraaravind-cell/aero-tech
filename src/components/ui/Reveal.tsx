import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Direction = 'up' | 'left' | 'right' | 'scale' | 'none';

interface Props {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'section';
}

const offsets: Record<Direction, { x: number; y: number; scale: number }> = {
  up: { x: 0, y: 32, scale: 1 },
  left: { x: -40, y: 0, scale: 1 },
  right: { x: 40, y: 0, scale: 1 },
  scale: { x: 0, y: 0, scale: 0.92 },
  none: { x: 0, y: 0, scale: 1 },
};

/** Scroll-reveal wrapper using transform + opacity only. */
export function Reveal({ children, delay = 0, direction = 'up', className, as = 'div' }: Props) {
  const reduced = useReducedMotion();
  const Comp = motion[as];
  if (reduced) return <Comp className={className}>{children}</Comp>;
  const o = offsets[direction];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, x: o.x, y: o.y, scale: o.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
