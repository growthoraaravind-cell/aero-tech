import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMaximize2 } from 'react-icons/lu';
import { GALLERY, GALLERY_CATEGORIES } from '@/data/gallery';
import type { GalleryCategory } from '@/types';
import { Lightbox } from './Lightbox';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Filter = 'All' | GalleryCategory;
const FILTERS: Filter[] = ['All', ...GALLERY_CATEGORIES];

/** Masonry gallery with animated category filter and lightbox. Reads ?cat= from the URL. */
export function GalleryGrid() {
  const [params, setParams] = useSearchParams();
  const reduced = useReducedMotion();
  const fromUrl = params.get('cat');
  const filter: Filter = FILTERS.includes(fromUrl as Filter) ? (fromUrl as Filter) : 'All';
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter)), [filter]);

  const select = (f: Filter): void => {
    const next = new URLSearchParams(params);
    if (f === 'All') next.delete('cat');
    else next.set('cat', f);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <div className="gallery">
      <div className="tabs" role="group" aria-label="Filter gallery by category">
        {FILTERS.map((f) => (
          <button key={f} type="button" className={`tab ${f === filter ? 'is-active' : ''}`} aria-pressed={f === filter} onClick={() => select(f)}>
            {f}
            <span className="tab__count">{f === 'All' ? GALLERY.length : GALLERY.filter((g) => g.category === f).length}</span>
          </button>
        ))}
      </div>

      <motion.ul className="masonry" layout={!reduced}>
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              key={g.id}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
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
