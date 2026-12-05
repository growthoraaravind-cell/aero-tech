import type { GalleryCategory, GalleryItem } from '@/types';
import { img } from './images';

export const GALLERY_CATEGORIES: GalleryCategory[] = ['Components', 'Tooling', 'GHE & GSE', 'Facility'];

const components: GalleryItem[] = [
  ...Array.from({ length: 31 }, (_, i) => i + 45),
  78,
  79,
  80,
].map((n) => ({
  id: `component-${n}`,
  category: 'Components' as const,
  image: img(`components/component-${n}`, `Precision machined aerospace component ${n}`),
  caption: 'Precision machined component',
}));

const tooling: GalleryItem[] = [
  { n: 76, c: 'Tooling plate with locating pins' },
  { n: 77, c: 'Machining fixture with clamps' },
  { n: 81, c: 'Assembly tooling' },
  { n: 82, c: 'Jig and template tooling' },
].map(({ n, c }) => ({
  id: `tooling-${n}`,
  category: 'Tooling' as const,
  image: img(`tooling/tooling-${n}`, `${c} manufactured by APT`),
  caption: c,
}));

const ghe: GalleryItem[] = [
  { n: 83, c: 'ALH blade dolly' },
  { n: 84, c: 'Assembly jig platform' },
  { n: 85, c: 'ALH ground locks' },
  { n: 86, c: 'Jaguar wing air transport jig' },
  { n: 87, c: 'Ladder' },
  { n: 88, c: 'Hawk assembly platform' },
  { n: 89, c: 'Engine mounting stand' },
  { n: 90, c: 'Ladder, hangar access' },
].map(({ n, c }) => ({
  id: `ghe-${n}`,
  category: 'GHE & GSE' as const,
  image: img(`ghe/ghe-${n}`, `${c}, ground support equipment by APT`),
  caption: c,
}));

const facility: GalleryItem[] = [
  { k: 'facility-exterior', c: 'APT building at Hi-Tech Defence & Aerospace Park' },
  { k: 'facility-hangar-floor', c: 'Industrial-standard hangar floor' },
  { k: 'facility-hangar-wide', c: 'Hangar with CNC machines' },
  { k: 'facility-machine-hall', c: 'CNC machine hall' },
  { k: 'facility-operator-cnc', c: 'Operator at a CNC machine' },
  { k: 'facility-haas-line', c: 'Haas machining centres' },
  { k: 'facility-cnc-lathe-bay', c: 'Turning and milling bay' },
  { k: 'facility-inspection-bench', c: 'Inspection bench' },
  { k: 'facility-vmc-operator', c: 'VMC operation' },
  { k: 'facility-cmm-room', c: 'Quality inspection room' },
  { k: 'facility-haas-vm6', c: 'Haas VM 6 on the shop floor' },
].map(({ k, c }) => ({
  id: k,
  category: 'Facility' as const,
  image: img(`facility/${k}`, `${c} at Aero Platina Technologies Private Limited`),
  caption: c,
}));

export const GALLERY: GalleryItem[] = [...components, ...tooling, ...ghe, ...facility];

/** A short, well-proportioned selection for the Home slider. */
export const GALLERY_PREVIEW: GalleryItem[] = [
  ...ghe.slice(0, 4),
  ...tooling.slice(0, 2),
  ...components.filter((c) => ['component-48', 'component-50', 'component-62', 'component-69', 'component-72'].includes(c.id)),
];
