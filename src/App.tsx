import { usePathname, matchServiceSlug } from './utils/router';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileDock } from './components/layout/MobileDock';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProcessPage } from './pages/ProcessPage';
import { FAQsPage } from './pages/FAQsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function Router() {
  const pathname = usePathname();
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return <HomePage />;
  if (clean === '/about') return <AboutPage />;
  if (clean === '/tiling-services') return <ServicesPage />;
  const serviceSlug = matchServiceSlug(clean);
  if (serviceSlug) return <ServiceDetailPage slug={serviceSlug} />;
  if (clean === '/projects') return <ProjectsPage />;
  if (clean === '/process') return <ProcessPage />;
  if (clean === '/faqs') return <FAQsPage />;
  if (clean === '/contact') return <ContactPage />;
  if (clean === '/privacy') return <PrivacyPage />;
  if (clean === '/terms') return <TermsPage />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="main-content">
        <Router />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
