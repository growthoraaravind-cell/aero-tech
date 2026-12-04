import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { LuChevronLeft, LuChevronRight, LuZoomIn, LuZoomOut } from 'react-icons/lu';
import type { GalleryItem } from '@/types';
import { Modal } from '@/components/ui/Modal';

interface Props {
  items: GalleryItem[];
  index: number | null;
  onChange: (i: number | null) => void;
}

/** Lightbox with zoom, swipe, keyboard arrows and captions (built on the accessible Modal). */
export function Lightbox({ items, index, onChange }: Props) {
  const [zoom, setZoom] = useState(1);
  const start = useRef<number | null>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : null;

  useEffect(() => {
    setZoom(1);
  }, [index]);

  const go = useCallback(
    (dir: 1 | -1): void => {
      if (index === null) return;
      onChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.5));
      if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, go]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>): void => {
    start.current = e.clientX;
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (start.current === null || zoom > 1) return;
    const dx = e.clientX - start.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    start.current = null;
  };

  return (
    <Modal open={open} onClose={() => onChange(null)} title={item ? item.caption : 'Image viewer'} variant="full" hideTitle>
      {item ? (
        <div className="lb">
          <div className="lb__stage" onPointerDown={onDown} onPointerUp={onUp}>
            <img
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              style={{ transform: `scale(${zoom})` }}
              draggable={false}
            />
          </div>
          <div className="lb__bar">
            <button type="button" className="icon-btn icon-btn--light" onClick={() => go(-1)} aria-label="Previous image">
              <LuChevronLeft aria-hidden="true" />
            </button>
            <p className="lb__cap" aria-live="polite">
              <strong>{item.caption}</strong>
              <span>
                {(index ?? 0) + 1} / {items.length} · {item.category}
              </span>
            </p>
            <button type="button" className="icon-btn icon-btn--light" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} aria-label="Zoom out">
              <LuZoomOut aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn icon-btn--light" onClick={() => setZoom((z) => Math.min(3, z + 0.5))} aria-label="Zoom in">
              <LuZoomIn aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn icon-btn--light" onClick={() => go(1)} aria-label="Next image">
              <LuChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

/** Single-image lightbox, e.g. the AS9100D certificate. */
export function SingleLightbox({ item, open, onClose }: { item: GalleryItem; open: boolean; onClose: () => void }) {
  return <Lightbox items={[item]} index={open ? 0 : null} onChange={(i) => i === null && onClose()} />;
}
