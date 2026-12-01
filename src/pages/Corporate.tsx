import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Corporate() {
  return (
    <div className="page-corporate">
      <section className="section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron-right" size={14} decorative />
            <Link to="/catering">Catering</Link>
            <Icon name="chevron-right" size={14} decorative />
            <span aria-current="page">Corporate</span>
          </nav>
          <p className="hero-eyebrow">Corporate</p>
          <h1>Corporate and workplace events</h1>
          <p className="lead">
            Meetings, launches, office gatherings and celebrations. Tell us the format and we will
            discuss what is practical. No invented client lists or capacity claims.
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
          <div className="img-placeholder" style={{ marginBottom: 'var(--space-8)' }} role="img" aria-label="Corporate catering photo">
            <img src="/images/corporate-catering.png" alt="" loading="lazy" />
          </div>
          <h2>Typical conversation points</h2>
          <ul className="simple-list">
            <li>Meeting lunches and all-day sessions</li>
            <li>Product launches and client hospitality</li>
            <li>Team celebrations and seasonal gatherings</li>
            <li>Dietary notes and timing constraints</li>
          </ul>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <h2>Share your event brief</h2>
            <Button to="/request-quote" icon="quote">Request a Quote</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
