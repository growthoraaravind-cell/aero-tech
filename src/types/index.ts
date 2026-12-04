import type { IconType } from 'react-icons';

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type Shape = 'rect' | 'rounded' | 'diamond' | 'hexagon' | 'slant' | 'circle' | 'arch';

export interface NavChild {
  label: string;
  to: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavChild[];
}

export interface Stat {
  label: string;
  value?: number;
  /** static text shown instead of a counter (e.g. certification name) */
  text?: string;
  prefix?: string;
  suffix?: string;
  /** when true the number is shown as plain text (e.g. year 2018 without thousands separator) */
  plain?: boolean;
  icon: IconType;
}

export interface Capability {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  icon: IconType;
  image: ImageAsset;
  to: string;
}

export interface CoreValue {
  title: string;
  text: string;
  icon: IconType;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
}

export interface Customer {
  name: string;
  logo: ImageAsset;
}

export interface PipelineProject {
  name: string;
  /** numeric value in rupees lakhs (for bar scaling) */
  valueLakhs: number;
  amount: number;
  unit: 'crore' | 'lakhs';
  decimals?: number;
  display: string;
}

export type GalleryCategory = 'Components' | 'Tooling' | 'GHE & GSE' | 'Facility';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  image: ImageAsset;
  caption: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export type MachineVariant = 'umc5' | 'vmc5' | 'vmc4' | 'vmc4dark' | 'vmc3' | 'lathe' | 'cmm';

export interface SpecRow {
  label: string;
  value: string;
}

export interface Machine {
  id: string;
  name: string;
  maker: string;
  type: string;
  summary: string;
  travel: string;
  specs: SpecRow[];
  image: ImageAsset;
  variant: MachineVariant;
  /** optional real model dropped in /public/models/<file>.glb */
  modelUrl: string;
  /** optional WebP frame sequence for the Rotate360 fallback */
  frames?: { basePath: string; count: number; ext: string };
  steps: ProcessStep[];
  /** shown in the 360 viewer */
  in360: boolean;
}

export interface QualityItem {
  name: string;
  detail: string;
  image?: ImageAsset;
}

export interface ChatAction {
  kind: 'link' | 'enquiry' | 'whatsapp' | 'tel' | 'mail';
  label: string;
  to?: string;
}

export interface Intent {
  id: string;
  /** words/phrases that trigger this intent */
  keywords: string[];
  answer: string;
  chips?: string[];
  actions?: ChatAction[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: number;
  from: 'bot' | 'user';
  text: string;
  actions?: ChatAction[];
}

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  /** honeypot, must stay empty */
  website?: string;
}
