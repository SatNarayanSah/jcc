import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { CopyLink } from '@/components/copy-link';
import { ArrowLeft } from '@/components/icons';
import { NoticeArticle, NoticeRows } from '@/components/notices';
import { PageHead } from '@/components/site-shell';
import { getNotice, getNotices, orNull } from '@/lib/api';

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
  const others = (await orNull(getNotices({ pageSize: 5 })))?.items.filter(({ id }) => id !== notice.id).slice(0, 4) ?? [];
  return (
    <>
      <PageHead plain title="Notice" parent="notices" />
      <div className="shell grid items-start gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8 lg:py-9">
        <div className="min-w-0 bg-white p-4 shadow-soft leaf-[2.75rem] sm:p-7">
          <NoticeArticle notice={notice} />
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <CopyLink /><Link href="/notices" className="btn btn-secondary"><ArrowLeft /> All notices</Link>
          </div>
        </div>
        {others.length > 0 && (
          <aside aria-labelledby="others">
            <h2 id="others" className="mb-3 text-title font-black">More <em>notices</em></h2>
            <NoticeRows notices={others} />
          </aside>
        )}
      </div>
    </>
  );
}
