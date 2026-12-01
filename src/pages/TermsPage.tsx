import { usePageMeta } from '../utils/seo';
import { getDisplayName } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function TermsPage() {
  const name = getDisplayName();
  usePageMeta('Terms of Use', `Terms of use for the ${name} website.`);

  return (
    <>
      <section className="page-hero">
        <div className="container container-narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Terms of Use' },
            ]}
          />
          <h1>Terms of Use</h1>
          <p className="text-muted">Last updated: November 2026</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <p>
            By using this website you agree to these terms. If you do not agree, please do not use the
            site.
          </p>

          <h2>Website purpose</h2>
          <p>
            This website provides information about tiling services offered by {name} and a means to
            make contact. Content is for general information and does not constitute a binding offer
            or contract.
          </p>

          <h2>Enquiries and quotations</h2>
          <p>
            Submitting an enquiry does not create a contract. Any quotation or agreement for work will
            be confirmed separately in writing. Prices, timescales and scope discussed informally are
            subject to confirmation.
          </p>

          <h2>Accuracy of information</h2>
          <p>
            We aim to keep website content accurate and up to date, but do not warrant that all
            information is complete or current. Service descriptions are illustrative; final scope is
            agreed per project.
          </p>

          <h2>Intellectual property</h2>
          <p>
            Text, design, graphics and other materials on this site are owned by or licensed to{' '}
            {name}. You may not copy, reproduce or redistribute them without prior written permission,
            except for personal, non-commercial use of publicly available pages.
          </p>

          <h2>Third-party links</h2>
          <p>
            This site may link to external websites. We are not responsible for the content or privacy
            practices of third-party sites.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, {name} is not liable for any loss or damage arising
            from use of this website or reliance on its content. Nothing in these terms excludes
            liability that cannot be excluded under applicable law.
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of England and Wales. Disputes shall be subject to the
            exclusive jurisdiction of the courts of England and Wales.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms from time to time. Continued use of the site after changes
            constitutes acceptance of the revised terms.
          </p>

          <h2>Contact</h2>
          <p>
            For questions about these terms, please use the contact details on the Contact page. This
            document is a template and should be reviewed by the owner before launch.
          </p>
        </div>
      </section>
    </>
  );
}
