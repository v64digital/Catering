import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';

const eventCards = [
  {
    title: 'Weddings',
    path: '/weddings',
    icon: 'heart' as const,
    text: 'Thoughtful catering conversations for your celebration day.',
  },
  {
    title: 'Corporate',
    path: '/corporate',
    icon: 'briefcase' as const,
    text: 'Meetings, launches and office gatherings — discuss your needs.',
  },
  {
    title: 'Social events',
    path: '/social-events',
    icon: 'party' as const,
    text: 'Birthdays, gatherings and celebrations with care.',
  },
];

export function Home() {
  return (
    <>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="pink-dot" aria-hidden="true" />
              Premium catering
            </p>
            <h1>Food and hospitality for moments that matter</h1>
            <p className="hero-lead">
              OneLife Catering helps you plan menus and service for weddings, corporate occasions
              and social events. Share your date, guest count and preferences — we will discuss
              practical options together.
            </p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">
                Request a Quote
              </Button>
              <Button to="/catering" variant="secondary" size="lg">
                Explore Catering
              </Button>
            </div>
            <div className="hero-quick">
              <a href={business.phoneHref} className="quick-link">
                <Icon name="phone" size={18} decorative />
                {business.phoneDisplay}
              </a>
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="quick-link">
                <Icon name="whatsapp" size={18} decorative />
                {business.whatsappDisplay}
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="img-placeholder glass-strong" role="img" aria-label="Catering event photo">
              <img src="/images/hero-catering.jpg" alt="" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Event types</h2>
            <p className="text-muted">Discuss the occasion that fits your plans. Unconfirmed services stay unpublished.</p>
          </div>
          <div className="card-grid">
            {eventCards.map((c) => (
              <Link key={c.path} to={c.path} className="event-card glass">
                <div className="icon-wrap">
                  <Icon name={c.icon} size={22} decorative />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="card-link">
                  Learn more <Icon name="arrow-right" size={14} decorative />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="glass glass-strong about-preview">
            <h2>About OneLife</h2>
            <p>
              We focus on clear communication, careful planning and food that suits the occasion.
              Company story, team details and credentials appear once the owner supplies them.
            </p>
            <Button to="/about" variant="secondary" size="sm">
              Our story
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>How planning works</h2>
            <p className="text-muted">Proposed steps — subject to owner review.</p>
          </div>
          <ol className="process-steps">
            {['Share your event details', 'Discuss menus and preferences', 'Agree a practical plan', 'Confirm and prepare', 'Enjoy the day'].map(
              (step, i) => (
                <li key={i} className="glass">
                  <span className="step-num">{i + 1}</span>
                  <span>{step}</span>
                </li>
              )
            )}
          </ol>
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/process" variant="secondary">
              Full process
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Menus</h2>
          </div>
          <div className="empty-state glass">
            <Icon name="utensils" size={36} decorative />
            <p>Menu details and documents appear when the owner supplies them. Discuss options when you enquire.</p>
            <Button to="/menus" variant="ghost" size="sm">
              Menus page
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Gallery</h2>
          </div>
          <div className="empty-state glass">
            <Icon name="camera" size={36} decorative />
            <p>Event and food photography will appear here once real images are supplied.</p>
            <Button to="/gallery" variant="ghost" size="sm">
              Gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="final-cta glass-strong">
            <h2>Ready to talk about your event?</h2>
            <p>Request a quote or reach out by phone or WhatsApp. We will respond with clear next steps.</p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">
                Request a Quote
              </Button>
              <a href={business.phoneHref} className="btn btn-secondary btn-lg">
                <Icon name="phone" size={18} decorative />
                Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
