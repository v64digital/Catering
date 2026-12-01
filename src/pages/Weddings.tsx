import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Weddings() {
  return (
    <div className="page-weddings">
      <section className="section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron-right" size={14} decorative />
            <Link to="/catering">Catering</Link>
            <Icon name="chevron-right" size={14} decorative />
            <span aria-current="page">Weddings</span>
          </nav>
          <p className="hero-eyebrow">Weddings</p>
          <h1>Wedding catering conversations</h1>
          <p className="lead">
            Share your date, venue context, guest count and preferences. We discuss menu styles
            and practical options — no invented packages or prices.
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
          <div className="img-placeholder" style={{ marginBottom: 'var(--space-8)' }} role="img" aria-label="Wedding catering photo">
            <img src="/images/wedding-catering.jpg" alt="" loading="lazy" />
          </div>
          <h2>What we can discuss</h2>
          <ul className="simple-list">
            <li>Buffet, plated or family-style approaches as conversation options</li>
            <li>Guest count and dietary notes</li>
            <li>Timing around the ceremony and reception</li>
            <li>Menu customisation where practical</li>
          </ul>
          <p className="form-hint" style={{ marginTop: 'var(--space-4)' }}>
            Final packages, tastings and guarantees are confirmed only when the owner supplies policy details.
          </p>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <h2>Start with your date and guest count</h2>
            <Button to="/request-quote" icon="quote">Request a Quote</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
