import { Link } from '../components/ui/Link';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';

const categories = [
  { title: 'Weddings', path: '/weddings', icon: 'heart' as const, text: 'Celebration catering discussions tailored to your day.' },
  { title: 'Corporate', path: '/corporate', icon: 'briefcase' as const, text: 'Meetings, launches and office events.' },
  { title: 'Social events', path: '/social-events', icon: 'party' as const, text: 'Gatherings, birthdays and special occasions.' },
];

export function Catering() {
  return (
    <div className="page-catering">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">What we offer</p>
          <h1>Catering for your occasion</h1>
          <p className="lead">
            Explore event categories and start a conversation about menus, guest count and timing.
            Unconfirmed offerings remain unpublished until the owner confirms them.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="card-grid">
            {categories.map((c) => (
              <Link key={c.path} to={c.path} className="event-card glass">
                <div className="icon-wrap">
                  <Icon name={c.icon} size={22} decorative />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="card-link">
                  Details <Icon name="arrow-right" size={14} decorative />
                </span>
              </Link>
            ))}
          </div>
          <div className="glass" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-10)' }}>
            <h3>Planning notes</h3>
            <p className="text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              Staffing, delivery, rentals and venue coverage are confirmed case by case. Share your
              requirements when you request a quote so we can discuss what is practical.
            </p>
            <Button to="/request-quote" variant="secondary" size="sm">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
