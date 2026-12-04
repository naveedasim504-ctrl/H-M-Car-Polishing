import { BUSINESS_INFO } from './business';
import { buildWhatsAppUrl } from '../lib/utils';

export interface ServiceFinderOption {
  id: string;
  index: string;
  title: string;
  description: string;
  conditionImage: string;
  conditionImageAlt: string;
  suggestedServiceId: string;
  suggestedServiceName: string;
  explanation: string;
}

export const SERVICE_FINDER_OPTIONS: ServiceFinderOption[] = [
  {
    id: 'dirty-interior',
    index: '01',
    title: 'Dirty Interior',
    description: 'Seats, carpets, dashboard or interior surfaces need attention.',
    conditionImage: '/src/assets/images/finder_dirty_interior_1796364981814.jpg',
    conditionImageAlt:
      'Illustrative photo of dusty floor mats and smudged cabin trim before interior detailing',
    suggestedServiceId: 'car-detailing',
    suggestedServiceName: 'Car Detailing',
    explanation:
      'When cabin leather, fabrics, carpets, and trim collect dust and everyday marks, thorough car detailing can clean and refresh the interior safely according to the surfaces in your vehicle.',
  },
  {
    id: 'dull-paintwork',
    index: '02',
    title: 'Dull Paintwork',
    description: "Your vehicle's paint has lost some of its shine.",
    conditionImage: '/src/assets/images/finder_dull_paintwork_1796364983064.jpg',
    conditionImageAlt:
      'Illustrative photo of hazy, dull clearcoat paintwork on a dark bonnet prior to polishing',
    suggestedServiceId: 'car-polishing',
    suggestedServiceName: 'Car Polishing',
    explanation:
      'If your paintwork looks dull and has lost its shine, machine polishing may help improve its appearance. The right treatment depends on your vehicle\u2019s paint condition.',
  },
  {
    id: 'swirls-paint-marks',
    index: '03',
    title: 'Swirls & Paint Marks',
    description: 'You notice swirl marks, haze or light scratches.',
    conditionImage: '/src/assets/images/finder_swirl_marks_1796364983359.jpg',
    conditionImageAlt:
      'Illustrative photo of circular swirl marks and light surface haze under an inspection light',
    suggestedServiceId: 'paint-correction',
    suggestedServiceName: 'Paint Correction',
    explanation:
      'Visible circular swirl marks, wash haze, and light scratches are typically addressed with targeted machine polishing under inspection lighting—outcomes depend on mark depth and existing clearcoat.',
  },
  {
    id: 'change-colour',
    index: '04',
    title: "Change My Car's Colour",
    description: 'You want a different exterior appearance.',
    conditionImage: '/src/assets/images/finder_colour_wrap_1796364983884.jpg',
    conditionImageAlt:
      'Illustrative photo of applying satin colour-change vinyl wrap film onto a dark vehicle panel',
    suggestedServiceId: 'vehicle-wrapping',
    suggestedServiceName: 'Vehicle Wrapping',
    explanation:
      'Full or partial vehicle wrapping lets you change your car\u2019s colour or switch to a gloss, satin, or matte look fitted cleanly around trims and panel edges.',
  },
  {
    id: 'dents-scuffs',
    index: '05',
    title: 'Dents & Scuffs',
    description: 'Your vehicle has minor dents, scuffs or panel marks.',
    conditionImage: '/src/assets/images/finder_dents_scuffs_1796364984207.jpg',
    conditionImageAlt:
      'Illustrative photo of a shallow door dent and paint scuff highlighted under reflection strips',
    suggestedServiceId: 'dent-scratch-removal',
    suggestedServiceName: 'Dent & Scratch Removal',
    explanation:
      'Minor door dings, parking scuffs, and localised marks can be inspected in person so our team can advise on practical repair options depending on location and depth.',
  },
  {
    id: 'general-vehicle-care',
    index: '06',
    title: 'General Vehicle Care',
    description: 'Your vehicle needs a thorough interior and exterior clean.',
    conditionImage: '/src/assets/images/finder_general_care_1796364985035.jpg',
    conditionImageAlt:
      'Illustrative photo of a dark SUV in a workshop bay prepared for full interior and exterior care',
    suggestedServiceId: 'car-detailing',
    suggestedServiceName: 'Car Detailing',
    explanation:
      'For complete routine care covering interior cabin surfaces, glass, wheels, and exterior paintwork, car detailing helps keep your vehicle clean and well maintained.',
  },
];

export function buildServiceFinderWhatsAppEnquiry(
  serviceName: string,
  vehicleDetails?: string
): { message: string; url: string } {
  const trimmedVehicle = vehicleDetails?.trim();
  const message = trimmedVehicle
    ? `Hello H&M Car Polishing, I visited your website and would like to enquire about ${serviceName}. My vehicle is ${trimmedVehicle}. Could you advise me on the next steps?`
    : `Hello H&M Car Polishing, I visited your website and would like to enquire about ${serviceName}. Could you advise me on the next steps?`;

  return {
    message,
    url: buildWhatsAppUrl(BUSINESS_INFO.contact.whatsappDigits, message),
  };
}
