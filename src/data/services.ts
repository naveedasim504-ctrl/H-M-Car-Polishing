export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  whatsappPrompt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'car-detailing',
    index: '01',
    title: 'Car Detailing',
    subtitle: 'Interior & Exterior Care',
    description:
      'Thorough cleaning and care inside and out, keeping upholstery, cabin trim, glass, and exterior bodywork clean and well-maintained.',
    focusPoints: [
      'Interior cabin, seats, and trim care',
      'Exterior wash and bodywork cleaning',
      'Glass, wheels, and door shuts',
    ],
    image: '/src/assets/images/service_car_detailing_1796280646545.jpg',
    imageAlt:
      'Detailed vehicle interior showing clean leather seating and door sill trim',
    featured: true,
    whatsappPrompt:
      'Hello H&M Car Polishing, I would like to enquire about Car Detailing for my vehicle.',
  },
  {
    id: 'car-polishing',
    index: '02',
    title: 'Car Polishing',
    subtitle: 'Gloss & Paintwork Clarity',
    description:
      'Machine polishing to refresh dull paintwork, lift light surface haze, and bring back a deeper, cleaner shine.',
    focusPoints: [
      'Even gloss across body panels',
      'Brighter reflections and paint depth',
      'Careful panel-by-panel polishing',
    ],
    image: '/src/assets/images/service_car_polishing_1796280646155.jpg',
    imageAlt:
      'Machine polishing on a dark metallic car bonnet under overhead lighting',
    whatsappPrompt:
      'Hello H&M Car Polishing, I would like to enquire about Car Polishing for my vehicle.',
  },
  {
    id: 'paint-correction',
    index: '03',
    title: 'Paint Correction',
    subtitle: 'Swirl & Haze Reduction',
    description:
      'Targeted machine polishing under inspection lighting to reduce swirls, dullness, and light marks—results depend on the depth of the marks and existing condition of your paintwork.',
    focusPoints: [
      'Panel inspection under direct lighting',
      'Targeted reduction of swirls and haze',
      'Tailored to existing paint condition',
    ],
    image: '/src/assets/images/service_paint_correction_1796280645969.jpg',
    imageAlt:
      'Inspection lighting held over a dark metallic fender during paint correction',
    whatsappPrompt:
      'Hello H&M Car Polishing, I would like to enquire about Paint Correction for my vehicle.',
  },
  {
    id: 'vehicle-wrapping',
    index: '04',
    title: 'Vehicle Wrapping',
    subtitle: 'Colour Changes & Satin Wraps',
    description:
      'Full or partial vehicle wraps for a clean colour change or a gloss, satin, or matte look, fitted neatly around edges and trim.',
    focusPoints: [
      'Gloss, satin, and matte wrap styles',
      'Clean alignment around trims and edges',
      'Consultation on film options and care',
    ],
    image: '/src/assets/images/service_vehicle_wrapping_1796280647745.jpg',
    imageAlt:
      'Satin charcoal vinyl wrap applied along a coupe rear quarter panel',
    whatsappPrompt:
      'Hello H&M Car Polishing, I would like to enquire about Vehicle Wrapping for my vehicle.',
  },
  {
    id: 'dent-scratch-removal',
    index: '05',
    title: 'Dent & Scratch Removal',
    subtitle: 'Minor Bodywork Repair',
    description:
      'Assessment and repair of everyday dings, scuffs, and light marks—helping improve panel appearance depending on the location and depth of the damage.',
    focusPoints: [
      'Evaluation of dings, scuffs, and marks',
      'Panel-line and reflection improvement',
      'Practical advice on repair options',
    ],
    image: '/src/assets/images/service_dent_scratch_1796280647713.jpg',
    imageAlt:
      'Clean light reflections across a vehicle door panel after bodywork attention',
    whatsappPrompt:
      'Hello H&M Car Polishing, I would like to enquire about Dent & Scratch Removal for my vehicle.',
  },
];
