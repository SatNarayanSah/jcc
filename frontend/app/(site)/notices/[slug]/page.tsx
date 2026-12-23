import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { CopyLink } from '@/components/copy-link';
import { ArrowLeft } from '@/components/icons';
import { NoticeArticle, NoticeRows } from '@/components/notices';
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
      <div className="band-dark" />
      <div className="shell pb-12 pt-4 lg:pb-16">
        <Link href="/notices" className="link inline-flex min-h-11 items-center gap-1 text-lg"><ArrowLeft /> All notices</Link>
        <div className="mt-3 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            <NoticeArticle notice={notice} />
            <div className="mt-8 border-t border-line pt-5"><CopyLink /></div>
          </div>
          {others.length > 0 && (
            <aside aria-labelledby="others" className="border-t-4 border-ember pt-4">
              <h2 id="others" className="text-2xl font-bold text-forest">More notices</h2>
              <NoticeRows notices={others} pictures={false} />
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
