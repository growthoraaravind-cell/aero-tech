import type { ImageAsset } from '@/types';
import { MANIFEST } from './imageManifest';

/** Build an ImageAsset from a path under /public/images (without extension). */
export const img = (key: string, alt: string): ImageAsset => {
  const dims = MANIFEST[key] ?? [1200, 800];
  return { src: `/images/${key}.webp`, alt, width: dims[0], height: dims[1] };
};

export const LOGO = img('brand/logo', 'Aero Platina Technologies Private Limited logo');
export const GEAR_MARK = img('brand/gear-mark', 'Aero Platina gear and aircraft mark');
