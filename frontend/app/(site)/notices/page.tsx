import Link from 'next/link';
import { SearchIcon } from '@/components/icons';
import { NoticeCards } from '@/components/notices';
import { Pagination } from '@/components/pagination';
import { PageHead } from '@/components/site-shell';
import { firstParam, getNotices, pageParam } from '@/lib/api';
import { pageMetadata } from '@/lib/content';
import { CATEGORY_LABELS } from '@/lib/types';

export const generateMetadata = () => pageMetadata('notices');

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
      <PageHead page="notices" />
      <div className="shell py-6 lg:py-9">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Notice categories" className="flex flex-wrap gap-1.5">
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

        <p role="status" className="flex min-h-11 flex-wrap items-center gap-x-3 text-muted">
          {result.total} {result.total === 1 ? 'notice' : 'notices'}{filtered && ' found'}
          {filtered && <Link href="/notices" className="link inline-flex min-h-11 items-center">Clear search</Link>}
        </p>
        {result.items.length ? <NoticeCards notices={result.items} /> : (
          <p className="panel-info p-5 text-lg">
            {result.total ? <>This page is empty. <Link href={hrefFor(1)} className="link">Go to the first page</Link>.</>
              : filtered ? 'Nothing matches. Try a shorter word or another category.' : 'No notices right now. New notices will appear here.'}
          </p>
        )}
        <Pagination {...result} hrefFor={hrefFor} />
      </div>
    </>
  );
}
