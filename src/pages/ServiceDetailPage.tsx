import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { getServiceBySlug, services } from '../data/services';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Accordion } from '../components/ui/Accordion';
import { IconArrowRight, IconCheck } from '../components/ui/Icons';

type Props = {
  slug: string;
};

export function ServiceDetailPage({ slug }: Props) {
  const service = getServiceBySlug(slug);

  usePageMeta(
    service?.metaTitle || 'Tiling Service',
    service?.metaDescription || 'Professional tiling services.'
  );

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Service not found</h1>
          <p className="text-muted">This service page does not exist.</p>
          <a href="/tiling-services" className="btn btn-primary" onClick={go('/tiling-services')}>
            All services
          </a>
        </div>
      </section>
    );
  }

  const related = services.filter((s) => service.related.includes(s.slug));

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Tiling Services', href: '/tiling-services' },
              { label: service.shortTitle },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Service
          </p>
          <h1>{service.title}</h1>
          <p className="lead">{service.heroIntro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>What this service covers</h2>
              <ul className="feature-list">
                {service.covers.map((item) => (
                  <li key={item}>
                    <IconCheck size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <PlaceholderImage variant={service.placeholderVariant} label={service.shortTitle} />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2>Typical considerations</h2>
              <ul className="feature-list">
                {service.considerations.map((item) => (
                  <li key={item}>
                    <IconCheck size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {service.materials && (
                <>
                  <h2>Materials</h2>
                  <ul className="feature-list">
                    {service.materials.map((item) => (
                      <li key={item}>
                        <IconCheck size={18} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <h2 style={{ marginTop: service.materials ? '2rem' : 0 }}>Who it is for</h2>
              <ul className="feature-list">
                {service.whoFor.map((item) => (
                  <li key={item}>
                    <IconCheck size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="section">
          <div className="container" style={{ maxWidth: '48rem' }}>
            <h2 style={{ marginBottom: 'var(--space-6)' }}>Related questions</h2>
            <Accordion
              items={service.faqs.map((f, i) => ({
                id: `${service.slug}-faq-${i}`,
                question: f.q,
                answer: f.a,
              }))}
            />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 style={{ marginBottom: 'var(--space-6)' }}>Related services</h2>
            <div className="grid-3">
              {related.map((s) => (
                <a
                  key={s.slug}
                  href={`/tiling-services/${s.slug}`}
                  className="card service-card"
                  onClick={go(`/tiling-services/${s.slug}`)}
                >
                  <PlaceholderImage variant={s.placeholderVariant} label={s.shortTitle} />
                  <div className="card-body">
                    <h3>{s.shortTitle}</h3>
                    <p>{s.summary}</p>
                    <span className="card-link">
                      View <IconArrowRight size={14} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Enquire about {service.shortTitle.toLowerCase()}</h2>
            <p>Share project details and we will discuss the next steps.</p>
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
