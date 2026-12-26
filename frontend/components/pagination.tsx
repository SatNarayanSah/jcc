import Link from 'next/link';

export function Pagination({ page, pageSize, total, hrefFor }: {
  page: number; pageSize: number; total: number; hrefFor: (page: number) => string;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages === 1 && page === 1) return null;
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-between gap-3">
      {page > 1 ? <Link href={hrefFor(Math.min(page - 1, pages))} className="btn btn-secondary">Previous</Link> : <span />}
      <p className="text-sm text-muted">Page {page} of {pages}</p>
      {page < pages ? <Link href={hrefFor(page + 1)} className="btn btn-secondary">Next</Link> : <span />}
    </nav>
  );
}
