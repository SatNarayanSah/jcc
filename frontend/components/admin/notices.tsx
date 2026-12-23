'use client';

import Link from 'next/link';
import type { FormEvent } from 'react';
import { staffGet, staffSend } from '@/lib/client-api';
import { formatDate } from '@/lib/dates';
import { type AdminNotice, CATEGORY_LABELS, NOTICE_STATUS_LABELS, type NoticeStatus, type Page } from '@/lib/types';
import { useFilters, useLoad } from './hooks';
import { AdminHead, Feedback, FilterSelect, LoadState, Pager, panel, StatusLabel, useAction } from './ui';

const TONES = { published: 'strong', draft: 'plain', archived: 'quiet' } as const;
export const NoticeStatusLabel = ({ status }: { status: NoticeStatus }) => (
  <StatusLabel tone={TONES[status]}>{NOTICE_STATUS_LABELS[status]}</StatusLabel>
);

export function NoticeList() {
  const filters = useFilters();
  const [status, category, q] = [filters.get('status'), filters.get('category'), filters.get('q')];
  const query = new URLSearchParams({ page: String(filters.page), pageSize: '20' });
  if (status) query.set('status', status);
  if (category) query.set('category', category);
  if (q) query.set('q', q);
  const { data, error, loading, reload } = useLoad(query.toString(), () => staffGet<Page<AdminNotice>>(`/admin/notices?${query}`));
  const action = useAction();

  async function change(notice: AdminNotice, changes: object, done: string) {
    if (await action.run(() => staffSend('PATCH', `/admin/notices/${notice.id}`, changes), `“${notice.title}” ${done}.`)) reload();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    filters.set({ q: String(new FormData(event.currentTarget).get('q')).trim(), page: '' });
  }

  return (
    <>
      <AdminHead title="Notices"><Link href="/admin/notices/new" className="btn btn-primary">Write a notice</Link></AdminHead>
      <form role="search" onSubmit={submit} className="mb-3 grid items-end gap-3 sm:grid-cols-[11rem_11rem_1fr_auto]">
        <FilterSelect id="status" label="Status" all="All statuses" value={status} options={NOTICE_STATUS_LABELS}
          onChange={(value) => filters.set({ status: value, page: '' })} />
        <FilterSelect id="category" label="Category" all="All categories" value={category} options={CATEGORY_LABELS}
          onChange={(value) => filters.set({ category: value, page: '' })} />
        <div>
          <label htmlFor="q" className="font-semibold">Title or summary</label>
          <input id="q" name="q" type="search" defaultValue={q} maxLength={100} className="input mt-1" />
        </div>
        <button type="submit" className="btn btn-secondary">Search</button>
      </form>
      <Feedback message={action.message} error={action.error} />
      {data && data.items.length > 0 && !error ? (
        <ul className={`${panel} divide-y divide-line`}>
          {data.items.map((notice) => {
            const named = <span className="sr-only"> “{notice.title}”</span>;
            return (
              <li key={notice.id} className="grid items-center gap-x-4 gap-y-3 px-4 py-3 lg:grid-cols-[1fr_auto]">
                <div className="min-w-0 space-y-1">
                  <Link href={`/admin/notices/${notice.id}`} className="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]">{notice.title}</Link>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <NoticeStatusLabel status={notice.status} />
                    <span>{CATEGORY_LABELS[notice.category]}</span>
                    {notice.pinned && <span className="font-semibold text-ember-dark">Pinned</span>}
                    <span>{notice.publishedAt ? formatDate(notice.publishedAt) : 'Not published yet'}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 py-1">
                  <button type="button" className="btn btn-secondary" disabled={action.busy}
                    onClick={() => change(notice, { pinned: !notice.pinned }, notice.pinned ? 'unpinned' : 'pinned')}>
                    {notice.pinned ? 'Unpin' : 'Pin'}{named}
                  </button>
                  {notice.status === 'published' ? (
                    <button type="button" className="btn btn-secondary" disabled={action.busy}
                      onClick={() => change(notice, { status: 'archived' }, 'archived')}>Archive{named}</button>
                  ) : (
                    <button type="button" className="btn btn-secondary" disabled={action.busy}
                      onClick={() => change(notice, { status: 'published' }, 'published')}>Publish{named}</button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <LoadState loading={loading} error={error} onRetry={reload}
          empty={status || category || q ? 'Nothing matches these filters.' : 'No notices yet. Write the first one.'} />
      )}
      {data && <Pager {...data} onPage={(page) => filters.set({ page: page > 1 ? String(page) : '' })} />}
    </>
  );
}
