import type { Metadata } from 'next';
import './globals.css';
import { NavBar } from '../components/NavBar';
import { Footer } from '../components/Footer';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: 'Luxe Interiors ? Timeless Interior Design',
    template: '%s ? Luxe Interiors'
  },
  description: 'Premium residential and commercial interior design studio crafting timeless, functional spaces.',
  keywords: ['Interior Design', 'Architecture', 'Home Styling', 'Renovation', 'Commercial Design'],
  openGraph: {
    title: 'Luxe Interiors ? Timeless Interior Design',
    description: 'Premium residential and commercial interior design studio crafting timeless, functional spaces.',
    url: 'https://agentic-72736d39.vercel.app',
    siteName: 'Luxe Interiors',
    images: [
      { url: 'https://images.unsplash.com/photo-1505692952047-1a78307da8d0?w=1200&q=80&auto=format&fit=crop' }
    ],
    locale: 'en_US',
    type: 'website'
  },
  metadataBase: new URL('https://agentic-72736d39.vercel.app'),
  icons: {
    icon: '/favicon.svg'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <header className="navbar">
          <div className="container navbar-inner">
            <NavBar />
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <Footer />
          </div>
        </footer>
      </body>
    </html>
  );
}
