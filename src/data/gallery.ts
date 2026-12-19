import type { GalleryCategory, GalleryItem } from '@/types';

export const GALLERY_CATEGORIES: GalleryCategory[] = ['Components', 'Tooling', 'Facility', 'Industries'];

const galleryImages: {
  category: GalleryCategory;
  caption: string;
  alt: string;
  width: number;
  height: number;
}[] = [
  { category: 'Facility', caption: 'Aerospace engine maintenance', alt: 'Technicians maintaining an aircraft engine in a hangar', width: 1536, height: 1024 },
  { category: 'Components', caption: 'Precision component inspection', alt: 'A machined aerospace component inspected with a coordinate measuring machine', width: 1600, height: 900 },
  { category: 'Facility', caption: 'Coordinate measurement inspection', alt: 'Quality inspector operating a coordinate measuring machine', width: 918, height: 626 },
  { category: 'Facility', caption: 'Aerospace engine maintenance', alt: 'Technicians working beneath a large aircraft engine', width: 1536, height: 1024 },
  { category: 'Components', caption: 'Aerospace turbine inspection', alt: 'Manufacturing staff inspecting an aerospace turbine assembly', width: 1280, height: 720 },
  { category: 'Industries', caption: 'Defence applications', alt: 'Armoured vehicle and air defence equipment', width: 1280, height: 720 },
  { category: 'Industries', caption: 'Space and satellite applications', alt: 'Satellite orbiting above Earth', width: 1280, height: 720 },
  { category: 'Industries', caption: 'Aerospace applications', alt: 'Military aircraft in flight at sunset', width: 1280, height: 720 },
  { category: 'Components', caption: 'Precision component inspection', alt: 'Coordinate measuring machine inspecting a machined component', width: 1600, height: 900 },
  { category: 'Facility', caption: 'Coordinate measurement inspection', alt: 'Quality inspector measuring a component in an inspection room', width: 918, height: 626 },
];

export const GALLERY: GalleryItem[] = galleryImages.map((item, index) => ({
  id: `aero-best-manufacturing-${index + 1}`,
  category: item.category,
  caption: item.caption,
  image: {
    src: `/images/gallery/aero-best%20part%20manufacturing%20(${index + 1}).jpeg`,
    alt: item.alt,
    width: item.width,
    height: item.height,
  },
}));
