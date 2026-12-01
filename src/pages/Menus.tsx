import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function Menus() {
  return (
    <section className="section">
      <div className="container">
        <p className="hero-eyebrow">Menus</p>
        <h1>Menus</h1>
        <p className="lead">
          Menu documents and category details appear when the owner supplies them. Until then,
          discuss options when you enquire.
        </p>
        <div className="empty-state glass" style={{ marginTop: 'var(--space-8)' }}>
          <Icon name="utensils" size={40} decorative />
          <h2>Menus are being prepared</h2>
          <p>
            No dishes, prices or allergen guarantees are published without verified content.
            Critical allergies must be discussed directly with OneLife.
          </p>
          <Button to="/request-quote" variant="secondary">
            Discuss menu options
          </Button>
        </div>
      </div>
    </section>
  );
}
