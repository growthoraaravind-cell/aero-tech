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
    ],
  },
  {
    label: 'Capabilities',
    to: '/capabilities',
    children: [
      { label: 'Precision Machining', to: '/capabilities#precision-machining' },
      { label: 'Tooling', to: '/capabilities#tooling' },
      { label: 'Jigs and Fixtures', to: '/capabilities#jigs-fixtures' },
      { label: 'CNC Programming', to: '/capabilities#cnc-programming' },
      { label: 'Special Processes', to: '/capabilities#special-processes' },
      { label: 'Process Flow', to: '/capabilities#process-flow' },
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
    label: 'Quality',
    to: '/quality',
    children: [
      { label: 'AS9100D Certificate', to: '/quality#certificate' },
      { label: 'Quality Policy', to: '/quality#policy' },
      { label: 'Training and Skills', to: '/quality#training' },
    ],
  },
  {
    label: 'Industries',
    to: '/gallery',
    children: [
      { label: 'Components Industries', to: '/gallery?cat=Components#gallery' },
      { label: 'Tooling Industries', to: '/gallery?cat=Tooling#gallery' },
      { label: 'Major Industries', to: '/gallery#customers' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
];
