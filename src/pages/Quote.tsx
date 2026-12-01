import { useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

type Step = 1 | 2 | 3 | 4;

interface FormData {
  eventType: string;
  date: string;
  venue: string;
  guestCount: string;
  format: string;
  menuNotes: string;
  dietary: string;
  name: string;
  phone: string;
  email: string;
  preferredContact: string;
  consent: boolean;
}

const initial: FormData = {
  eventType: '',
  date: '',
  venue: '',
  guestCount: '',
  format: '',
  menuNotes: '',
  dietary: '',
  name: '',
  phone: '',
  email: '',
  preferredContact: 'phone',
  consent: false,
};

export function Quote() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [ready, setReady] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) => {
    setData((d) => ({ ...d, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (s: Step): boolean => {
    const next: typeof errors = {};
    if (s === 1 && !data.eventType.trim()) next.eventType = 'Please select or describe the event type.';
    if (s === 3) {
      if (!data.name.trim()) next.name = 'Name is required.';
      if (!data.phone.trim()) next.phone = 'Phone is required.';
      if (!data.consent) next.consent = 'Please confirm you are happy to be contacted.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    if (step < 4) setStep((step + 1) as Step);
  };
  const back = () => {
    if (step > 1) setStep((step - 1) as Step);
  };

  const handleReview = (e: FormEvent) => {
    e.preventDefault();
    if (!validate(3)) return;
    setStep(4);
    setReady(true);
  };

  const lines = [
    `Quote enquiry — ${business.name}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Preferred contact: ${data.preferredContact}`,
    `Event type: ${data.eventType}`,
    data.date ? `Date: ${data.date}` : null,
    data.venue ? `Venue/location: ${data.venue}` : null,
    data.guestCount ? `Guest count: ${data.guestCount}` : null,
    data.format ? `Format: ${data.format}` : null,
    data.menuNotes ? `Menu notes: ${data.menuNotes}` : null,
    data.dietary ? `Dietary/allergy notes: ${data.dietary}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `${business.whatsappHref}?text=${encodeURIComponent(lines)}`;

  return (
    <div className="page-quote">
      <section className="section">
        <div className="container content-narrow">
          <p className="hero-eyebrow">Enquiry</p>
          <h1>Request a quote</h1>
          <p className="lead">
            Multi-step form. Details stay on this device until you choose how to send them.
            No automatic submission.
          </p>

          <div className="quote-progress" aria-label={`Step ${step} of 4`}>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={`prog-dot ${n <= step ? 'active' : ''}`} />
            ))}
          </div>

          {step === 1 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>1. Event basics</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="eventType">Event type *</label>
                <select
                  id="eventType"
                  className="form-select"
                  value={data.eventType}
                  onChange={(e) => update('eventType', e.target.value)}
                >
                  <option value="">Select…</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Social">Social event</option>
                  <option value="Other">Other</option>
                </select>
                {errors.eventType && <p className="form-error">{errors.eventType}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="date">Preferred date (optional)</label>
                <input id="date" type="date" className="form-input" value={data.date} onChange={(e) => update('date', e.target.value)} />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="venue">Venue / location notes (optional)</label>
                <input id="venue" className="form-input" value={data.venue} onChange={(e) => update('venue', e.target.value)} placeholder="City, venue name or free text" />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="guests">Approximate guest count (optional)</label>
                <input id="guests" className="form-input" value={data.guestCount} onChange={(e) => update('guestCount', e.target.value)} placeholder="e.g. 40–60" />
              </div>
              <Button onClick={next}>Continue</Button>
            </div>
          )}

          {step === 2 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>2. Catering needs</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="format">Preferred format (optional)</label>
                <select id="format" className="form-select" value={data.format} onChange={(e) => update('format', e.target.value)}>
                  <option value="">Not sure yet</option>
                  <option value="Buffet">Buffet</option>
                  <option value="Plated">Plated</option>
                  <option value="Family-style">Family-style</option>
                  <option value="Canapés / light">Canapés / light</option>
                  <option value="Other">Other / discuss</option>
                </select>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="menuNotes">Menu notes</label>
                <textarea id="menuNotes" className="form-textarea" value={data.menuNotes} onChange={(e) => update('menuNotes', e.target.value)} placeholder="Any style preferences or ideas" />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="dietary">Dietary / allergy notes</label>
                <textarea id="dietary" className="form-textarea" value={data.dietary} onChange={(e) => update('dietary', e.target.value)} placeholder="List known requirements. Critical allergies must be discussed directly." />
                <p className="form-hint">We do not imply allergen-free or no cross-contact without verified procedures.</p>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="secondary" onClick={back}>Back</Button>
                <Button onClick={next}>Continue</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form className="glass" style={{ padding: 'var(--space-6)' }} onSubmit={handleReview}>
              <h2>3. Your details</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="name">Name *</label>
                <input id="name" className="form-input" value={data.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="phone">Phone *</label>
                <input id="phone" type="tel" className="form-input" value={data.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" required />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="email">Email (optional)</label>
                <input id="email" type="email" className="form-input" value={data.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="preferred">Preferred contact method</label>
                <select id="preferred" className="form-select" value={data.preferredContact} onChange={(e) => update('preferredContact', e.target.value)}>
                  <option value="phone">Phone</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </div>
              <div className="form-field">
                <label style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                  <input type="checkbox" checked={data.consent} onChange={(e) => update('consent', e.target.checked)} />
                  <span>I am happy to be contacted about this enquiry using the details provided.</span>
                </label>
                {errors.consent && <p className="form-error">{errors.consent}</p>}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button type="button" variant="secondary" onClick={back}>Back</Button>
                <Button type="submit">Review</Button>
              </div>
            </form>
          )}

          {step === 4 && ready && (
            <div className="glass glass-strong" style={{ padding: 'var(--space-6)' }}>
              <h2>4. Review & send</h2>
              <p>
                This site does not store or automatically submit your enquiry. Choose how to send the details:
              </p>
              <pre
                className="quote-summary"
                style={{
                  background: 'rgba(74, 16, 45, 0.06)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-sm)',
                  whiteSpace: 'pre-wrap',
                  margin: 'var(--space-5) 0',
                }}
              >
                {lines}
              </pre>
              <div className="hero-actions" style={{ flexWrap: 'wrap' }}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Icon name="whatsapp" size={18} decorative />
                  Send via WhatsApp
                </a>
                <a href={business.phoneHref} className="btn btn-secondary">
                  <Icon name="phone" size={18} decorative />
                  Call {business.phoneDisplay}
                </a>
                <Button variant="ghost" onClick={() => setStep(3)}>
                  Edit details
                </Button>
              </div>
              <p className="form-hint" style={{ marginTop: 'var(--space-5)' }}>
                Opening WhatsApp hands the message to you. You must press Send. No backend delivery is claimed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
