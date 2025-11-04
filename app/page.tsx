import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div>
          <h1>Elevated interiors, designed for how you live</h1>
          <p>
            We are a full-service interior design studio crafting elegant, functional spaces for discerning
            homeowners and forward-thinking brands. From concept to completion, we manage every detail.
          </p>
          <div style={{ display: 'flex', gap: '.75rem' }}>
            <Link className="btn" href="/portfolio">View portfolio</Link>
            <Link className="btn ghost" href="/contact">Book a consultation</Link>
          </div>
          <div className="kpis" style={{ marginTop: '2rem' }}>
            <div className="kpi card"><strong>150+</strong><span>Completed projects</span></div>
            <div className="kpi card"><strong>12yr</strong><span>Design expertise</span></div>
            <div className="kpi card"><strong>98%</strong><span>Client satisfaction</span></div>
            <div className="kpi card"><strong>24</strong><span>Awards & features</span></div>
          </div>
        </div>
        <div>
          <Image
            src="https://images.unsplash.com/photo-1505692794403-34d4982cdfaf?w=1200&q=80&auto=format&fit=crop"
            alt="Modern living room"
            width={800}
            height={600}
            priority
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Signature services</h2>
          <p className="section-subtitle">From turnkey renovations to interior styling, our team brings clarity and craft to every project.</p>
          <div className="grid cols-3">
            {[
              {
                title: 'Full-service design',
                text: 'Holistic concepting, sourcing, and project management from start to finish.'
              },
              {
                title: 'Renovations & remodels',
                text: 'Space planning, materials, and builder collaboration for seamless outcomes.'
              },
              {
                title: 'Furnishing & styling',
                text: 'Curated selections, custom pieces, and layered styling for lived-in luxury.'
              }
            ].map((s) => (
              <article key={s.title} className="card" style={{ padding: '1.25rem' }}>
                <h3 style={{ margin: '0 0 .5rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <h2 className="section-title">Featured projects</h2>
          <p className="section-subtitle">A selection of recent work across residential and commercial spaces.</p>
          <div className="grid cols-3">
            {[
              'photo-1505692952047-1a78307da8d0',
              'photo-1505692794403-34d4982cdfaf',
              'photo-1493663284031-b7e3aefcae8e',
              'photo-1519710164239-da123dc03ef4',
              'photo-1549187774-b4e9b0445b41',
              'photo-1501045661006-fcebe0257c3f'
            ].map((id) => (
              <div key={id} className="card">
                <Image
                  alt="Interior project"
                  src={`https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`}
                  width={1200}
                  height={900}
                />
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <Link className="btn" href="/portfolio">Explore full portfolio</Link>
          </div>
        </div>
      </section>
    </>
  );
}
