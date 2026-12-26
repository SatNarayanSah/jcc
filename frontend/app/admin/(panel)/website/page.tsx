import type { Metadata } from 'next';
import { WebsiteEditor } from '@/components/admin/website/editor';
import { firstParam } from '@/lib/api';
import { requireAdmin, staffRead } from '@/lib/session';
import type { ContentSection } from '@/lib/types';
import { PAGES } from '@/lib/website-parts';

export const metadata: Metadata = { title: 'Website' };

export default async function WebsitePage({ searchParams }: PageProps<'/admin/website'>) {
  await requireAdmin();
  const [sections, { page }] = await Promise.all([staffRead<ContentSection[]>('/admin/content'), searchParams]);
  if (!sections) throw new Error('Website content unavailable');
  return <WebsiteEditor title="Website" sections={sections} initialPage={PAGES.find(({ id }) => id === firstParam(page))?.id} />;
}
