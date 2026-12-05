import type { Metadata, Viewport } from 'next';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { unbounded, eUkraine } from '@/config/fonts';
import { SITE } from '@/config/site';
import { copy } from '@/content/copy';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    title: copy.meta.ogTitle,
    description: copy.meta.description,
  },
  twitter: { card: 'summary', title: copy.meta.ogTitle, description: copy.meta.description },
};

export const viewport: Viewport = {
  themeColor: '#f9f900',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE.language} className={`${eUkraine.variable} ${unbounded.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
