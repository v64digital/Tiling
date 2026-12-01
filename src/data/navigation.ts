export type NavItem = {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'About', href: '/about', icon: 'about' },
  {
    label: 'Tiling Services',
    href: '/tiling-services',
    icon: 'tiles',
    children: [
      { label: 'All Tiling Services', href: '/tiling-services' },
      { label: 'Domestic & Residential', href: '/tiling-services/domestic' },
      { label: 'Commercial Tiling', href: '/tiling-services/commercial' },
      { label: 'Bathroom Tiling', href: '/tiling-services/bathroom' },
      { label: 'Kitchen Tiling', href: '/tiling-services/kitchen' },
      { label: 'Wet Rooms', href: '/tiling-services/wet-rooms' },
      { label: 'Wall & Floor Tiling', href: '/tiling-services/wall-floor' },
      { label: 'Porcelain & Large-Format', href: '/tiling-services/porcelain' },
      { label: 'Natural Stone', href: '/tiling-services/natural-stone' },
      { label: 'New Build & Refurbishment', href: '/tiling-services/new-build' },
    ],
  },
  { label: 'Our Work', href: '/projects', icon: 'gallery' },
  { label: 'Our Process', href: '/process', icon: 'process' },
  { label: 'Contact', href: '/contact', icon: 'contact' },
];

export const footerNav = {
  services: [
    { label: 'Domestic Tiling', href: '/tiling-services/domestic' },
    { label: 'Commercial Tiling', href: '/tiling-services/commercial' },
    { label: 'Bathroom Tiling', href: '/tiling-services/bathroom' },
    { label: 'Kitchen Tiling', href: '/tiling-services/kitchen' },
    { label: 'Wet Rooms', href: '/tiling-services/wet-rooms' },
    { label: 'Porcelain & Large-Format', href: '/tiling-services/porcelain' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Our Work', href: '/projects' },
    { label: 'Our Process', href: '/process' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ],
};
