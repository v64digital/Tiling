import { usePageMeta } from '../utils/seo';
import { getDisplayName } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function PrivacyPage() {
  const name = getDisplayName();
  usePageMeta('Privacy Policy', `Privacy policy for ${name}.`);

  return (
    <>
      <section className="page-hero">
        <div className="container container-narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Privacy Policy' },
            ]}
          />
          <h1>Privacy Policy</h1>
          <p className="text-muted">Last updated: November 2026</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <p>
            This privacy notice describes how {name} handles personal information when you use this
            website or contact us about a tiling project.
          </p>

          <h2>Information we collect</h2>
          <p>
            When you submit an enquiry, you may provide your name, email address, telephone number,
            postcode or project location, and details about your project. This information is used only
            to respond to your enquiry and discuss the work.
          </p>
          <p>
            This website does not operate a server-side form processor. Enquiries are sent via your own
            email application using a mailto link. We do not store form submissions on this website.
          </p>

          <h2>How we use information</h2>
          <ul>
            <li>To respond to enquiries and discuss potential projects</li>
            <li>To provide quotations and project-related communication</li>
            <li>To improve our services based on the types of projects requested</li>
          </ul>

          <h2>Sharing</h2>
          <p>
            We do not sell or rent personal information. Information may be shared with trusted service
            providers only where necessary to deliver the service you have requested (for example,
            email infrastructure), and only under appropriate safeguards.
          </p>

          <h2>Retention</h2>
          <p>
            Enquiry correspondence is retained only as long as needed to manage the enquiry and any
            resulting project, or as required by law.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on applicable law, you may have rights to access, correct, or request deletion of
            personal information we hold about you. To exercise these rights, please contact us using
            the details on the Contact page.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This site aims to minimise tracking. If analytics or additional cookies are introduced in
            future, this notice will be updated and consent mechanisms applied where required.
          </p>

          <h2>Changes</h2>
          <p>
            This notice may be updated from time to time. The “last updated” date at the top reflects
            the most recent revision. Please review it periodically.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy-related questions, please use the contact details provided on the Contact page.
            This policy is a template and should be reviewed by the owner before launch to ensure it
            matches actual practices and legal requirements.
          </p>
        </div>
      </section>
    </>
  );
}
