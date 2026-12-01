import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  IconArrowRight,
  IconCheck,
  IconShield,
  IconTools,
  IconTiles,
} from '../components/ui/Icons';

export function AboutPage() {
  usePageMeta(
    'About',
    'Our approach to domestic and commercial tiling: preparation, accuracy, workmanship and clear communication.'
  );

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
              { label: 'About' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            About
          </p>
          <h1>Tiling with care and precision</h1>
          <p className="lead">
            We approach every project with attention to preparation, accurate setting-out and a finish
            that stands up to everyday use — whether a single room or a coordinated multi-space scheme.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>Our focus</h2>
              <p>
                Tiling is a craft of surfaces. The quality of the result depends on what happens before
                the first tile is laid as much as on the installation itself. We prioritise substrate
                readiness, thoughtful layout, consistent joints and careful edge detailing.
              </p>
              <p>
                Whether the project is domestic or commercial, the same principles apply: clear
                communication, tidy working practices, respect for the space and a finish that feels
                intentional.
              </p>
              <ul className="feature-list">
                <li>
                  <IconCheck size={18} />
                  Preparation and substrate assessment
                </li>
                <li>
                  <IconCheck size={18} />
                  Accurate setting-out and alignment
                </li>
                <li>
                  <IconCheck size={18} />
                  Workmanship and consistent detailing
                </li>
                <li>
                  <IconCheck size={18} />
                  Clear communication throughout
                </li>
                <li>
                  <IconCheck size={18} />
                  Tidy working practices and clean handover
                </li>
              </ul>
            </div>
            <PlaceholderImage variant="bathroom" label="Bathroom tiling" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <p className="eyebrow">Capability</p>
            <h2>Domestic and commercial</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              The same standards of preparation and finish apply whether the project is a home bathroom
              or a commercial floor.
            </p>
          </div>
          <div className="grid-2">
            <div className="card">
              <div className="card-body">
                <div className="icon-wrap" style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>
                  <IconTiles size={20} />
                </div>
                <h3>Domestic & residential</h3>
                <p>
                  Kitchens, bathrooms, hallways, utility spaces and living areas. Individual rooms or
                  larger home improvements, with layout planned around existing fixtures and finishes.
                </p>
                <a href="/tiling-services/domestic" className="btn btn-orange-outline btn-sm" style={{ marginTop: '1rem' }} onClick={go('/tiling-services/domestic')}>
                  Domestic tiling
                  <IconArrowRight size={14} />
                </a>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <div className="icon-wrap" style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(244,119,33,0.1)', color: 'var(--accent)', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>
                  <IconShield size={20} />
                </div>
                <h3>Commercial</h3>
                <p>
                  Retail, hospitality, offices and other commercial environments. Durable finishes,
                  practical sequencing and coordination with access and other trades where required.
                </p>
                <a href="/tiling-services/commercial" className="btn btn-orange-outline btn-sm" style={{ marginTop: '1rem' }} onClick={go('/tiling-services/commercial')}>
                  Commercial tiling
                  <IconArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <p className="eyebrow">Values</p>
            <h2>How we work</h2>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <div className="icon-wrap">
                <IconTools size={22} />
              </div>
              <h3>Care</h3>
              <p>Respect for the space, the materials and the people using it.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconTiles size={22} />
              </div>
              <h3>Precision</h3>
              <p>Accurate setting-out, consistent joints and clean edges.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconShield size={22} />
              </div>
              <h3>Reliability</h3>
              <p>Clear scope, honest communication and dependable delivery.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconCheck size={22} />
              </div>
              <h3>Communication</h3>
              <p>Straightforward discussion of requirements, constraints and next steps.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Start a conversation</h2>
            <p>Share project details and we will discuss how we can help.</p>
            <div className="btn-row">
              <a href="/contact" className="btn btn-primary btn-lg" onClick={go('/contact')}>
                Get a Quote
                <IconArrowRight size={18} />
              </a>
              <a href="/process" className="btn btn-ghost" onClick={go('/process')}>
                Our process
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
