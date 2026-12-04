import {
  LuAward,
  LuCalendarCheck,
  LuUsers,
  LuWarehouse,
  LuCog,
  LuHandshake,
  LuHeartHandshake,
  LuTarget,
  LuShieldCheck,
  LuScale,
  LuUserCheck,
  LuUsersRound,
  LuClock,
  LuZap,
  LuScanSearch,
  LuExpand,
} from 'react-icons/lu';
import {
  GiGearHammer,
  GiRobotGrab,
  GiAirplaneDeparture,
  GiMetalBar,
  GiCctvCamera,
  GiToolbox,
} from 'react-icons/gi';
import { MdPrecisionManufacturing } from 'react-icons/md';
import { PiFactoryBold } from 'react-icons/pi';
import type { Capability, CoreValue, PipelineProject, Stat } from '@/types';
import { img } from './images';

export const COMPANY = {
  name: 'Aero Platina Technologies Private Limited',
  short: 'APT',
  tagline: 'Precision Engineering for Aerospace & Defence',
  established: 2018,
  certification: 'AS9100D',
  intro:
    'Aero Platina Technologies, widely known as APT, is an AS9100D certified MSME established in 2018. APT has quickly gained recognition for its commitment to quality and on-time delivery in the aerospace and defence sectors, and is strategically located at the Hi-Tech Defence & Aerospace Park in Devanahalli, Bengaluru.',
  intro2:
    "APT's processes and systems are designed to achieve quality, repeatability, reliability and deliverables of parts and products, with continual improvement to meet the requirements of global aerospace and defence standards.",
  mission:
    'To develop and produce high-quality, reliable and innovative manufacturing processes and systems, supporting the needs of the aerospace, defence and space sectors, and ensuring safety and reliability, innovative technology and sustainability through precision engineering.',
  vision:
    'To strive for synergy between technology, quality, systems and our people, delivering products and services that meet quality and performance expectations, while maintaining the highest standards of ethical practice and social responsibility.',
  qualityPolicy: {
    lead: 'We, at Aero Platina Technologies, are committed to enhancing customer satisfaction by meeting customer and applicable legal requirements. This shall be achieved by:',
    points: [
      'Manufacturing of safe and reliable precision engineering components',
      'Continual improvement of quality management system processes',
      'Effective application of the quality management system',
      'Employee participation, involvement and empowerment',
      'Cost leadership',
    ],
  },
  certificate: {
    standard: 'AS9100:2016',
    issuer: 'Novo Star Management Systems Solutions India Pvt Ltd (ANAB accredited)',
    scope:
      'Manufacture and supply of precision machined components and assemblies for aerospace, defence and other industrial applications.',
  },
  infrastructure: {
    hangar: '13,450 sq ft industrial-standard hangar',
    extra: '5,000+ sq ft of additional floor area ready for immediate use',
    expansion:
      'One additional acre of land is available, with potential for hangars of 60,000 sq ft for defence equipment, aero structures and electronic systems.',
    power: 'All machines are backed up with UPS for continuous power supply.',
    storage: 'Well-organised material storage with high traceability standards.',
  },
  training: {
    text: "APT is committed to the continuous development of its workforce. Training emphasises CNC machinery, programming, operation and maintenance, and gives quality inspectors instruction in inspection methods, including the use of CMM. All machine operators hold at least an ITI qualification and have a minimum of two years of practical experience.",
    handsOn: 80,
    theory: 20,
    team:
      "APT's professional execution team consists of 40+ highly experienced, motivated people whose skills are upgraded through planned training in planning, communication, engineering fundamentals, advanced manufacturing engineering and quality.",
  },
  cnc: {
    text: 'SolidCAM is seamlessly integrated in SOLIDWORKS for 3D modelling and CNC programming, with the patented iMachining solution. SolidCAM runs on Lenovo workstations.',
    features: [
      'iMachining with 3D milling and high-speed machining',
      '5-axis simultaneous milling',
      'CNC turning simulation',
      'Tool path manager',
      'Tool simulation module',
      'Part and assembly modelling',
      'Drafting capabilities',
    ],
  },
  outsourced: {
    text: 'APT has qualified, reliable local suppliers in and around Bengaluru for both machining and special processes.',
    heatTreatment: ['Case hardening', 'Precipitation hardening'],
    special: [
      'Anodizing',
      'Passivation',
      'Chromate conversion coating',
      'Electroless nickel plating',
      'Alodine',
      'Cadmium plating',
      'Welding and more',
    ],
  },
} as const;

export const STATS: Stat[] = [
  { label: 'Established', value: 2018, plain: true, icon: LuCalendarCheck },
  { label: 'Certified quality system', text: 'AS9100D', icon: LuAward },
  { label: 'Experienced professionals', value: 40, suffix: '+', icon: LuUsers },
  { label: 'Sq ft facility', value: 13450, suffix: '+', icon: LuWarehouse },
  { label: 'CNC machines', value: 10, icon: MdPrecisionManufacturing },
  { label: 'Direct customers', value: 15, icon: LuHandshake },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'precision-machining',
    title: 'Precision Machining',
    summary:
      'Batch and mass production of high-precision components, mechanical assemblies, sub-systems and sub-assemblies.',
    bullets: [
      '5-axis, 4-axis and 3-axis VMCs plus CNC turning',
      'Aerospace aluminium, steel and exotic materials',
      'CMM-backed inspection and full traceability',
    ],
    icon: MdPrecisionManufacturing,
    image: img('components/component-50', 'Precision machined aerospace aluminium bracket'),
    to: '/capabilities#precision-machining',
  },
  {
    id: 'jigs-fixtures',
    title: 'Jigs and Fixtures',
    summary:
      'Design and manufacture of machining fixtures, contour and drill templates, modular jigs for aerospace sub-assembly and main assembly jigs.',
    bullets: ['Machining fixtures', 'Sheet-metal tools and templates', 'Main assembly jigs for modules'],
    icon: GiToolbox,
    image: img('tooling/tooling-77', 'Machining fixture plate with clamps'),
    to: '/capabilities#jigs-fixtures',
  },
  {
    id: 'ghe-gse',
    title: 'GHE and GSE',
    summary:
      'Ground handling and ground support equipment for aircraft programmes, designed and built to aerospace discipline.',
    bullets: ['ALH blade dolly and ground locks', 'Jaguar wing air transport jig', 'Hawk assembly platform, ladders, engine stand'],
    icon: GiAirplaneDeparture,
    image: img('ghe/ghe-86', 'Yellow wing air transport jig on wheels'),
    to: '/capabilities#ghe-gse',
  },
  {
    id: 'cnc-programming',
    title: 'CNC Programming',
    summary:
      'SolidCAM integrated in SOLIDWORKS with iMachining, 3D and high-speed milling, 5-axis simultaneous milling and turning simulation.',
    bullets: ['Toolpath manager and simulation', 'Part and assembly modelling', 'Drafting capability'],
    icon: GiRobotGrab,
    image: img('quality/solidcam', 'SolidCAM iMachining software'),
    to: '/capabilities#cnc-programming',
  },
  {
    id: 'special-processes',
    title: 'Special Processes',
    summary:
      'Heat treatment, anodizing, passivation, chromate conversion, electroless nickel, alodine, cadmium plating and welding through qualified local suppliers.',
    bullets: ['Qualified suppliers around Bengaluru', 'Process control by APT quality', 'Single-window delivery'],
    icon: GiMetalBar,
    image: img('components/component-72', 'Machined steel valve body component'),
    to: '/capabilities#special-processes',
  },
  {
    id: 'inspection',
    title: 'Inspection and Quality',
    summary:
      'Carl Zeiss 3D CMM, optical measuring machine, surface roughness tester and a full calibrated gauge room.',
    bullets: ['CAD-based CMM measurement', 'Surface roughness testing', 'In-process and final inspection'],
    icon: GiCctvCamera,
    image: img('quality/quality-zeiss-cmm', 'Carl Zeiss Contura G2 coordinate measuring machine'),
    to: '/infrastructure#inspection',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Customer Satisfaction',
    text: 'We prioritise customer satisfaction and believe in building strong, long-lasting relationships with our clients.',
    icon: LuHeartHandshake,
  },
  {
    title: 'Execution Excellence',
    text: 'We implement innovative solutions to surpass expectations, both within the organisation and with external partners.',
    icon: LuTarget,
  },
  {
    title: 'Quality',
    text: 'A steadfast commitment to ensuring the safety and quality of our products, production processes and workforce.',
    icon: LuShieldCheck,
  },
  {
    title: 'Ethical Conduct',
    text: 'We conduct all activities with integrity and transparency. Our organisation is built on trust and a commitment to ethical behaviour in all interactions.',
    icon: LuScale,
  },
  {
    title: 'Accountability',
    text: 'A pledge to take ownership of our actions and shortcomings, and to act and respond in a constructive manner.',
    icon: LuUserCheck,
  },
  {
    title: 'Teamwork',
    text: 'We emphasise collaboration, mutual support and collective effort to achieve shared goals and drive success.',
    icon: LuUsersRound,
  },
];

export const WHY_CHOOSE = [
  { title: 'AS9100D quality system', text: 'Certified processes built for aerospace repeatability and traceability.', icon: LuAward },
  { title: 'On-time delivery', text: 'A reputation for dependable schedules in aerospace and defence programmes.', icon: LuClock },
  { title: 'Full traceability', text: 'Well-organised material storage with high traceability standards.', icon: LuScanSearch },
  { title: 'UPS-backed continuity', text: 'Every machine is on UPS backup, so power events do not interrupt cutting.', icon: LuZap },
  { title: 'Room to scale', text: '5,000+ sq ft ready now and one acre of land for 60,000 sq ft hangars.', icon: LuExpand },
  { title: 'Single-window supply', text: 'Machining, tooling, programming, inspection and special processes coordinated by one team.', icon: LuCog },
] as const;

export const PIPELINE: PipelineProject[] = [
  { name: 'KC-135 Project', valueLakhs: 2500, amount: 25, unit: 'crore', display: 'Rs. 25 crore' },
  { name: 'Spirit Long-Bed Parts Project', valueLakhs: 450, amount: 4.5, unit: 'crore', decimals: 1, display: 'Rs. 4.5 crore' },
  { name: 'Titan Engineering Project', valueLakhs: 50, amount: 50, unit: 'lakhs', display: 'Rs. 50 lakhs' },
];

export const TRUST_POINTS = [
  { label: 'AS9100D Certified', icon: LuAward },
  { label: 'Established 2018', icon: LuCalendarCheck },
  { label: 'Hi-Tech Defence & Aerospace Park', icon: PiFactoryBold },
  { label: 'Trusted by HAL, ISRO, Tata Sikorsky', icon: GiGearHammer },
] as const;
