import { Button } from '../components/ui/Button';

const faqs = [
  {
    q: 'How do I request a quote?',
    a: 'Use the Request a Quote form, call the listed number, or message via WhatsApp. Include event type, approximate date and guest count where possible.',
  },
  {
    q: 'Can you accommodate dietary needs and allergies?',
    a: 'Discuss critical allergies and dietary requirements directly with OneLife. We do not publish allergen-free or no-cross-contact guarantees without verified procedures.',
  },
  {
    q: 'What information helps most in the first conversation?',
    a: 'Event type, date or preferred window, approximate guest count, venue or location notes, and any menu preferences or constraints.',
  },
  {
    q: 'Do you publish fixed prices or packages?',
    a: 'Pricing and packages are confirmed by the owner. This site does not invent minimum spends, deposits or cancellation terms.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'Service areas will be listed once the owner confirms them. Please ask when you get in touch.',
  },
  {
    q: 'What is the typical lead time?',
    a: 'Lead time depends on the event and availability. Share your date early so we can discuss what is practical.',
  },
];

export function FAQs() {
  return (
    <div className="page-faqs">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">Help</p>
          <h1>Frequently asked questions</h1>
          <p className="lead">Honest answers based on confirmed information only. Policies appear when the owner supplies them.</p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container content-narrow">
          <div className="accordion">
            {faqs.map((faq, i) => (
              <details key={i} className="accordion-item">
                <summary className="accordion-trigger">{faq.q}</summary>
                <div className="accordion-panel">{faq.a}</div>
              </details>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-10)', textAlign: 'center' }}>
            <Button to="/contact" variant="secondary">Contact us</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
