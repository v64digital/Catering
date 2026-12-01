import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function Gallery() {
  return (
    <section className="section">
      <div className="container">
        <p className="hero-eyebrow">Gallery</p>
        <h1>Event gallery</h1>
        <p className="lead">
          Real food and event photography will appear here once the owner supplies images.
          No competitor photos or invented event claims.
        </p>
        <div className="empty-state glass" style={{ marginTop: 'var(--space-8)' }}>
          <Icon name="camera" size={40} decorative />
          <h2>Coming soon</h2>
          <p>Gallery grid and optional lightbox are ready for authentic images.</p>
          <Button to="/request-quote" variant="secondary">Request a Quote</Button>
        </div>
      </div>
    </section>
  );
}
