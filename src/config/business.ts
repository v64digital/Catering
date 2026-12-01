

export const business = {
  name: 'OneLife Catering',
  tagline: 'Thoughtful catering for moments that matter',
  phoneDisplay: '+1 825-394-2382',
  phoneHref: 'tel:+18253942382',
  whatsappNumber: '2348071038973',
  whatsappDisplay: '+2348071038973',
  whatsappHref: 'https://wa.me/2348071038973',
  email: 'info@v64digital.com' as string | null,
  address: null as string | null,
  hours: null as string | null,
  serviceAreas: [] as string[],
  social: {
    tiktok: 'https://www.tiktok.com/@V64digital',
    facebook: 'https://www.facebook.com/V64digital',
    youtube: 'https://www.youtube.com/@V64digital',
    
    instagram: 'https://www.tiktok.com/@V64digital',
    linkedin: 'https://www.tiktok.com/@V64digital',
    x: 'https://www.tiktok.com/@V64digital',
    pinterest: 'https://www.tiktok.com/@V64digital',
    threads: 'https://www.tiktok.com/@V64digital',
    telegram: 'https://www.tiktok.com/@V64digital',
    reddit: 'https://www.tiktok.com/@V64digital',
    snapchat: 'https://www.tiktok.com/@V64digital',
  },
} as const;


export const developerConfig = {
  companyName: 'V64 Digital',
  websiteName: 'V64Digital.com',
  websiteUrl: 'https://v64digital.com',
  image: '/images/v64-digital.jpg',
} as const;

export type BusinessConfig = typeof business;
