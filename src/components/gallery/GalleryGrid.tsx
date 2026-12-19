import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMaximize2 } from 'react-icons/lu';
import { GALLERY } from '@/data/gallery';
import { Lightbox } from './Lightbox';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Aligned gallery grid showing all images with a lightbox. */
export function GalleryGrid() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY;

  return (
    <div className="gallery">
      <motion.ul className="masonry" layout={!reduced}>
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              key={g.id}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.045 }}
              className="masonry__item"
            >
              <button type="button" className="masonry__btn" onClick={() => setOpen(i)} aria-label={`Open image: ${g.caption}`} data-cursor="view">
                <img src={g.image.src} alt={g.image.alt} width={g.image.width} height={g.image.height} loading="lazy" decoding="async" />
                <span className="masonry__cap">
                  <span>{g.caption}</span>
                  <LuMaximize2 aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </div>
  );
}
