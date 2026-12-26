import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/api';
import { getSite } from '@/lib/content';
import './globals.css';

// Served from this site, Latin only. Nepali text uses the reader's own font.
const roboto = localFont({
  src: '../node_modules/@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2',
  weight: '100 900', variable: '--font-roboto', display: 'swap',
});
const yantramanav = localFont({
  src: [
    { path: '../node_modules/@fontsource/yantramanav/files/yantramanav-latin-700-normal.woff2', weight: '700' },
    { path: '../node_modules/@fontsource/yantramanav/files/yantramanav-latin-900-normal.woff2', weight: '900' },
  ],
  variable: '--font-yantramanav', display: 'swap',
});

// Every page reads its words and pictures from the API, so nothing is fixed when the site is built.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const base = { metadataBase: new URL(siteUrl()) };
  const college = (await getSite())?.college;
  if (!college) return base;
  return {
    ...base,
    title: { default: college.name, template: `%s | ${college.name}` },
    description: college.searchDescription,
    openGraph: { siteName: college.name, type: 'website', locale: 'en' },
    ...(college.logo && { icons: { icon: college.logo.thumbnailUrl, apple: college.logo.thumbnailUrl } }),
  };
}
export const viewport: Viewport = { themeColor: '#004e24' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${yantramanav.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
