import { getMailtoHref, getWhatsAppHref } from '../../data/siteConfig';
import { usePathname, navigate, isActivePath } from '../../utils/router';
import { IconQuote, IconEmail, IconHome, IconTiles, IconWhatsApp } from '../ui/Icons';


export function MobileDock() {
  const pathname = usePathname();

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  const emailHref = getMailtoHref('Tiling enquiry');
  const waHref = getWhatsAppHref('Hello, I would like to enquire about tiling.');

  return (
    <nav className="mobile-dock" aria-label="Mobile quick actions">
      
      <a
        href="/contact"
        className={`dock-item ${isActivePath(pathname, '/contact') ? 'is-active' : ''}`}
        onClick={go('/contact')}
        aria-label="Get a Quote"
      >
        <IconQuote size={20} className="dock-svg dock-svg--quote" />
        <span>Quote</span>
      </a>

      
      {emailHref ? (
        <a href={emailHref} className="dock-item" aria-label="Email us">
          <IconEmail size={20} className="dock-svg dock-svg--email" />
          <span>Email</span>
        </a>
      ) : (
        <span className="dock-item is-disabled" aria-label="Email (not configured)" aria-disabled="true">
          <IconEmail size={20} className="dock-svg dock-svg--email" />
          <span>Email</span>
        </span>
      )}

      
      <a
        href="/"
        className={`dock-item dock-home ${pathname === '/' ? 'is-active' : ''}`}
        onClick={go('/')}
        aria-label="Home"
        aria-current={pathname === '/' ? 'page' : undefined}
      >
        <span className="dock-home-icon">
          <IconHome size={18} className="dock-svg dock-svg--home" />
        </span>
        <span>Home</span>
      </a>

      
      <a
        href="/tiling-services"
        className={`dock-item ${isActivePath(pathname, '/tiling-services') ? 'is-active' : ''}`}
        onClick={go('/tiling-services')}
        aria-label="Tiling Services"
      >
        <IconTiles size={20} className="dock-svg dock-svg--tiles" />
        <span>Services</span>
      </a>

      
      {waHref ? (
        <a
          href={waHref}
          className="dock-item"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <IconWhatsApp size={20} className="dock-svg dock-svg--whatsapp" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <span className="dock-item is-disabled" aria-label="WhatsApp (not configured)" aria-disabled="true">
          <IconWhatsApp size={20} className="dock-svg dock-svg--whatsapp" />
          <span>WhatsApp</span>
        </span>
      )}
    </nav>
  );
}
