import type { ImageAsset } from '@/types';

export type HeroSlide =
  | {
      kind: 'video';
      id: string;
      poster: ImageAsset;
      mp4: string;
      headline: string;
    };

/**
 * The Home hero plays each facility video fully before advancing to the next one.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    kind: 'video',
    id: 'video-shopfloor',
    poster: { src: '/videos/hero-1-poster.png', alt: 'CNC machine hall at Aero Platina Technologies Private Limited', width: 1280, height: 720 },
    mp4: '/images/hero/videoslider-home.mp4',
    headline: 'High Precision Components, Batch and Mass Production',
  },
  {
    kind: 'video',
    id: 'video-facility',
    poster: { src: '/videos/hero-2-poster.png', alt: 'Aero Platina Technologies Private Limited building', width: 1280, height: 720 },
    mp4: '/videos/hero-2o.mp4',
    headline: 'Built to Grow with Your Programme',
  },
  {
    kind: 'video',
    id: 'video-capabilities',
    poster: { src: '/videos/hero-1.png', alt: 'Aero Platina Technologies Private Limited CNC machining capabilities', width: 1280, height: 720 },
    mp4: '/videos/hero-3o.mp4',
    headline: 'Jigs and Fixtures Built In-House',
  },
];
