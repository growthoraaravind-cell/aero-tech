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
      { label: 'Organisation Structure', to: '/about#organisation' },
    ],
  },
  {
    label: 'Capabilities',
    to: '/capabilities',
    children: [
      { label: 'Precision Machining', to: '/capabilities#precision-machining' },
      { label: 'Tooling', to: '/capabilities#tooling' },
      { label: 'Jigs and Fixtures', to: '/capabilities#jigs-fixtures' },
      { label: 'GHE and GSE', to: '/capabilities#ghe-gse' },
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
    label: 'Gallery and Customers',
    to: '/gallery',
    children: [
      { label: 'Components Gallery', to: '/gallery?cat=Components#gallery' },
      { label: 'Tooling Gallery', to: '/gallery?cat=Tooling#gallery' },
      { label: 'GHE and GSE Gallery', to: '/gallery?cat=GHE%20%26%20GSE#gallery' },
      { label: 'Major Customers', to: '/gallery#customers' },
      { label: 'Projects in Pipeline', to: '/gallery#pipeline' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
];
