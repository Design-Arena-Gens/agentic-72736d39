import Image from 'next/image';

const projects = [
  {
    title: 'Marina Residence',
    image: 'photo-1519710164239-da123dc03ef4',
  },
  {
    title: 'SoHo Loft',
    image: 'photo-1493663284031-b7e3aefcae8e',
  },
  {
    title: 'Hillside Retreat',
    image: 'photo-1549187774-b4e9b0445b41',
  },
  {
    title: 'Modern Workspace',
    image: 'photo-1501045661006-fcebe0257c3f',
  },
  {
    title: 'Coastal Villa',
    image: 'photo-1505692952047-1a78307da8d0',
  },
  {
    title: 'Boutique Retail',
    image: 'photo-1505692794403-34d4982cdfaf',
  },
];

export default function PortfolioPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Portfolio</h1>
        <p className="section-subtitle">Selected work across residential and commercial projects.</p>
        <div className="grid cols-3">
          {projects.map((p) => (
            <article key={p.title} className="card" style={{ overflow: 'hidden' }}>
              <Image
                alt={p.title}
                src={`https://images.unsplash.com/${p.image}?w=1200&q=80&auto=format&fit=crop`}
                width={1200}
                height={900}
              />
              <div style={{ padding: '1rem' }}>
                <h3 style={{ margin: 0 }}>{p.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
