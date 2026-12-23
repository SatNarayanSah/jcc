import type { Metadata } from 'next';
import { InquiryInbox } from '@/components/admin/inquiries';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Inquiries' };

export default async function InquiriesPage() {
  await requireAdmin();
  return <InquiryInbox />;
}
