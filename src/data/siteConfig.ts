

const v64 = 'https://www.tiktok.com/@v64digital0';

export const developerConfig = {
  name: 'V64 Digital',
  url: 'https://v64digital.com',
  logo: '/images/v64-digital.jpg',
} as const;

export const siteConfig = {
  companyName: '',
  wordmark: 'TILING',
  tagline: 'Precision wall and floor tiling for homes and commercial spaces',

  websiteDomain: '' as string,
  logoSrc: '/images/tiling-logo.png',

  email: 'info@v64digital.com',
  telephoneDisplay: '+1 825-394-2382',
  telephoneTel: '+18253942382',
  whatsappNumber: '2348071038973',
  whatsappDisplay: '+2348071038973',
  businessAddress: '',

  serviceAreas: [] as string[],

  social: {
    tiktok: 'https://www.tiktok.com/@v64digital0',
    facebook: 'https://www.facebook.com/V64digital',
    youtube: 'https://www.youtube.com/@V64digital',
    instagram: v64,
    linkedin: v64,
    x: v64,
    pinterest: v64,
    threads: v64,
    telegram: v64,
    reddit: v64,
    snapchat: v64,
  },

  copyrightName: '',
} as const;

export type SiteConfig = typeof siteConfig;

export function getDisplayName(): string {
  return siteConfig.companyName.trim() || siteConfig.wordmark;
}

export function hasEmail(): boolean {
  return Boolean(siteConfig.email.trim());
}
export function hasPhone(): boolean {
  return Boolean(siteConfig.telephoneTel.trim());
}
export function hasWhatsApp(): boolean {
  return Boolean(siteConfig.whatsappNumber.trim());
}
export function hasAddress(): boolean {
  return Boolean(siteConfig.businessAddress.trim());
}

export function getMailtoHref(subject?: string, body?: string): string | null {
  if (!hasEmail()) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const q = params.toString();
  return `mailto:${siteConfig.email}${q ? `?${q}` : ''}`;
}

export function getTelHref(): string | null {
  if (!hasPhone()) return null;
  return `tel:${siteConfig.telephoneTel}`;
}

export function getWhatsAppHref(text?: string): string | null {
  if (!hasWhatsApp()) return null;
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const params = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${params}`;
}

