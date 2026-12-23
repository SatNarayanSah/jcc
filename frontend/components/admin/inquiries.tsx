'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { staffGet, staffSend } from '@/lib/client-api';
import { formatDateTime } from '@/lib/dates';
import { INQUIRY_STATUS_LABELS, type InquiryDetail, type InquiryStatus, type InquirySummary, type Page } from '@/lib/types';
import { useFilters, useLoad } from './hooks';
import {
  AdminHead, BackLink, ConfirmDelete, Feedback, FilterSelect, LoadState, Pager, panel, StatusLabel, useAction,
} from './ui';

const TONES = { new: 'strong', contacted: 'plain', closed: 'quiet' } as const;
const InquiryStatusLabel = ({ status }: { status: InquiryStatus }) => (
  <StatusLabel tone={TONES[status]}>{INQUIRY_STATUS_LABELS[status]}</StatusLabel>
);
const callLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

/** A table on wide screens, stacked rows on phones. */
export function InquiryRows({ inquiries }: { inquiries: InquirySummary[] }) {
  return (
    <>
      <table className={`${panel} hidden w-full border-separate border-spacing-0 text-left md:table`}>
        <thead>
          <tr className="text-sm text-muted [&>th]:border-b [&>th]:border-line [&>th]:px-3 [&>th]:py-2">
            <th scope="col">Name</th><th scope="col">Phone</th><th scope="col">Course</th><th scope="col">Received</th><th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {inquiries.map((inquiry) => (
            <tr key={inquiry.id} className="hover:bg-leaf [&>*]:px-3 [&>*]:py-1 [&:not(:last-child)>*]:border-b [&:not(:last-child)>*]:border-line">
              <th scope="row" className="font-semibold [overflow-wrap:anywhere]">
                <Link className="link inline-flex min-h-11 items-center" href={`/admin/inquiries/${inquiry.id}`}>{inquiry.fullName}</Link>
              </th>
              <td className="whitespace-nowrap"><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={callLink(inquiry.phone)}>{inquiry.phone}</a></td>
              <td className="[overflow-wrap:anywhere]">{inquiry.programInterest ?? 'Not given'}</td>
              <td className="text-sm">{formatDateTime(inquiry.createdAt)}</td>
              <td><InquiryStatusLabel status={inquiry.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className={`${panel} divide-y divide-line md:hidden`}>
        {inquiries.map((inquiry) => (
          <li key={inquiry.id} className="px-4 py-2">
            <div className="flex items-center justify-between gap-3">
              <Link className="link inline-flex min-h-11 min-w-0 items-center [overflow-wrap:anywhere]" href={`/admin/inquiries/${inquiry.id}`}>{inquiry.fullName}</Link>
              <InquiryStatusLabel status={inquiry.status} />
            </div>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={callLink(inquiry.phone)}>{inquiry.phone}</a>
            <p className="text-sm text-muted [overflow-wrap:anywhere]">{inquiry.programInterest ?? 'No course given'}, {formatDateTime(inquiry.createdAt)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export function InquiryInbox() {
  const filters = useFilters();
  const status = filters.get('status');
  // The search is a name or number, so it stays out of the address bar and history.
  const [search, setSearch] = useState('');
  const { data, error, loading, reload } = useLoad(JSON.stringify([status, filters.page, search]), () => {
    const paging = { page: filters.page, pageSize: 20 };
    return search
      ? staffSend<Page<InquirySummary>>('POST', '/admin/inquiries/search', { ...paging, q: search, ...(status && { status }) })
      : staffGet<Page<InquirySummary>>(`/admin/inquiries?${new URLSearchParams({ page: String(paging.page), pageSize: '20', ...(status && { status }) })}`);
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(String(new FormData(event.currentTarget).get('search')).trim());
    filters.set({ page: '' });
  }

  return (
    <>
      <AdminHead title="Inquiries" />
      <form role="search" onSubmit={submit} className="mb-3 grid items-end gap-3 sm:grid-cols-[12rem_1fr_auto]">
        <FilterSelect id="status" label="Status" all="All statuses" value={status} options={INQUIRY_STATUS_LABELS}
          onChange={(value) => filters.set({ status: value, page: '' })} />
        <div>
          <label htmlFor="search" className="font-semibold">Name or phone</label>
          <input id="search" name="search" type="search" maxLength={100} className="input mt-1" />
        </div>
        <button type="submit" className="btn btn-secondary">Search</button>
      </form>
      <p role="status" className="mb-2 text-muted">{data && !loading ? `${data.total} ${data.total === 1 ? 'inquiry' : 'inquiries'}` : ''}</p>
      {data && data.items.length > 0 && !error ? <InquiryRows inquiries={data.items} /> : (
        <LoadState loading={loading} error={error} onRetry={reload}
          empty={status || search ? 'Nothing matches these filters.' : 'No inquiries yet. They appear here as soon as someone sends one.'} />
      )}
      {data && <Pager {...data} onPage={(page) => filters.set({ page: page > 1 ? String(page) : '' })} />}
    </>
  );
}

export function InquiryView({ id }: { id: string }) {
  const router = useRouter();
  const [saved, setSaved] = useState<InquiryDetail | null>(null);
  const [notes, setNotes] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const { data, error, loading, reload } = useLoad(id, () => staffGet<InquiryDetail>(`/admin/inquiries/${id}`));
  const action = useAction();
  const inquiry = saved ?? data;
  if (!inquiry) {
    return <><BackLink href="/admin/inquiries">All inquiries</BackLink><LoadState loading={loading} error={error} onRetry={reload} /></>;
  }

  const update = (changes: { status?: InquiryStatus; privateNotes?: string }, done: string) =>
    action.run(async () => setSaved(await staffSend<InquiryDetail>('PATCH', `/admin/inquiries/${id}`, changes)), done);
  const NEXT: Record<InquiryStatus, [InquiryStatus, string][]> = {
    new: [['contacted', 'Mark as contacted'], ['closed', 'Close']],
    contacted: [['closed', 'Close'], ['new', 'Mark as new']],
    closed: [['new', 'Reopen']],
  };

  return (
    <>
      <BackLink href="/admin/inquiries">All inquiries</BackLink>
      <AdminHead title={inquiry.fullName}><InquiryStatusLabel status={inquiry.status} /></AdminHead>
      <Feedback message={action.message} error={action.error} />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section aria-label="Details" className={`${panel} p-4`}>
          <div className="flex flex-wrap gap-2">
            <a className="btn btn-primary" href={callLink(inquiry.phone)}>Call {inquiry.phone}</a>
            {inquiry.email && <a className="btn btn-secondary [overflow-wrap:anywhere]" href={`mailto:${inquiry.email}`}>Email {inquiry.email}</a>}
          </div>
          <dl className="mt-3 space-y-2">
            {([
              ['Course', inquiry.programInterest ?? 'Not given'],
              ['Question', inquiry.message ?? 'None'],
              ['Received', formatDateTime(inquiry.createdAt)],
              ['Agreed to be contacted', formatDateTime(inquiry.consentAt)],
              ['Last updated', formatDateTime(inquiry.updatedAt)],
            ] as const).map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-semibold text-muted">{label}</dt>
                <dd className="max-w-[65ch] whitespace-pre-line [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-label="Follow-up" className={`${panel} p-4`}>
          <div className="flex flex-wrap gap-2">
            {NEXT[inquiry.status].map(([status, label]) => (
              <button key={status} type="button" className="btn btn-secondary" disabled={action.busy}
                onClick={() => update({ status }, `Status changed to ${INQUIRY_STATUS_LABELS[status]}.`)}>{label}</button>
            ))}
          </div>
          <label htmlFor="notes" className="mt-4 block font-semibold">Private notes</label>
          <p id="notes-hint" className="text-sm text-muted">Only staff can see these.</p>
          <textarea id="notes" aria-describedby="notes-hint" rows={6} maxLength={5000} className="input mt-1"
            value={notes ?? inquiry.privateNotes} onChange={(event) => setNotes(event.target.value)} />
          <div className="mt-2 flex flex-wrap justify-between gap-2">
            <button type="button" className="btn btn-primary" disabled={action.busy}
              onClick={() => update({ privateNotes: notes ?? inquiry.privateNotes }, 'Notes saved.')}>Save notes</button>
            <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>Delete inquiry</button>
          </div>
        </section>
      </div>
      {confirming && (
        <ConfirmDelete title="Delete this inquiry?" busy={action.busy} onCancel={() => setConfirming(false)}
          detail={`The details and notes for ${inquiry.fullName} will be removed for good.`}
          onConfirm={async () => {
            const done = await action.run(() => staffSend('DELETE', `/admin/inquiries/${id}`));
            setConfirming(false);
            if (done) router.replace('/admin/inquiries');
          }} />
      )}
    </>
  );
}
