import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

export function Contact() {
  return (
    <div className="page-contact">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">Get in touch</p>
          <h1>Contact OneLife Catering</h1>
          <p className="lead">
            Reach us by phone or WhatsApp. Additional channels appear once the owner confirms them.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="contact-grid">
            <a href={business.phoneHref} className="contact-card glass">
              <Icon name="phone" size={28} decorative />
              <h2>Call</h2>
              <p>{business.phoneDisplay}</p>
            </a>
            <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-card glass">
              <Icon name="whatsapp" size={28} decorative />
              <h2>WhatsApp</h2>
              <p>{business.whatsappDisplay}</p>
            </a>
            <a href={`mailto:${business.email}`} className="contact-card glass">
              <Icon name="mail" size={28} decorative />
              <h2>Email</h2>
              <p>{business.email}</p>
            </a>
            <div className="contact-card glass">
              <Icon name="quote" size={28} decorative />
              <h2>Request a Quote</h2>
              <p>Structured multi-step enquiry form.</p>
              <Button to="/request-quote" size="sm" style={{ marginTop: 'var(--space-3)' }}>
                Open form
              </Button>
            </div>
          </div>
          <div className="glass" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
            <h3>Additional details pending</h3>
            <ul className="simple-list">
              <li>Business email — not yet configured</li>
              <li>Physical address / map — not yet configured</li>
              <li>Opening hours — not yet confirmed</li>
              <li>Social profiles — not yet confirmed</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
