import type { Metadata } from 'next';
import Link from 'next/link';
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

  const hrefFor = (target: number) => {
    const query = new URLSearchParams();
    if (q) query.set('q', q);
    if (category) query.set('category', category);
    if (target > 1) query.set('page', String(target));
    return `/notices${query.size ? `?${query}` : ''}`;
  };
  const filtered = Boolean(q || category);

  return (
    <>
      <PageHead title="Notices" />
      <div className="shell">
        <form key={`${q}|${category}`} action="/notices" role="search" className="grid items-end gap-3 sm:grid-cols-[1fr_12rem_auto]">
          <div>
            <label htmlFor="q" className="font-semibold">Search</label>
            <input id="q" name="q" type="search" defaultValue={q} maxLength={100} className="input mt-1" />
          </div>
          <div>
            <label htmlFor="category" className="font-semibold">Category</label>
            <select id="category" name="category" defaultValue={category} className="input mt-1">
              <option value="">All categories</option>
              {Object.entries(CATEGORY_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <p role="status" className="mt-4 flex flex-wrap items-center gap-x-3 text-muted">
          {result.total} {result.total === 1 ? 'notice' : 'notices'}{filtered && ' found'}
          {filtered && <Link href="/notices" className="link inline-flex min-h-11 items-center">Clear search</Link>}
        </p>
        {result.items.length ? (
          <div className="mt-2 overflow-hidden rounded-lg border border-line bg-white"><NoticeRows notices={result.items} summaries heading="h2" /></div>
        ) : (
          <p className="mt-2 rounded-lg border border-line bg-white p-4">
            {result.total ? <>This page is empty. <Link href={hrefFor(1)} className="link">Go to the first page</Link>.</>
              : filtered ? 'Nothing matches. Try a shorter word or another category.' : 'No notices right now. New notices will appear here.'}
          </p>
        )}
        <Pagination {...result} hrefFor={hrefFor} />
      </div>
    </>
  );
}
