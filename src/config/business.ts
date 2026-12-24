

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
    tiktok: 'https://www.tiktok.com/@v64digital0',
    facebook: 'https://www.facebook.com/V64digital',
    youtube: 'https://www.youtube.com/@V64digital',
    
    instagram: 'https://www.tiktok.com/@v64digital0',
    linkedin: 'https://www.tiktok.com/@v64digital0',
    x: 'https://www.tiktok.com/@v64digital0',
    pinterest: 'https://www.tiktok.com/@v64digital0',
    threads: 'https://www.tiktok.com/@v64digital0',
    telegram: 'https://www.tiktok.com/@v64digital0',
    reddit: 'https://www.tiktok.com/@v64digital0',
    snapchat: 'https://www.tiktok.com/@v64digital0',
  },
} as const;


export const developerConfig = {
  companyName: 'V64 Digital',
  websiteName: 'V64Digital.com',
  websiteUrl: 'https://v64digital.com',
  image: '/images/v64-digital.jpg',
} as const;

export type BusinessConfig = typeof business;

