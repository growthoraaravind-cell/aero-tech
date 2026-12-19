import type { TeamMember } from '@/types';
import { img } from './images';

export const TEAM: TeamMember[] = [
  {
    name: 'Mr. G. Parasurami Reddy',
    role: 'President',
    bio: 'Brings more than 50 years of aerospace manufacturing experience, including work on HAL programmes for Jaguar, LCA Tejas, Hawk and IJT. Previously served as CEO of Dynamatic Technologies Ltd., bringing extensive industry and programme experience to his role as President.',
    image: img('team/team-parasurami-reddy', 'Mr. G. Parasurami Reddy, President'),
  },
  {
    name: 'Mr. KRM Reddy',
    role: 'Founder and CEO',
    bio: 'Brings more than 36 years of experience across business operations, HR, legal, corporate affairs, strategy and public relations, including 8 years in senior management at HAL. As Founder and CEO, he leads Aero Platina Technologies Private Limited with broad experience in aerospace-sector leadership and business operations.',
    image: img('team/team-krm-reddy', 'Mr. KRM Reddy, Founder and CEO'),
    recognition: 'Awarded the Zee Achievers Award of the Year 2026. Interview to be featured in CEO Insight Magazine.',
  },
  {
    name: 'Mr. Saahith K',
    role: 'Chief Operating Officer',
    bio: 'Holds an MS in Engineering Management (Supply Chain) from Syracuse University, USA, and brings more than 8 years of experience in programme management, business development and procurement. This background supports his work as Chief Operating Officer across the company’s operational and programme priorities.',
    image: img('team/team-saahith', 'Mr. Saahith K, COO'),
  },
  {
    name: 'Mr. Chamaraj',
    role: 'VP Operations',
    bio: 'Brings more than 25 years of experience in the aerospace and automotive industries, including new product development and production-line operations. As VP Operations, he contributes practical manufacturing and production experience to Aero Platina Technologies Private Limited.',
    image: img('team/team-chamaraj', 'Mr. Chamaraj, VP Operations'),
  },
  {
    name: 'Mr. Venu Gopala T',
    role: 'MR and QA/QC Head',
    bio: 'Has more than 10 years of experience in aerospace and defence quality assurance and quality control, and holds a B.Tech. As Management Representative and QA/QC Head, he leads the quality responsibilities reflected in his role.',
    image: img('team/team-venu-gopala', 'Mr. Venu Gopala T, MR and QA/QC Head'),
  },
  {
    name: 'Ms. Pragnya K',
    role: 'Chief Financial Officer',
    bio: 'Holds an MBA and leads finance for Aero Platina Technologies Private Limited as Chief Financial Officer, supporting the company’s financial management and business operations.',
    image: img('team/team-pragnya', 'Ms. Pragnya K, CFO'),
  },
];
