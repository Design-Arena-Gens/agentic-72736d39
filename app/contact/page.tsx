import ContactForm from '../../components/ContactForm';

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Book a consultation</h1>
        <p className="section-subtitle">Tell us about your project. We typically reply within one business day.</p>
        <div className="card" style={{ padding: '1.25rem' }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
