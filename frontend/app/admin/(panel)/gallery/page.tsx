import type { Metadata } from 'next';
import { GalleryManager } from '@/components/admin/gallery';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Gallery' };

export default async function GalleryPage() {
  await requireAdmin();
  return <GalleryManager />;
}
