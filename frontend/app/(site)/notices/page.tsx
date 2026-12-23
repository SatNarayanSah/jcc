import type { Metadata } from 'next';
import Link from 'next/link';
import { SearchIcon } from '@/components/icons';
import { NoticeRows } from '@/components/notices';
import { Pagination } from '@/components/pagination';
import { PageHead } from '@/components/site-shell';
import { firstParam, getNotices, pageParam } from '@/lib/api';
import { CATEGORY_LABELS } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Notices',
  description: 'Search general, admission, exam and event notices from Janakpur Community College.',
  alternates: { canonical: '/notices' },
};

export default async function Notices({ searchParams }: PageProps<'/notices'>) {
  const params = await searchParams;
  const q = firstParam(params.q).trim().slice(0, 100);
  const requested = firstParam(params.category);
  const category = requested in CATEGORY_LABELS ? requested : '';
  const page = pageParam(params.page);
  const result = await getNotices({ q, category, page });

  const link = (target: { category?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (q) query.set('q', q);
    if (target.category) query.set('category', target.category);
    if (target.page && target.page > 1) query.set('page', String(target.page));
    return `/notices${query.size ? `?${query}` : ''}`;
  };
  const hrefFor = (target: number) => link({ category, page: target });
  const filtered = Boolean(q || category);

  return (
    <>
      <PageHead title="Notices" art="bird">Admission, exam, event and general notices from the college.</PageHead>
      <div className="shell pb-12 lg:pb-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Notice categories" className="flex flex-wrap gap-1.5 sm:gap-2">
            {[['', 'All'], ...Object.entries(CATEGORY_LABELS)].map(([value, label]) => (
              <Link key={value} href={link({ category: value })} scroll={false} aria-current={value === category ? 'true' : undefined}
                className="btn btn-secondary px-2.5 aria-[current=true]:hover:bg-forest sm:px-4 aria-[current=true]:border-forest aria-[current=true]:bg-forest aria-[current=true]:text-white">
                {label}
              </Link>
            ))}
          </nav>
          <form key={`${q}|${category}`} action="/notices" role="search" className="flex gap-2 lg:w-96">
            {category && <input type="hidden" name="category" value={category} />}
            <input name="q" type="search" aria-label="Search notices" placeholder="Search notices" defaultValue={q} maxLength={100} className="input min-w-0" />
            <button type="submit" className="btn btn-primary"><SearchIcon /> Search</button>
          </form>
        </div>

        <p role="status" className="mt-5 flex min-h-11 flex-wrap items-center gap-x-3 text-lg text-muted">
          {result.total} {result.total === 1 ? 'notice' : 'notices'}{filtered && ' found'}
          {filtered && <Link href="/notices" className="link inline-flex min-h-11 items-center">Clear search</Link>}
        </p>
        {result.items.length ? <div className="max-w-4xl"><NoticeRows notices={result.items} summaries heading="h2" /></div> : (
          <p className="mt-2 rounded-md bg-leaf p-5 text-lg lg:p-7">
            {result.total ? <>This page is empty. <Link href={hrefFor(1)} className="link">Go to the first page</Link>.</>
              : filtered ? 'Nothing matches. Try a shorter word or another category.' : 'No notices right now. New notices will appear here.'}
          </p>
        )}
        <Pagination {...result} hrefFor={hrefFor} />
      </div>
    </>
  );
}
