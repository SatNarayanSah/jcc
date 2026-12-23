'use client';

import Link from 'next/link';
import { staffGet } from '@/lib/client-api';
import type { Dashboard } from '@/lib/types';
import { useLoad } from './hooks';
import { InquiryRows } from './inquiries';
import { AdminHead, LoadState, panel } from './ui';

export function DashboardView() {
  const { data, error, loading, reload } = useLoad('dashboard', () => staffGet<Dashboard>('/admin/dashboard'));
  return (
    <>
      <AdminHead title="Dashboard" />
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        <Link href="/admin/notices/new" className="btn btn-primary">Publish notice</Link>
        <Link href="/admin/gallery#upload" className="btn btn-primary">Upload photos</Link>
        <Link href="/admin/inquiries?status=new" className="btn btn-primary">Review inquiries</Link>
      </div>
      {!data ? <LoadState loading={loading} error={error} onRetry={reload} /> : (
        <>
          <ul className={`${panel} grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
            {([
              ['New inquiries', data.counts.newInquiries, '/admin/inquiries?status=new'],
              ['Published notices', data.counts.publishedNotices, '/admin/notices?status=published'],
              ['Visible photos', data.counts.visiblePhotos, '/admin/gallery?visible=true'],
            ] as const).map(([label, count, href]) => (
              <li key={label}>
                <Link href={href} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2 transition-colors duration-150 hover:bg-leaf">
                  <span className="underline underline-offset-4">{label}</span>
                  <span className="text-2xl font-bold tabular-nums text-forest">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mb-2 mt-6 text-lg font-bold text-forest">Recent inquiries</h2>
          {data.recentInquiries.length ? <InquiryRows inquiries={data.recentInquiries} />
            : <p className={`${panel} p-4 text-muted`}>No inquiries yet.</p>}
        </>
      )}
    </>
  );
}
