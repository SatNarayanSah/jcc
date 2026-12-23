import type { Metadata } from 'next';
import { NoticeEditor } from '@/components/admin/notice-editor';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Write a notice' };

export default async function NewNoticePage() {
  await requireAdmin();
  return <NoticeEditor initial={null} />;
}
