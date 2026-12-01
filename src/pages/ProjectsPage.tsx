import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { projects, projectsPage } from '../data/projects';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

export function ProjectsPage() {
  usePageMeta(projectsPage.metaTitle, projectsPage.metaDescription);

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
              { label: 'Our Work' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Gallery
          </p>
          <h1>{projectsPage.title}</h1>
          <p className="lead">{projectsPage.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {projects.map((p) => (
              <div key={p.id} className="card">
                <PlaceholderImage variant={p.placeholderVariant} label={p.category} />
                <div className="card-body">
                  <span className="tag">{p.category}</span>
                  <h3 style={{ marginTop: '0.5rem' }}>{p.title}</h3>
                  <p>{p.description}</p>
                  {p.location && (
                    <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.5rem' }}>
                      {p.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p
            className="text-muted"
            style={{ textAlign: 'center', marginTop: 'var(--space-10)', fontSize: 'var(--text-sm)' }}
          >
            Descriptions are intentionally general; customer names and locations are not shown.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <h2>Discuss your project</h2>
            <p>Share details about the space and we will talk through the next steps.</p>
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
