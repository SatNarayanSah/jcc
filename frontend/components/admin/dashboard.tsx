'use client';

import Link from 'next/link';
import { staffGet } from '@/lib/client-api';
import type { Dashboard } from '@/lib/types';
import { InboxIcon, NoticeIcon, PhotoIcon } from '../icons';
import { useLoad } from './hooks';
import { InquiryRows } from './inquiries';
import { AdminHead, LoadState, panel } from './ui';

export function DashboardView() {
  const { data, error, loading, reload } = useLoad('dashboard', () => staffGet<Dashboard>('/admin/dashboard'));
  return (
    <>
      <AdminHead title="Dashboard" />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link href="/admin/notices/new" className="btn btn-primary px-5 text-lg"><NoticeIcon /> Publish notice</Link>
        <Link href="/admin/gallery#upload" className="btn btn-secondary px-5 text-lg"><PhotoIcon /> Upload photos</Link>
        <Link href="/admin/inquiries?status=new" className="btn btn-secondary px-5 text-lg"><InboxIcon /> Review inquiries</Link>
      </div>
      {!data ? <LoadState loading={loading} error={error} onRetry={reload} /> : (
        <>
          <ul className="grid overflow-hidden rounded-md text-forest-deep sm:grid-cols-[1.4fr_1fr_1fr]">
            {([
              // Waiting inquiries are the one number that needs an answer, so only they get the strong colour.
              ['New inquiries', data.counts.newInquiries, '/admin/inquiries?status=new', data.counts.newInquiries ? 'bg-sun' : 'bg-mint'],
              ['Published notices', data.counts.publishedNotices, '/admin/notices?status=published', 'bg-mint'],
              ['Visible photos', data.counts.visiblePhotos, '/admin/gallery?visible=true', 'bg-mint'],
            ] as const).map(([label, count, href, colour]) => (
              <li key={label} className={colour}>
                <Link href={href} className="flex h-full items-center justify-between gap-3 px-5 py-3 decoration-2 underline-offset-4 hover:underline sm:flex-col-reverse sm:items-start sm:gap-1 sm:py-5">
                  <span className="text-lg font-semibold">{label}</span>
                  <span className="text-4xl font-bold leading-none tabular-nums sm:text-6xl">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Recent inquiries</h2>
          {data.recentInquiries.length ? <InquiryRows inquiries={data.recentInquiries} />
            : <p className={`${panel} p-4 text-muted`}>No inquiries yet.</p>}
        </>
      )}
    </>
  );
}
