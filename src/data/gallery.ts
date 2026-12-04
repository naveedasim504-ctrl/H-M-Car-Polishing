export type GalleryCategory =
  | 'All Studies'
  | 'Polishing & Gloss'
  | 'Paint & Bodywork'
  | 'Wrapping & Interior';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Studies'>;
  serviceRef: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  span?: 'wide' | 'tall' | 'standard';
  /**
   * Set to false once replaced with actual H&M Car Polishing client photography.
   */
  isDemoConcept: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Studies',
  'Polishing & Gloss',
  'Paint & Bodywork',
  'Wrapping & Interior',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'study-light-tunnel',
    title: 'Obsidian Gloss Reflection Example',
    category: 'Polishing & Gloss',
    serviceRef: 'Car Polishing',
    caption:
      'Illustrative visual concept showing crisp overhead reflections across dark clearcoat paintwork.',
    image: '/src/assets/images/hero_luxury_studio_car_1796280645133.jpg',
    imageAlt:
      'Visual concept of an obsidian grand tourer under linear overhead lights',
    objectPosition: 'center center',
    span: 'wide',
    isDemoConcept: true,
  },
  {
    id: 'study-rotary-gloss',
    title: 'Bonnet Polishing & Clarity Example',
    category: 'Polishing & Gloss',
    serviceRef: 'Car Polishing',
    caption:
      'Illustrative visual concept demonstrating machine polishing to bring back deeper paint gloss.',
    image: '/src/assets/images/service_car_polishing_1796280646155.jpg',
    imageAlt:
      'Visual concept of machine polishing on a black metallic bonnet',
    objectPosition: 'center center',
    span: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'study-fender-inspection',
    title: 'Direct Lighting Paint Inspection',
    category: 'Paint & Bodywork',
    serviceRef: 'Paint Correction',
    caption:
      'Illustrative visual concept showing direct lighting used to check paintwork clarity across curved panels.',
    image: '/src/assets/images/service_paint_correction_1796280645969.jpg',
    imageAlt:
      'Visual concept of paint inspection light on a dark metallic fender',
    objectPosition: 'center center',
    span: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'study-stealth-wrap',
    title: 'Satin Charcoal Wrap Example',
    category: 'Wrapping & Interior',
    serviceRef: 'Vehicle Wrapping',
    caption:
      'Illustrative visual concept highlighting a satin charcoal exterior wrap alongside gloss trim.',
    image: '/src/assets/images/service_vehicle_wrapping_1796280647745.jpg',
    imageAlt:
      'Visual concept of a satin charcoal wrapped coupe rear quarter panel',
    objectPosition: 'center center',
    span: 'wide',
    isDemoConcept: true,
  },
  {
    id: 'study-bodyline-alignment',
    title: 'Door Panel & Crease Line Check',
    category: 'Paint & Bodywork',
    serviceRef: 'Dent & Scratch Removal',
    caption:
      'Illustrative visual concept showing even light reflections across a clean, tidy door panel.',
    image: '/src/assets/images/service_dent_scratch_1796280647713.jpg',
    imageAlt:
      'Visual concept of aligned reflections on a graphite vehicle door',
    objectPosition: 'center center',
    span: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'study-cockpit-detailing',
    title: 'Cabin & Door Sill Care Example',
    category: 'Wrapping & Interior',
    serviceRef: 'Car Detailing',
    caption:
      'Illustrative visual concept showing clean interior leather, console, and brushed trim care.',
    image: '/src/assets/images/service_car_detailing_1796280646545.jpg',
    imageAlt:
      'Visual concept of luxury vehicle interior and door sill detailing',
    objectPosition: 'center center',
    span: 'standard',
    isDemoConcept: true,
  },
];
