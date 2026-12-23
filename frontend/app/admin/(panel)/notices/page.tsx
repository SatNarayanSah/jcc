import type { Metadata } from 'next';
import { NoticeList } from '@/components/admin/notices';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Notices' };

export default async function NoticesPage() {
  await requireAdmin();
  return <NoticeList />;
}
