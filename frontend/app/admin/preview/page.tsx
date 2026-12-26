import type { Metadata } from 'next';
import { PreviewPage } from '@/components/admin/website/preview-page';
import { getGallery, getNotices, orNull } from '@/lib/api';
import { requireAdmin } from '@/lib/session';

export const metadata: Metadata = { title: 'Preview' };

/** Shown in a frame by the website editor, which sends it the words and pictures to draw. */
export default async function Preview() {
  await requireAdmin();
  const [notices, gallery] = await Promise.all([orNull(getNotices({ pageSize: 4 })), orNull(getGallery(1, 6))]);
  return <PreviewPage notices={notices} gallery={gallery} />;
}
