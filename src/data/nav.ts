import type { NavItem } from '@/types';

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Company Overview', to: '/about#overview' },
      { label: 'Mission and Vision', to: '/about#mission-vision' },
      { label: 'Core Values', to: '/about#values' },
      { label: 'Leadership Team', to: '/about#leadership' },
      { label: 'Quality', to: '/quality' },
    ],
  },
  {
    label: 'Services',
    to: '/capabilities',
    children: [
      { label: 'Precision Machining', to: '/capabilities#precision-machining' },
      { label: 'Tooling', to: '/capabilities#tooling' },
      { label: 'Jigs and Fixtures', to: '/capabilities#jigs-fixtures' },
      { label: 'Quality and Metrology', to: '/capabilities#quality-metrology' },
    ],
  },
  {
    label: 'Infrastructure',
    to: '/infrastructure',
    children: [
      { label: 'Facility', to: '/infrastructure#facility' },
      { label: 'Machinery List', to: '/infrastructure#machinery' },
      { label: '360° Machine Gallery', to: '/infrastructure#machines-360' },
      { label: 'Quality and Inspection Equipment', to: '/infrastructure#inspection' },
    ],
  },
  {
    label: 'Industries',
    to: '/gallery',
    children: [
      // ADDED: client content
      // { label: 'Industries Served', to: '/gallery#industries-served' },
      { label: 'Aero Space', to: '/gallery?cat=Components#gallery' },
      { label: 'Defense', to: '/gallery?cat=Tooling#gallery' },
      { label: 'Space', to: '/gallery#customers' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
];
