import type { Metadata, Viewport } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://groundgameops.com'),
  title: { default: 'GroundGame, Political Operations for Labor', template: '%s | GroundGame' },
  openGraph: {
    type: 'website',
    siteName: 'GroundGame',
    title: 'GroundGame, Political Operations for Labor',
    description: 'Legislative engagement, PAC administration, candidate pipeline and volunteer coordination in one place.',
  },
  twitter: { card: 'summary' },
  description:
    'The political operations platform built for labor unions. Legislative engagement, PAC administration, candidate pipeline, and volunteer coordination, in one place.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'GroundGame',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-text font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-brand focus:rounded-md focus:shadow-md"
        >
          Skip to main content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
