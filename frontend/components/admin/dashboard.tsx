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
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Link href="/admin/notices/new" className="btn btn-primary"><NoticeIcon /> Publish notice</Link>
        <Link href="/admin/gallery#upload" className="btn btn-secondary"><PhotoIcon /> Upload photos</Link>
        <Link href="/admin/inquiries?status=new" className="btn btn-secondary"><InboxIcon /> Review inquiries</Link>
      </div>
      {!data ? <LoadState loading={loading} error={error} onRetry={reload} /> : (
        <>
          <ul className="grid gap-2 sm:grid-cols-[1.4fr_1fr_1fr]">
            {([
              // Waiting inquiries are the one number that needs an answer, so only they get the strong colour.
              ['New inquiries', data.counts.newInquiries, '/admin/inquiries?status=new', data.counts.newInquiries ? 'bg-ember text-white' : 'border border-forest'],
              ['Published notices', data.counts.publishedNotices, '/admin/notices?status=published', 'border border-forest'],
              ['Visible photos', data.counts.visiblePhotos, '/admin/gallery?visible=true', 'border border-forest'],
            ] as const).map(([label, count, href, colour]) => (
              <li key={label} className={`leaf-[1.75rem] ${colour}`}>
                <Link href={href} className="flex h-full items-center justify-between gap-3 px-5 py-4 decoration-2 underline-offset-4 hover:underline">
                  <span className="text-big font-bold">{label}</span>
                  <span className="font-head text-4xl font-black leading-none tabular-nums">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mb-2 mt-5 text-section font-semibold text-ink">Recent inquiries</h2>
          {data.recentInquiries.length ? <InquiryRows inquiries={data.recentInquiries} />
            : <p className={`${panel} p-4 text-muted`}>No inquiries yet.</p>}
        </>
      )}
    </>
  );
}
