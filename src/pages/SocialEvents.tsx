import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function SocialEvents() {
  return (
    <div className="page-social">
      <section className="section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron-right" size={14} decorative />
            <Link to="/catering">Catering</Link>
            <Icon name="chevron-right" size={14} decorative />
            <span aria-current="page">Social events</span>
          </nav>
          <p className="hero-eyebrow">Social</p>
          <h1>Social events and celebrations</h1>
          <p className="lead">
            Birthdays, family gatherings and special occasions. Describe the celebration and we will
            talk through menu ideas. No invented packages.
          </p>
          <div className="hero-actions">
            <Button to="/request-quote" icon="quote">Request a Quote</Button>
            <a href={business.phoneHref} className="btn btn-secondary">
              <Icon name="phone" size={18} decorative /> Call
            </a>
          </div>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container content-narrow">
          <div className="img-placeholder" style={{ marginBottom: 'var(--space-8)' }} role="img" aria-label="Social celebration catering photo">
            <img src="/images/social-celebration.jpg" alt="" loading="lazy" />
          </div>
          <h2>Celebrate with care</h2>
          <p>
            Tell us about the host, guest count, dietary notes and the feel you want for the day.
            We respond with practical next steps — not fixed packages until the owner confirms them.
          </p>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <Button to="/request-quote" icon="quote">Request a Quote</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
