import { business } from './business';

export interface NavItem {
  label: string;
  path: string;
  hidden?: boolean;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Catering',
    path: '/catering',
    children: [
      { label: 'Overview', path: '/catering' },
      { label: 'Weddings', path: '/weddings' },
      { label: 'Corporate', path: '/corporate' },
      { label: 'Social Events', path: '/social-events' },
    ],
  },
  { label: 'Menus', path: '/menus' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Catering', path: '/catering' },
  { label: 'Weddings', path: '/weddings' },
  { label: 'Corporate', path: '/corporate' },
  { label: 'Menus', path: '/menus' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
  { label: 'Request a Quote', path: '/request-quote' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];


export const dockItems = [
  { id: 'quote', label: 'Quote', path: '/request-quote', icon: 'quote' as const, type: 'route' as const },
  { id: 'call', label: 'Call', path: business.phoneHref, icon: 'phone' as const, type: 'tel' as const },
  { id: 'home', label: 'Home', path: '/', icon: 'home' as const, type: 'route' as const },
  { id: 'catering', label: 'Catering', path: '/catering', icon: 'utensils' as const, type: 'route' as const },
  { id: 'whatsapp', label: 'WhatsApp', path: business.whatsappHref, icon: 'whatsapp' as const, type: 'external' as const },
];
