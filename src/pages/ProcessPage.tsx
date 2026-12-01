import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Accordion } from '../components/ui/Accordion';
import { IconArrowRight } from '../components/ui/Icons';

const steps = [
  {
    title: 'Make an enquiry',
    body: 'Use the contact form or email to introduce the project. A few details about the space, location and any photographs or plans are helpful.',
  },
  {
    title: 'Share project details',
    body: 'Describe the rooms or areas, approximate sizes, tile preferences if known, and any constraints such as access or timing.',
  },
  {
    title: 'Discuss requirements',
    body: 'We review the information and arrange a conversation or visit if appropriate, so scope and practicalities can be clarified.',
  },
  {
    title: 'Review scope and quotation',
    body: 'Tile choices, preparation needs, scope of work and a quotation are discussed so you can make an informed decision.',
  },
  {
    title: 'Agree and schedule',
    body: 'Once the work is agreed, a suitable schedule is arranged around access, other trades and the readiness of the substrate.',
  },
  {
    title: 'Installation and handover',
    body: 'The tiling is carried out with attention to layout, joints and detailing. On completion, the finished work is reviewed with you.',
  },
];

const processFaqs = [
  {
    id: 'p1',
    question: 'Do you offer free quotations?',
    answer:
      'Quotation and site-visit arrangements depend on the project. Please share details first so we can advise on the appropriate next step.',
  },
  {
    id: 'p2',
    question: 'How long does a typical project take?',
    answer:
      'Duration depends on the size of the area, substrate condition, tile type and any preparation required. Timings are discussed once the scope is clear.',
  },
  {
    id: 'p3',
    question: 'Do I need to choose tiles before contacting you?',
    answer:
      'No. You can contact us before finalising tile choices. Sharing samples or preferences when you have them helps the discussion.',
  },
];

export function ProcessPage() {
  usePageMeta(
    'Our Process',
    'How a tiling project progresses from enquiry through discussion, quotation, installation and handover.'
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
              { label: 'Our Process' },
            ]}
          />
          <p className="eyebrow" style={{ color: 'var(--color-amber)' }}>
            Process
          </p>
          <h1>How a project progresses</h1>
          <p className="lead">
            A clear path from first contact to finished tiling. Exact steps may vary with project scale
            and complexity, but the principles remain the same.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="process-timeline">
            {steps.map((step) => (
              <div key={step.title} className="process-step">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <h2 style={{ marginBottom: 'var(--space-6)' }}>Process questions</h2>
          <Accordion items={processFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to begin?</h2>
            <p>Share a few details about your project and we will take it from there.</p>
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
