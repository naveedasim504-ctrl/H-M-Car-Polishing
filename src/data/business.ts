export interface BusinessInfo {
  name: string;
  shortName: string;
  city: string;
  country: string;
  address: {
    unit: string;
    street: string;
    area: string;
    city: string;
    country: string;
    formatted: string;
    shortFormatted: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappDigits: string;
    defaultWhatsAppMessage: string;
  };
  mapsDirectionsUrl: string;
  hoursNote: string;
  socialLinks: Array<{ label: string; href: string }>;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: 'H&M Car Polishing',
  shortName: 'H&M',
  city: 'Dubai',
  country: 'United Arab Emirates',
  address: {
    unit: 'Unit 4',
    street: 'Street 19',
    area: 'Al Quoz Industrial Area 3',
    city: 'Dubai',
    country: 'United Arab Emirates',
    formatted: 'Unit 4, Street 19, Al Quoz Industrial Area 3, Dubai, United Arab Emirates',
    shortFormatted: 'Unit 4, Street 19 · Al Quoz Industrial Area 3 · Dubai',
  },
  contact: {
    phoneDisplay: '+971 52 688 8889',
    phoneHref: 'tel:+971526888889',
    whatsappDigits: '971526888889',
    defaultWhatsAppMessage:
      'Hello H&M Car Polishing, I would like to enquire about your services.',
  },
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=H%26M+Car+Polishing+Unit+4+Street+19+Al+Quoz+Industrial+Area+3+Dubai',
  hoursNote:
    'Call or message on WhatsApp to check opening times and arrange a vehicle assessment.',
  // Social profiles are intentionally omitted until official links are provided by the business.
  socialLinks: [],
};
