import { useMemo, useState } from 'react';
import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { faqs, faqPage } from '../data/faqs';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Accordion } from '../components/ui/Accordion';
import { IconArrowRight } from '../components/ui/Icons';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'general', label: 'General' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'practical', label: 'Practical' },
] as const;

export function FAQsPage() {
  usePageMeta(faqPage.metaTitle, faqPage.metaDescription);
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      const catOk = filter === 'all' || f.category === filter;
      const q = query.trim().toLowerCase();
      const textOk =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [filter, query]);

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
              { label: 'FAQs' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Help
          </p>
          <h1>{faqPage.title}</h1>
          <p className="lead">{faqPage.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <label htmlFor="faq-search" className="sr-only">
              Search FAQs
            </label>
            <input
              id="faq-search"
              type="search"
              className="form-input"
              placeholder="Search questions…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`btn btn-sm ${filter === c.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setFilter(c.id)}
                  aria-pressed={filter === c.id}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted">No questions match your search. Try a different term or category.</p>
          ) : (
            <Accordion
              items={filtered.map((f) => ({
                id: f.id,
                question: f.question,
                answer: f.answer,
              }))}
            />
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <h2>Still have a question?</h2>
            <p>Get in touch and we will be happy to help.</p>
            <div className="btn-row">
              <a href="/contact" className="btn btn-primary btn-lg" onClick={go('/contact')}>
                Contact us
                <IconArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
