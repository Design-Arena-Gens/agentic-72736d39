"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="container navbar-inner" aria-label="Main">
      <div className="nav-brand">Luxe Interiors</div>
      <div className="nav-links">
        {links.map((l) => (
          <Link
            key={l.href}
            className="nav-link"
            href={l.href}
            style={{
              padding: '.5rem .75rem',
              borderRadius: 8,
              background: pathname === l.href ? 'rgba(124,58,237,.1)' : 'transparent',
              color: pathname === l.href ? 'var(--brand)' : 'inherit',
              textDecoration: 'none',
              fontWeight: pathname === l.href ? 700 : 500
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
