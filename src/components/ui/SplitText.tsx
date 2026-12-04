import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  /** animate on mount instead of on scroll */
  immediate?: boolean;
  id?: string;
}

/** Word-by-word masked slide-up reveal. Text stays readable by screen readers via aria-label. */
export function SplitText({ text, as = 'h2', className, delay = 0, immediate = false, id }: Props) {
  const reduced = useReducedMotion();
  const Tag = as;
  if (reduced) {
    return (
      <Tag className={className} id={id}>
        {text}
      </Tag>
    );
  }
  const words = text.split(' ');
  const animate = { y: '0%' };
  const trigger = immediate
    ? { animate }
    : { whileInView: animate, viewport: { once: true, margin: '0px 0px -60px 0px' } };
  return (
    <Tag className={className} aria-label={text} id={id}>
      {words.map((w, i) => (
        <span className="split__mask" aria-hidden="true" key={`${w}-${i}`}>
          <motion.span
            className="split__word"
            initial={{ y: '110%' }}
            {...trigger}
            transition={{ duration: 0.7, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
