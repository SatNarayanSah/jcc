import type { MetadataRoute } from 'next';
import { getNotices, orNull, siteUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const entries: MetadataRoute.Sitemap = ['', '/courses', '/notices', '/gallery', '/admissions', '/about', '/faq', '/contact']
    .map((path) => ({ url: `${base}${path || '/'}` }));
  for (let page = 1; page <= 40; page += 1) {
    const result = await orNull(getNotices({ page, pageSize: 50 }));
    for (const notice of result?.items ?? []) {
      entries.push({ url: `${base}/notices/${notice.slug}`, lastModified: notice.publishedAt ?? undefined });
    }
    if (!result || page * result.pageSize >= result.total) break;
  }
  return entries;
}
