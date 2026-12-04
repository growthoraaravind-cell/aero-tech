import type { CSSProperties } from 'react';
import type { ImageAsset, Shape } from '@/types';

interface Props {
  image: ImageAsset;
  shape?: Shape;
  /** CSS aspect-ratio, e.g. '4 / 3' or '1 / 1' */
  ratio?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** object-position for cropping */
  focus?: string;
  zoomOnHover?: boolean;
}

export function ShapeImage({
  image,
  shape = 'rounded',
  ratio = '4 / 3',
  priority = false,
  sizes,
  className = '',
  focus = 'center',
  zoomOnHover = true,
}: Props) {
  const style: CSSProperties = { aspectRatio: ratio };
  return (
    <div
      className={`shape-img shape-img--${shape} ${zoomOnHover ? 'shape-img--zoom' : ''} ${className}`.trim()}
      style={style}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
        sizes={sizes}
        style={{ objectPosition: focus }}
      />
    </div>
  );
}
