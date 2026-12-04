import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

interface Props {
  /** folder path without trailing slash, e.g. /images/360/haas-umc-750 */
  basePath: string;
  /** number of frames, named frame-001.webp ... frame-NNN.webp */
  count: number;
  ext?: string;
  alt: string;
  width?: number;
  height?: number;
  autoplay?: boolean;
}

/**
 * Image-sequence 360° viewer (alternative to the WebGL model).
 * Drag left/right to scrub through frames. Frames are preloaded lazily.
 */
export function Rotate360({ basePath, count, ext = 'webp', alt, width = 900, height = 600, autoplay = true }: Props) {
  const [frame, setFrame] = useState(0);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const [playing, setPlaying] = useState(autoplay);

  const src = useCallback((i: number): string => `${basePath}/frame-${String(i + 1).padStart(3, '0')}.${ext}`, [basePath, ext]);

  useEffect(() => {
    for (let i = 0; i < count; i += 1) {
      const im = new Image();
      im.src = src(i);
    }
  }, [count, src]);

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => setFrame((f) => (f + 1) % count), 90);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>): void => {
    drag.current = { x: e.clientX, start: frame };
    setPlaying(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (!drag.current) return;
    const delta = Math.round((e.clientX - drag.current.x) / 8);
    setFrame((((drag.current.start - delta) % count) + count) % count);
  };
  const onUp = (): void => {
    drag.current = null;
  };

  return (
    <div
      className="rotate360"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label={`${alt}. Drag left or right to rotate.`}
      data-cursor="drag"
    >
      <img src={src(frame)} alt="" width={width} height={height} draggable={false} />
    </div>
  );
}
