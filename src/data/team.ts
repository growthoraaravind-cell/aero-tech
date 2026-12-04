import type { TeamMember } from '@/types';
import { img } from './images';

export const TEAM: TeamMember[] = [
  {
    name: 'Mr. G. Parasurami Reddy',
    role: 'President',
    bio: '50+ years in aerospace manufacturing, with programmes at HAL including Jaguar, LCA Tejas, Hawk and IJT. Former CEO of Dynamatic Technologies Ltd.',
    image: img('team/team-parasurami-reddy', 'Mr. G. Parasurami Reddy, President'),
  },
  {
    name: 'Mr. KRM Reddy',
    role: 'Founder and CEO',
    bio: '36+ years across business operations, HR, legal, corporate affairs, strategy and PR, including 8 years in senior management at HAL.',
    image: img('team/team-krm-reddy', 'Mr. KRM Reddy, Founder and CEO'),
  },
  {
    name: 'Mr. Saahith K',
    role: 'Chief Operating Officer',
    bio: 'MS in Engineering Management (Supply Chain), Syracuse University, USA. 8+ years in programme management, business development and procurement.',
    image: img('team/team-saahith', 'Mr. Saahith K, COO'),
  },
  {
    name: 'Mr. Chamaraj',
    role: 'VP Operations',
    bio: '25+ years in aerospace and automotive, with experience in new product development and production lines.',
    image: img('team/team-chamaraj', 'Mr. Chamaraj, VP Operations'),
  },
  {
    name: 'Mr. Venu Gopala T',
    role: 'MR and QA/QC Head',
    bio: '10+ years in aerospace and defence QA/QC. B.Tech.',
    image: img('team/team-venu-gopala', 'Mr. Venu Gopala T, MR and QA/QC Head'),
  },
  {
    name: 'Ms. Pragnya K',
    role: 'Chief Financial Officer',
    bio: 'MBA. Leads finance for APT.',
    image: img('team/team-pragnya', 'Ms. Pragnya K, CFO'),
  },
];
