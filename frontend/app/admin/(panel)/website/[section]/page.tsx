import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentEditor } from '@/components/admin/content-editor';
import { requireAdmin, staffRead } from '@/lib/session';
import type { ContentSection } from '@/lib/types';

export const metadata: Metadata = { title: 'Edit website' };

export default async function WebsiteSectionPage({ params }: PageProps<'/admin/website/[section]'>) {
  await requireAdmin();
  const section = await staffRead<ContentSection>(`/admin/content/${encodeURIComponent((await params).section)}`);
  if (!section) notFound();
  return <ContentEditor initial={section} />;
}
