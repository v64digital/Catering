import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

const steps = [
  { title: 'Enquiry', text: 'Share event type, date, guest count and any key preferences.' },
  { title: 'Discovery', text: 'We clarify details and discuss practical catering approaches.' },
  { title: 'Menu discussion', text: 'Talk through menu ideas and dietary notes together.' },
  { title: 'Proposal', text: 'A clear proposal is shared once scope is understood (owner-defined process).' },
  { title: 'Confirmation', text: 'Agree next steps according to the owner’s confirmed policies.' },
  { title: 'Event day', text: 'Deliver the agreed plan with care.' },
];

export function Process() {
  return (
    <div className="page-process">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">How it works</p>
          <h1>Planning process</h1>
          <p className="lead">
            Proposed enquiry-to-event flow. Deposits, contracts, tastings and fulfilment details
            are marked for owner approval and not invented here.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <ol className="process-detail">
            {steps.map((s, i) => (
              <li key={i} className="glass">
                <span className="step-num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <h2>Start with a quote request</h2>
            <div className="hero-actions">
              <Button to="/request-quote" icon="quote">Request a Quote</Button>
              <a href={business.phoneHref} className="btn btn-secondary">
                <Icon name="phone" size={18} decorative />
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
