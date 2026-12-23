import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/api';
import { college } from '@/lib/college';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: college.name, template: `%s | ${college.name}` },
  description: 'Compare bachelor’s courses, read college notices and ask about admission at Janakpur Community College.',
  openGraph: { siteName: college.name, type: 'website', locale: 'en' },
};
export const viewport: Viewport = { themeColor: '#15372a' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
