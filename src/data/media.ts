import type { ImageAsset } from '@/types';

export type HeroSlide =
  | { kind: 'image'; id: string; image: ImageAsset; headline: string; durationMs: number }
  | { kind: 'video'; id: string; poster: ImageAsset; mp4: string; headline: string };

/**
 * The Home hero displays a static image before playing each facility video.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    kind: 'image',
    id: 'hero-aerospace-image',
    image: {
      src: '/images/hero/Images%20for%20aerospace,%20defence,%20space%20and%20satellite%20,%20advanced%20engineering%20and%20industrial%20engineering.jpeg',
      alt: 'Passenger aircraft at an airport at sunset',
      width: 1280,
      height: 720,
    },
    headline: 'Precision Manufacturing for Aerospace and Defence',
    durationMs: 6500,
  },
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
