import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { CopyLink } from '@/components/copy-link';
import { ArrowLeft } from '@/components/icons';
import { NoticeArticle } from '@/components/notices';
import { getNotice } from '@/lib/api';

// Shares one request between the metadata and the page.
const load = cache(getNotice);

export async function generateMetadata({ params }: PageProps<'/notices/[slug]'>): Promise<Metadata> {
  const notice = await load((await params).slug);
  if (!notice) return { title: 'Page not found' };
  return {
    title: notice.title,
    description: notice.summary,
    alternates: { canonical: `/notices/${notice.slug}` },
    openGraph: { type: 'article', title: notice.title, description: notice.summary, publishedTime: notice.publishedAt ?? undefined },
  };
}

export default async function Notice({ params }: PageProps<'/notices/[slug]'>) {
  const notice = await load((await params).slug);
  if (!notice) notFound();
  return (
    <div className="shell pt-3">
      <Link href="/notices" className="link inline-flex min-h-11 items-center gap-1"><ArrowLeft /> All notices</Link>
      <div className="mt-2 max-w-4xl"><NoticeArticle notice={notice} /></div>
      <div className="mt-6 border-t border-line pt-4"><CopyLink /></div>
    </div>
  );
}
