import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NoticeEditor } from '@/components/admin/notice-editor';
import { firstParam } from '@/lib/api';
import { requireAdmin, staffRead } from '@/lib/session';
import type { AdminNoticeDetail } from '@/lib/types';

export const metadata: Metadata = { title: 'Edit notice' };

export default async function EditNoticePage({ params, searchParams }: PageProps<'/admin/notices/[id]'>) {
  await requireAdmin();
  const notice = await staffRead<AdminNoticeDetail>(`/admin/notices/${encodeURIComponent((await params).id)}`);
  if (!notice) notFound();
  const saved = firstParam((await searchParams).saved);
  const message = saved === 'published' ? 'Published. It is live on the website.' : saved === 'draft' ? 'Draft saved.' : '';
  return <NoticeEditor key={notice.id} initial={notice} justCreated={message} />;
}
