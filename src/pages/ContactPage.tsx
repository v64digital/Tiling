import { usePageMeta } from '../utils/seo';
import {
  siteConfig,
  hasEmail,
  hasPhone,
  hasWhatsApp,
  hasAddress,
  getMailtoHref,
  getTelHref,
  getWhatsAppHref,
} from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { QuoteForm } from '../components/forms/QuoteForm';
import { IconEmail, IconPhone, IconWhatsApp, IconLocation } from '../components/ui/Icons';

export function ContactPage() {
  usePageMeta(
    'Contact / Get a Quote',
    'Tell us about your tiling project. Share details, photographs or plans and we will discuss the next steps.'
  );

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Contact
          </p>
          <h1>Tell us about your tiling project</h1>
          <p className="lead">
            Share a few details about the space, location and any plans or photographs. The clearer the
            information, the more useful the conversation can be.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Enquiry form</h2>
              <QuoteForm />
            </div>
            <div>
              <PlaceholderImage variant="hero" label="Get in touch" ratio="portrait" />
              <div style={{ marginTop: 'var(--space-8)' }}>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>
                  Other ways to reach us
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {hasEmail() && (
                    <a
                      href={getMailtoHref('Tiling enquiry') || '#'}
                      className="card"
                      style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}
                    >
                      <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                        <IconEmail size={20} />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Email</strong>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                          {siteConfig.email}
                        </span>
                      </div>
                    </a>
                  )}
                  {hasPhone() && (
                    <a
                      href={getTelHref() || '#'}
                      className="card"
                      style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}
                    >
                      <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                        <IconPhone size={20} />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Telephone</strong>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                          {siteConfig.telephoneDisplay || siteConfig.telephoneTel}
                        </span>
                      </div>
                    </a>
                  )}
                  {hasWhatsApp() && (
                    <a
                      href={getWhatsAppHref('Hello, I would like to enquire about tiling.') || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card"
                      style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}
                    >
                      <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                        <IconWhatsApp size={20} />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>WhatsApp</strong>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                          Message us
                        </span>
                      </div>
                    </a>
                  )}
                  {hasAddress() && (
                    <div
                      className="card"
                      style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
                    >
                      <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                        <IconLocation size={20} />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Address</strong>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                          {siteConfig.businessAddress}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                {siteConfig.serviceAreas.length > 0 && (
                  <p className="text-muted" style={{ marginTop: '1.5rem', fontSize: 'var(--text-sm)' }}>
                    Service areas: {siteConfig.serviceAreas.join(', ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
