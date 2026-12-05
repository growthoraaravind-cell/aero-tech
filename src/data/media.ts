import type { ImageAsset } from '@/types';

export type HeroSlide =
  | {
      kind: 'video';
      id: string;
      poster: ImageAsset;
      mp4: string;
      eyebrow: string;
      headline: string;
      text: string;
    };

/**
 * The Home hero plays each facility video fully before advancing to the next one.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    kind: 'video',
    id: 'video-shopfloor',
    poster: { src: '/videos/hero-1-poster.png', alt: 'CNC machine hall at Aero Platina Technologies Private Limited', width: 1280, height: 720 },
    mp4: '/videos/hero-1o.mp4',
    eyebrow: '5-axis and multi-axis CNC',
    headline: 'High Precision Components, Batch and Mass Production',
    text: 'Haas, Hyundai WIA and Phillips machining centres with Carl Zeiss CMM inspection under one roof.',
  },
  {
    kind: 'video',
    id: 'video-facility',
    poster: { src: '/videos/hero-2-poster.png', alt: 'Aero Platina Technologies Private Limited building', width: 1280, height: 720 },
    mp4: '/videos/hero-2o.mp4',
    eyebrow: 'Hi-Tech Defence & Aerospace Park',
    headline: 'Built to Grow with Your Programme',
    text: '13,450 sq ft hangar today, with land for 60,000 sq ft of future aerospace and defence capacity.',
  },
  {
    kind: 'video',
    id: 'video-capabilities',
    poster: { src: '/videos/hero-1.png', alt: 'Aero Platina Technologies Private Limited CNC machining capabilities', width: 1280, height: 720 },
    mp4: '/videos/hero-3o.mp4',
    eyebrow: 'Tooling, jigs and fixtures',
    headline: 'Jigs, Fixtures, GHE and GSE Built In-House',
    text: 'Machining fixtures, assembly jigs, ground handling and ground support equipment for aerospace programmes.',
  },
];
