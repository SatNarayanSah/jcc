import type { Metadata } from 'next';
import { InquiryView } from '@/components/admin/inquiries';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Inquiry' };

export default async function InquiryPage({ params }: PageProps<'/admin/inquiries/[id]'>) {
  await requireAdmin();
  return <InquiryView id={encodeURIComponent((await params).id)} />;
}
