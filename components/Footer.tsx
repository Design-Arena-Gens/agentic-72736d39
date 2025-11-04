export function Footer() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        ? {new Date().getFullYear()} Luxe Interiors ? All rights reserved
      </div>
      <div style={{ display: 'flex', gap: '.75rem' }}>
        <a href="/portfolio">Portfolio</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
      </div>
    </div>
  );
}
