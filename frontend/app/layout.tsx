import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/api';
import { college } from '@/lib/college';
import './globals.css';

// Latin letters only (45 KB, served from this site). Nepali text uses the reader's own font, which saves a 250 KB download.
const anek = localFont({
  src: '../node_modules/@fontsource-variable/anek-devanagari/files/anek-devanagari-latin-wght-normal.woff2',
  weight: '100 800', variable: '--font-anek', display: 'swap',
  // The font leaves room for Devanagari marks, which makes Latin text sit high in buttons. These centre it.
  declarations: [{ prop: 'ascent-override', value: '95%' }, { prop: 'descent-override', value: '31%' }, { prop: 'line-gap-override', value: '0%' }],
});

// Headings: a modern sans made for an online learning platform (33 KB, Latin only).
const gabarito = localFont({
  src: '../node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2',
  weight: '400 900', variable: '--font-gabarito', display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: college.name, template: `%s | ${college.name}` },
  description: 'Compare bachelor’s courses, read college notices and ask about admission at Janakpur Community College.',
  openGraph: { siteName: college.name, type: 'website', locale: 'en' },
};
export const viewport: Viewport = { themeColor: '#0b4a2e' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${gabarito.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
