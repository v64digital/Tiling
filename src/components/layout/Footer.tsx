import { footerNav } from '../../data/navigation';
import {
  siteConfig,
  developerConfig,
  getDisplayName,
  hasEmail,
  hasPhone,
  hasWhatsApp,
  hasAddress,
  getMailtoHref,
  getTelHref,
  getWhatsAppHref,
} from '../../data/siteConfig';
import { navigate } from '../../utils/router';
import { Logo } from '../ui/Logo';
import {
  IconArrowRight,
  IconBackToTop,
  IconEmail,
  IconPhone,
  IconWhatsApp,
  IconLocation,
  IconTikTok,
  IconFacebook,
  IconYouTube,
  IconInstagram,
  IconLinkedIn,
  IconX,
  IconPinterest,
  IconThreads,
  IconTelegram,
  IconReddit,
  IconSnapchat,
} from '../ui/Icons';

export function Footer() {
  const year = new Date().getFullYear();
  const name = getDisplayName();

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  const social = [
    { key: 'tiktok', url: siteConfig.social.tiktok, Icon: IconTikTok, label: 'TikTok' },
    { key: 'facebook', url: siteConfig.social.facebook, Icon: IconFacebook, label: 'Facebook' },
    { key: 'youtube', url: siteConfig.social.youtube, Icon: IconYouTube, label: 'YouTube' },
    { key: 'instagram', url: siteConfig.social.instagram, Icon: IconInstagram, label: 'Instagram' },
    { key: 'linkedin', url: siteConfig.social.linkedin, Icon: IconLinkedIn, label: 'LinkedIn' },
    { key: 'x', url: siteConfig.social.x, Icon: IconX, label: 'X' },
    { key: 'pinterest', url: siteConfig.social.pinterest, Icon: IconPinterest, label: 'Pinterest' },
    { key: 'threads', url: siteConfig.social.threads, Icon: IconThreads, label: 'Threads' },
    { key: 'telegram', url: siteConfig.social.telegram, Icon: IconTelegram, label: 'Telegram' },
    { key: 'reddit', url: siteConfig.social.reddit, Icon: IconReddit, label: 'Reddit' },
    { key: 'snapchat', url: siteConfig.social.snapchat, Icon: IconSnapchat, label: 'Snapchat' },
  ].filter((s) => s.url.trim());

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta-band">
          <div>
            <h2>Ready to start your tiling project?</h2>
            <p>Share a few details about the space and we will discuss the next steps.</p>
          </div>
          <a href="/contact" className="btn btn-primary" onClick={go('/contact')}>
            Get a Quote
            <IconArrowRight size={18} />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo onDark />
            <p>
              {siteConfig.tagline}. Careful preparation, accurate setting-out and clean, durable finishes
              for homes and commercial spaces.
            </p>
            {social.length > 0 && (
              <div className="footer-socials" aria-label="Social media profiles">
                {social.map(({ key, url, Icon, label }) => (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {footerNav.services.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={go(l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {footerNav.company.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={go(l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              {hasEmail() && (
                <li>
                  <a href={getMailtoHref() || '#'}>
                    <IconEmail size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                    {siteConfig.email}
                  </a>
                </li>
              )}
              {hasPhone() && (
                <li>
                  <a href={getTelHref() || '#'}>
                    <IconPhone size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                    {siteConfig.telephoneDisplay || siteConfig.telephoneTel}
                  </a>
                </li>
              )}
              {hasWhatsApp() && (
                <li>
                  <a href={getWhatsAppHref() || '#'} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                    WhatsApp: {siteConfig.whatsappDisplay}
                  </a>
                </li>
              )}
              {hasAddress() && (
                <li>
                  <span style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                    <IconLocation size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                    {siteConfig.businessAddress}
                  </span>
                </li>
              )}
            </ul>
            {siteConfig.serviceAreas.length > 0 && (
              <p style={{ marginTop: '1rem', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted-on-dark)' }}>
                Serving: {siteConfig.serviceAreas.join(', ')}
              </p>
            )}
          </div>
        </div>

        <section className="footer-developer" aria-label="Website designer and developer">
          <img className="developer-logo" src={developerConfig.logo} alt="V64 Digital" loading="lazy" />
          <span className="footer-developer-label">Website Designed &amp; Developed By</span>
          <a className="footer-developer-name" href={developerConfig.url} target="_blank" rel="noopener noreferrer">
            {developerConfig.name}
          </a>
          <a className="footer-developer-domain" href={developerConfig.url} target="_blank" rel="noopener noreferrer">
            v64digital.com
          </a>
        </section>

        <div className="footer-bottom">
          <div>© {year} {siteConfig.copyrightName || name}. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {footerNav.legal.map((l) => (
              <a key={l.href} href={l.href} onClick={go(l.href)}>
                {l.label}
              </a>
            ))}
            <button
              type="button"
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
            >
              <IconBackToTop size={14} />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
