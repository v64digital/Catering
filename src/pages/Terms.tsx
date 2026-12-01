import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Terms() {
  return (
    <section className="section">
      <div className="container content-narrow">
        <h1>Terms of use</h1>
        <p className="badge badge-warn" style={{ marginBottom: 'var(--space-6)' }}>
          Template — for owner / legal review
        </p>
        <p>
          Placeholder website terms for {business.name}. Review and complete with your legal adviser.
          No jurisdiction is assumed.
        </p>
        <h2>Website purpose</h2>
        <p>
          This site provides information about catering services and a way to request contact. It does
          not form a contract for services. Agreements are made separately.
        </p>
        <h2>Accuracy</h2>
        <p>
          Content is provided in good faith. Service availability and policies are only shown when confirmed.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be raised via the published phone or WhatsApp number.
        </p>
        <p style={{ marginTop: 'var(--space-8)' }}>
          <Link to="/">Return home</Link>
        </p>
      </div>
    </section>
  );
}
