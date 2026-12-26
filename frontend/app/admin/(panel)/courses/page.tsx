import type { Metadata } from 'next';
import { WebsiteEditor } from '@/components/admin/website/editor';
import { requireAdmin, staffRead } from '@/lib/session';
import type { ContentSection } from '@/lib/types';

export const metadata: Metadata = { title: 'Courses' };

/** The website editor, kept to the courses page: add, change, reorder and delete courses. */
export default async function CoursesPage() {
  await requireAdmin();
  const sections = await staffRead<ContentSection[]>('/admin/content');
  if (!sections) throw new Error('Website content unavailable');
  return <WebsiteEditor title="Courses" sections={sections} initialPage="courses" only />;
}
