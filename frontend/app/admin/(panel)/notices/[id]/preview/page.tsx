import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BackLink } from '@/components/admin/ui';
import { NoticeArticle } from '@/components/notices';
import { requireAdmin, staffRead } from '@/lib/session';
import type { AdminNoticeDetail } from '@/lib/types';

export const metadata: Metadata = { title: 'Preview notice' };

export default async function PreviewPage({ params }: PageProps<'/admin/notices/[id]/preview'>) {
  await requireAdmin();
  const notice = await staffRead<AdminNoticeDetail>(`/admin/notices/${encodeURIComponent((await params).id)}`);
  if (!notice) notFound();
  return (
    <>
      <BackLink href={`/admin/notices/${notice.id}`}>Back to editing</BackLink>
      <p className="mb-4 rounded-lg border border-forest bg-leaf p-3">
        {notice.status === 'published' ? 'This is how the notice looks on the website.' : 'Preview only. Visitors cannot see this notice.'}
      </p>
      <NoticeArticle notice={notice} />
    </>
  );
}
