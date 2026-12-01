import { useState, type FormEvent } from 'react';
import { hasEmail, getMailtoHref, siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';

type FormState = {
  name: string;
  email: string;
  telephone: string;
  postcode: string;
  projectType: string;
  sector: string;
  timing: string;
  description: string;
  preferredContact: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: '',
  email: '',
  telephone: '',
  postcode: '',
  projectType: '',
  sector: '',
  timing: '',
  description: '',
  preferredContact: '',
  consent: false,
};

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const emailConfigured = hasEmail();

  const update = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) {
      e.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim()) e.description = 'Please describe your project.';
    if (!form.consent) e.consent = 'Please confirm you agree to the privacy notice.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    if (!emailConfigured) return;

    const subject = `Tiling enquiry from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.telephone ? `Telephone: ${form.telephone}` : null,
      form.postcode ? `Postcode / location: ${form.postcode}` : null,
      form.projectType ? `Project type: ${form.projectType}` : null,
      form.sector ? `Domestic / commercial: ${form.sector}` : null,
      form.timing ? `Approximate timing: ${form.timing}` : null,
      form.preferredContact ? `Preferred contact: ${form.preferredContact}` : null,
      '',
      'Project description:',
      form.description,
    ]
      .filter(Boolean)
      .join('\n');

    const href = getMailtoHref(subject, body);
    if (href) {
      window.location.href = href;
      setSubmitted(true);
    }
  };

  if (!emailConfigured) {
    return (
      <div className="form-note">
        <p style={{ margin: 0 }}>
          The enquiry form will become active once a contact email address is configured in the site
          settings. Until then, please use any other contact method shown on this page.
        </p>
        
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p style={{ margin: 0 }}>
          Your email app should open with your enquiry ready. Please send it from there to complete
          your message.
        </p>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ marginTop: '1rem' }}
          onClick={() => {
            setSubmitted(false);
            setForm(initial);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="qf-name">Full name *</label>
        <input
          id="qf-name"
          className={`form-input ${errors.name ? 'is-invalid' : ''}`}
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          required
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="qf-email">Email address *</label>
        <input
          id="qf-email"
          className={`form-input ${errors.email ? 'is-invalid' : ''}`}
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          required
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="qf-tel">Telephone (optional)</label>
        <input
          id="qf-tel"
          className="form-input"
          type="tel"
          autoComplete="tel"
          value={form.telephone}
          onChange={(e) => update('telephone', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="qf-postcode">Postcode / project location (optional)</label>
        <input
          id="qf-postcode"
          className="form-input"
          type="text"
          autoComplete="postal-code"
          value={form.postcode}
          onChange={(e) => update('postcode', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="qf-type">Project type</label>
        <select
          id="qf-type"
          className="form-select"
          value={form.projectType}
          onChange={(e) => update('projectType', e.target.value)}
        >
          <option value="">Select a category</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other / not sure">Other / not sure</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="qf-sector">Domestic or commercial</label>
        <select
          id="qf-sector"
          className="form-select"
          value={form.sector}
          onChange={(e) => update('sector', e.target.value)}
        >
          <option value="">Select</option>
          <option value="Domestic">Domestic</option>
          <option value="Commercial">Commercial</option>
          <option value="Not sure">Not sure</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="qf-timing">Approximate project timing (optional)</label>
        <select
          id="qf-timing"
          className="form-select"
          value={form.timing}
          onChange={(e) => update('timing', e.target.value)}
        >
          <option value="">Select</option>
          <option value="As soon as possible">As soon as possible</option>
          <option value="Within 1–3 months">Within 1–3 months</option>
          <option value="Within 3–6 months">Within 3–6 months</option>
          <option value="Planning ahead">Planning ahead</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="qf-desc">Project description *</label>
        <textarea
          id="qf-desc"
          className={`form-textarea ${errors.description ? 'is-invalid' : ''}`}
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="Describe the rooms or areas, approximate sizes, tile preferences if known, and any other useful details."
          required
        />
        {errors.description && <p className="error">{errors.description}</p>}
        <p className="hint">Photographs or plans can be attached when your email app opens.</p>
      </div>

      <div className="form-group">
        <label htmlFor="qf-pref">Preferred contact method (optional)</label>
        <select
          id="qf-pref"
          className="form-select"
          value={form.preferredContact}
          onChange={(e) => update('preferredContact', e.target.value)}
        >
          <option value="">No preference</option>
          <option value="Email">Email</option>
          <option value="Telephone">Telephone</option>
          <option value="WhatsApp">WhatsApp</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-checkbox">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
          />
          <span>
            I understand that my details will be used to respond to this enquiry. See the{' '}
            <a href="/privacy" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/privacy'); window.dispatchEvent(new PopStateEvent('popstate')); }}>
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && <p className="error">{errors.consent}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          Open email to send enquiry
        </button>
      </div>
      <p className="hint" style={{ marginTop: '1rem' }}>
        Submitting opens your email application with a pre-filled message to {siteConfig.email}. You
        must send the message yourself. No data is stored on this website.
      </p>
    </form>
  );
}
