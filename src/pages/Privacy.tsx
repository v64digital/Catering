import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Privacy() {
  return (
    <section className="section">
      <div className="container content-narrow">
        <h1>Privacy policy</h1>
        <p className="badge badge-warn" style={{ marginBottom: 'var(--space-6)' }}>
          Template — for owner / legal review
        </p>
        <p>
          This is a placeholder privacy template for {business.name}. It must be reviewed and completed
          by the business owner or legal adviser before public reliance.
        </p>
        <h2>What we collect</h2>
        <p>
          When you contact us by phone, WhatsApp or the quote form, you provide the information you
          choose to share. This website does not currently transmit form data to a server; handoff is
          via your device (call or WhatsApp).
        </p>
        <h2>How we use it</h2>
        <p>Contact details are used only to respond to your enquiry unless you agree otherwise.</p>
        <h2>Third parties</h2>
        <p>WhatsApp and phone carriers process communications under their own policies.</p>
        <h2>Updates</h2>
        <p>This template will be updated when the owner finalises the policy.</p>
        <p style={{ marginTop: 'var(--space-8)' }}>
          <Link to="/">Return home</Link>
        </p>
      </div>
    </section>
  );
}
