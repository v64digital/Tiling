import type { FC } from 'react';
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  title?: string;
};

const base = (size: number | string = 24) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
});

export function IconHome({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

export function IconAbout({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

export function IconTiles({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}

export function IconLayers({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="M3 12l9 5 9-5" />
      <path d="M3 16l9 5 9-5" />
    </svg>
  );
}

export function IconGallery({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.75" />
      <path d="m21 16-4.5-4.5L9 19" />
    </svg>
  );
}

export function IconProcess({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <circle cx="6" cy="6" r="2.25" />
      <circle cx="18" cy="6" r="2.25" />
      <circle cx="6" cy="18" r="2.25" />
      <circle cx="18" cy="18" r="2.25" />
      <path d="M8.2 6h7.6M6 8.2v7.6M18 8.2v7.6M8.2 18h7.6" />
    </svg>
  );
}

export function IconContact({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconQuote({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M8 12h8M8 8h8M8 16h5" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </svg>
  );
}

export function IconEmail({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function IconWhatsApp({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor" stroke="none" {...props}>
      {title && <title>{title}</title>}
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.76.46 3.47 1.34 4.98L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.5 14.18c-.23.65-1.34 1.2-1.85 1.28-.49.08-1.11.11-1.79-.11-.41-.14-.94-.33-1.62-.64-2.85-1.23-4.71-4.11-4.85-4.3-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.36.26-.28.57-.35.76-.35.19 0 .38 0 .54.01.17.01.41-.07.64.49.23.56.79 1.94.86 2.08.07.14.12.3.02.49-.1.19-.14.3-.28.46-.14.16-.3.36-.42.48-.14.14-.28.29-.12.57.16.28.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.19-.28.38-.23.64-.14.26.09 1.66.78 1.94.93.28.14.47.21.54.33.07.12.07.69-.16 1.34z" />
    </svg>
  );
}

export function IconPhone({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M7 3h4l1.5 4-2 1.5a12 12 0 0 0 5 5L17 11.5l4 1.5v4a2 2 0 0 1-2 2A15 15 0 0 1 5 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function IconLocation({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconMenu({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconChevronDown({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconChevronRight({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function IconArrowRight({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconCheck({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function IconCalendar({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

export function IconClock({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconShield({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9.5 4.5-1 8-4.5 8-9.5V6l-8-3z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconWall({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 10h18M3 16h18M9 4v16M15 4v16" />
    </svg>
  );
}

export function IconFloor({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M3 18 12 6l9 12H3z" />
      <path d="M7 18l5-7 5 7" />
    </svg>
  );
}

export function IconBathroom({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M6 10V7a3 3 0 0 1 6 0v3" />
      <path d="M4 10h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-2z" />
      <path d="M8 18v2M16 18v2" />
    </svg>
  );
}

export function IconKitchen({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <rect x="3" y="8" width="18" height="12" rx="1" />
      <path d="M7 8V5h10v3M8 14h2M14 14h2" />
    </svg>
  );
}

export function IconBuilding({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M4 20V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14" />
      <path d="M14 10h5a1 1 0 0 1 1 1v9" />
      <path d="M4 20h16M8 9h2M8 13h2M8 17h2" />
    </svg>
  );
}

export function IconTools({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M14.5 4.5a3.5 3.5 0 0 1 0 5l-1 1-4-4 1-1a3.5 3.5 0 0 1 4 0z" />
      <path d="m10.5 9.5-6 6a1.5 1.5 0 0 0 2 2l6-6" />
      <path d="M16 16l2 2 2-2-2-2-2 2z" />
    </svg>
  );
}

export function IconExternal({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M14 4h6v6M10 14 20 4M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function IconUpload({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M12 16V6M8 9l4-4 4 4" />
      <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

export function IconBackToTop({ size = 24, title, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      {title && <title>{title}</title>}
      <path d="M12 19V5M7 10l5-5 5 5" />
    </svg>
  );
}


type BrandProps = SVGProps<SVGSVGElement> & { size?: number | string };
const brand = (size: number | string, color: string) => ({ ...base(size), fill: color, stroke: 'none' as const });

export function IconTikTok({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#010101')} {...p}><path d="M19.6 8.1a7.3 7.3 0 0 1-4.5-1.5v7.1a6.2 6.2 0 1 1-5.4-6.1v3.2a3.1 3.1 0 1 0 2.2 3V2.5h3.2c.2 2 1.8 3.6 4.5 3.8v1.8z"/></svg>; }
export function IconFacebook({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#1877F2')} {...p}><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z"/></svg>; }
export function IconYouTube({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#FF0033')} {...p}><path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9zM9.8 15.7V8.3l6.3 3.7-6.3 3.7z"/></svg>; }
export function IconInstagram({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#E4405F')} {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#E4405F"/><circle cx="17.4" cy="6.6" r="1.2" fill="#fff"/></svg>; }
export function IconLinkedIn({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#0A66C2')} {...p}><path d="M5.2 8.6A2.1 2.1 0 1 0 5.2 4.4a2.1 2.1 0 0 0 0 4.2zM3.4 10h3.6v10.5H3.4zM9.2 10h3.4v1.4h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.1 2.3 4.1 5.2v5.7h-3.6v-5.1c0-1.2 0-2.8-1.8-2.8s-2 1.3-2 2.7v5.2H9.2z"/></svg>; }
export function IconX({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#111111')} {...p}><path d="M4 4l16 16M20 4 4 20"/><path d="M4 4h4l12 16h-4z" fill="#111111" stroke="none"/></svg>; }
export function IconPinterest({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#BD081C')} {...p}><path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.4s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.9.8 2.4.1.2.2.3.1.5l-.3 1c-.1.3-.3.4-.6.3-1.3-.6-2.1-2.4-2.1-3.9 0-3.2 2.3-6.2 6.7-6.2 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.4-5.2 6.4-1 0-2-.5-2.4-1.1l-.7 2.7c-.3 1-.9 1.9-1.3 2.6A10 10 0 1 0 12 2z"/></svg>; }
export function IconThreads({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#111111')} {...p}><path d="M17.7 2.5c-1.5-.6-3.2-.9-5.7-.9-5.9 0-9.4 3.8-9.4 9.7 0 6 3.6 9.6 9.3 9.6 4.5 0 7.4-2.5 8.1-6.4.4-2.2-.1-3.9-1.6-5.1-1.1-.9-2.7-1.3-4.7-1.2-1.2.1-2.4.4-3.2.8-.3.2-.5.4-.7.7-.2.4-.1.8.3 1l.4.2c.2.1.4 0 .6-.2.9-.6 2.3-1 3.7-1.1 2.3-.1 4.1.8 4.8 2.5.5 1.2.4 2.8-.2 4.5-.8 2.3-2.8 3.7-6.1 3.7-3.9 0-6.4-2.6-6.4-6.7 0-4.2 2.8-7.2 7.1-7.2 2.3 0 4 .7 5.2 2l1.5-1.3c-1.5-1.8-3.8-2.8-6.6-2.8-.9 0-1.7.1-2.4.2-4.9.8-7.8 4.3-7.8 9.9 0 5.6 3.4 9.1 8.8 9.1 4.5 0 7.8-2.3 8.9-6 .7-2.4.5-4.7-.5-6.4-1-1.8-2.8-2.9-5.2-3.1-1.6-.1-3.1.2-4.3.8-.6.3-1.1.7-1.5 1.2-.2.3-.4.6-.5.9-.1.3 0 .6.2.8l.5.4c.3.2.6.2.9 0 .2-.2.4-.4.6-.6.7-.7 1.7-1.2 2.9-1.3 2.4-.2 4.4.8 5.1 2.6.6 1.4.5 3.1-.1 4.9-.9 2.7-3 4.3-6.2 4.3-4 0-6.7-2.6-6.7-6.6 0-4 2.7-6.9 6.5-6.9 2.1 0 3.7.7 4.8 1.8l1.4-1.5z"/></svg>; }
export function IconTelegram({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#229ED9')} {...p}><path d="M21.9 4.3 18.7 20c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.5 9.9-8.9c.4-.4-.1-.6-.6-.2L6.3 13.1 1 11.5c-1-.3-1-1 .2-1.5l19-7.3c.9-.3 1.6.2 1.7 1.6z"/></svg>; }
export function IconReddit({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#FF4500')} {...p}><path d="M22 11.5c0-1.4-1.1-2.5-2.5-2.5-.7 0-1.3.3-1.7.7-1.7-1.1-4-1.8-6.6-1.9l1.3-4.1 3 .7c0 1.1.9 2 2 2s2-.9 2-2-.9-2-2-2c-.8 0-1.5.5-1.8 1.1L12.8 4c-.2-.1-.5.1-.6.3l-1.5 4.7c-2.7.1-5.1.8-6.9 1.9A2.5 2.5 0 0 0 .5 14.2c0 .9.5 1.7 1.2 2.1-.1.4-.1.9 0 1.4.3 2.3 3.9 4 8.5 4s8.2-1.7 8.5-4c.1-.5.1-1 0-1.4.7-.4 1.2-1.2 1.2-2.1 0-.9-.5-1.8-1.3-2.3.2-.1.4-.3.4-.4zM7 14.5c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8-.8 1.8-1.8 1.8S7 15.5 7 14.5zm8.8 3.8c-1.1 1.1-3.7 1.2-4.8 1.2s-3.7-.1-4.8-1.2c-.2-.2-.2-.5 0-.7.2-.2.5-.2.7 0 .7.7 2.6 1 4.1 1s3.4-.3 4.1-1c.2-.2.5-.2.7 0 .2.2.2.5 0 .7zm-.8-2c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z"/></svg>; }
export function IconSnapchat({ size = 22, ...p }: BrandProps) { return <svg {...brand(size, '#FFFC00')} {...p}><path d="M12 2c-4.4 0-7.5 3.1-7.5 7.2 0 .8.1 1.6.3 2.3-.9 1.1-1.6 2.4-1.8 3.8-.1.7.6 1.2 1.2.8.6-.4 1.3-.6 2-.5.4 1.3 1.4 2.2 2.7 2.4.3.1.4.4.3.7-.2.5-.6.7-1.2.7-.7 0-1.3-.2-1.8-.6-.4-.3-.9 0-.8.5.3 1.2 1.5 2 3.1 2 .7 0 1.4-.2 1.9-.5.5.3 1.1.5 1.8.5 1.6 0 2.8-.8 3.1-2 .1-.5-.4-.8-.8-.5-.5.4-1.1.6-1.8.6-.6 0-1-.2-1.2-.7-.1-.3 0-.6.3-.7 1.3-.2 2.3-1.1 2.7-2.4.7-.1 1.4.1 2 .5.6.4 1.3-.1 1.2-.8-.2-1.4-.9-2.7-1.8-3.8.2-.7.3-1.5.3-2.3C19.5 5.1 16.4 2 12 2z" stroke="#111" strokeWidth=".6"/></svg>; }


export function IconCommercial({ size = 24, title, ...props }: IconProps) {
  return <IconBuilding size={size} title={title} {...props} />;
}

export function IconDomestic({ size = 24, title, ...props }: IconProps) {
  return <IconHome size={size} title={title} {...props} />;
}


export const iconMap: Record<string, FC<IconProps>> = {
  home: IconHome,
  about: IconAbout,
  tiles: IconTiles,
  layers: IconLayers,
  gallery: IconGallery,
  process: IconProcess,
  contact: IconContact,
  quote: IconQuote,
  email: IconEmail,
  whatsapp: IconWhatsApp,
  phone: IconPhone,
  location: IconLocation,
  menu: IconMenu,
  close: IconClose,
  chevronDown: IconChevronDown,
  chevronRight: IconChevronRight,
  arrowRight: IconArrowRight,
  check: IconCheck,
  calendar: IconCalendar,
  clock: IconClock,
  shield: IconShield,
  wall: IconWall,
  floor: IconFloor,
  bathroom: IconBathroom,
  kitchen: IconKitchen,
  building: IconBuilding,
  tools: IconTools,
  external: IconExternal,
  upload: IconUpload,
  backToTop: IconBackToTop,
  instagram: IconInstagram,
  facebook: IconFacebook,
  linkedin: IconLinkedIn,
  youtube: IconYouTube,
  tiktok: IconTikTok,
  commercial: IconCommercial,
  domestic: IconDomestic,
};

export function Icon({ name, ...props }: IconProps & { name: string }) {
  const Comp = iconMap[name];
  if (!Comp) return null;
  return <Comp {...props} />;
}
