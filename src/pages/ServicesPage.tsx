import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { services, serviceOverview } from '../data/services';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

export function ServicesPage() {
  usePageMeta(serviceOverview.metaTitle, serviceOverview.metaDescription);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Tiling Services' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Services
          </p>
          <h1>{serviceOverview.title}</h1>
          <p className="lead">{serviceOverview.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`/tiling-services/${s.slug}`}
                className="card service-card"
                onClick={go(`/tiling-services/${s.slug}`)}
              >
                <PlaceholderImage variant={s.placeholderVariant} label={s.shortTitle} />
                <div className="card-body">
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                  <span className="card-link">
                    View service <IconArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <h2>Not sure which service fits?</h2>
            <p>
              Describe the space and your goals. We will help identify the right scope and next steps.
            </p>
            <div className="btn-row">
              <a href="/contact" className="btn btn-primary btn-lg" onClick={go('/contact')}>
                Get a Quote
                <IconArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
