import type { Metadata } from 'next';
import { HomeView } from '@/components/views/home-view';
import { getGallery, getNotices, orNull } from '@/lib/api';
import { requireSite } from '@/lib/content';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const [site, notices, gallery] = await Promise.all([requireSite(), orNull(getNotices({ pageSize: 4 })), orNull(getGallery(1, 6))]);
  return <HomeView site={site} notices={notices} gallery={gallery} />;
}
