import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { faqs } from '../data/faqs';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Accordion } from '../components/ui/Accordion';
import {
  IconArrowRight,
  IconCheck,
  IconShield,
  IconTools,
  IconTiles,
  IconWall,
} from '../components/ui/Icons';

export function HomePage() {
  usePageMeta(
    'Professional Wall & Floor Tiling',
    'Precision domestic and commercial tiling. Careful preparation, accurate setting-out and clean, durable finishes.'
  );

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const previewFaqs = faqs.slice(0, 5).map((f) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      
      <section className="hero-home">
        <div className="hero-bg">
          <PlaceholderImage variant="hero" label="Tiling craftsmanship" ratio="wide" className="hero-placeholder" />
        </div>
        <div className="container hero-content">
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Wall & floor tiling
          </p>
          <h1>Precision tiling for homes and commercial spaces</h1>
          <p className="lead">
            From single rooms to coordinated multi-space work, we focus on preparation, accurate
            setting-out and a clean, durable finish.
          </p>
          <div className="btn-row">
            <a href="/contact" className="btn btn-primary btn-lg" onClick={go('/contact')}>
              Get a Quote
              <IconArrowRight size={18} />
            </a>
            <a href="/tiling-services" className="btn btn-ghost btn-lg" onClick={go('/tiling-services')}>
              View services
            </a>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Tiling that respects the space</h2>
              <p className="lead">
                Good tiling starts long before the first tile is set. Substrate readiness, thoughtful
                layout, consistent joints and careful detailing all contribute to a finish that looks
                considered and performs well over time.
              </p>
              <ul className="feature-list">
                <li>
                  <IconCheck size={18} />
                  Domestic and commercial wall and floor tiling
                </li>
                <li>
                  <IconCheck size={18} />
                  Bathrooms, kitchens, wet rooms and living spaces
                </li>
                <li>
                  <IconCheck size={18} />
                  Porcelain, ceramic and suitable natural stone
                </li>
                <li>
                  <IconCheck size={18} />
                  New-build and refurbishment contexts
                </li>
              </ul>
              <a href="/about" className="btn btn-orange-outline" style={{ marginTop: '1.5rem' }} onClick={go('/about')}>
                About our approach
                <IconArrowRight size={16} />
              </a>
            </div>
            <PlaceholderImage variant="floor" label="Floor tiling" />
          </div>
        </div>
      </section>

      
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <p className="eyebrow">Services</p>
            <h2>Tiling services</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              Focused packages of work for domestic and commercial projects. Each service page explains
              what is covered and what to consider.
            </p>
          </div>
          <div className="grid-3">
            {featuredServices.map((s) => (
              <a key={s.slug} href={`/tiling-services/${s.slug}`} className="card service-card" onClick={go(`/tiling-services/${s.slug}`)}>
                <PlaceholderImage variant={s.placeholderVariant} label={s.shortTitle} ratio="default" />
                <div className="card-body">
                  <h3>{s.shortTitle}</h3>
                  <p>{s.summary}</p>
                  <span className="card-link">
                    Learn more <IconArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
            <a href="/tiling-services" className="btn btn-secondary" onClick={go('/tiling-services')}>
              All tiling services
              <IconArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <p className="eyebrow">Approach</p>
            <h2>Why details matter</h2>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <div className="icon-wrap">
                <IconTools size={22} />
              </div>
              <h3>Preparation</h3>
              <p>Substrate checks, levels and readiness before tiles are set.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconTiles size={22} />
              </div>
              <h3>Setting out</h3>
              <p>Thoughtful layout, alignment and joint planning for a coherent finish.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconWall size={22} />
              </div>
              <h3>Detailing</h3>
              <p>Edges, trims, transitions and grout consistency treated with care.</p>
            </div>
            <div className="value-card">
              <div className="icon-wrap">
                <IconShield size={22} />
              </div>
              <h3>Clean handover</h3>
              <p>Tidy working practices and a finished surface ready for use.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: 'var(--space-8)' }}>
            <div>
              <p className="eyebrow">Our work</p>
              <h2>Selected projects</h2>
              <p className="text-muted" style={{ margin: 0 }}>
                A selection of wall and floor tiling imagery across domestic and commercial settings.
              </p>
            </div>
            <a href="/projects" className="btn btn-secondary btn-sm" onClick={go('/projects')}>
              View gallery
              <IconArrowRight size={14} />
            </a>
          </div>
          <div className="grid-3">
            {featuredProjects.map((p) => (
              <div key={p.id} className="card">
                <PlaceholderImage variant={p.placeholderVariant} label={p.category} />
                <div className="card-body">
                  <span className="tag">{p.category}</span>
                  <h3 style={{ marginTop: '0.5rem' }}>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
            <p className="eyebrow">FAQs</p>
            <h2>Common questions</h2>
          </div>
          <Accordion items={previewFaqs} />
          <div style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>
            <a href="/faqs" className="btn btn-secondary" onClick={go('/faqs')}>
              All FAQs
              <IconArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Let&apos;s talk about your tiling project</h2>
            <p>
              Share a few details about the space, location and any plans or photographs. We will review
              and discuss the next steps.
            </p>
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
