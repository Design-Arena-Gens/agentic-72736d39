export default function ServicesPage() {
  const services = [
    {
      title: 'Discovery & concept',
      detail: 'We uncover your goals and craft a design direction with mood, palette, and spatial intent.'
    },
    {
      title: 'Design development',
      detail: 'Detailed drawings, materials, and FF&E selections that translate vision into a tangible plan.'
    },
    {
      title: 'Procurement & management',
      detail: 'We handle sourcing, ordering, and vendor coordination to keep projects on time and on budget.'
    },
    {
      title: 'Installation & styling',
      detail: 'White-glove installation and layered styling so your space feels like home from day one.'
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Services</h1>
        <p className="section-subtitle">End-to-end interior design tailored to your lifestyle and brand.</p>
        <div className="grid cols-3">
          {services.map((s) => (
            <article key={s.title} className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ margin: '0 0 .5rem' }}>{s.title}</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>{s.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
