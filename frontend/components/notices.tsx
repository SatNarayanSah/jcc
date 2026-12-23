import Link from 'next/link';
import { formatDate } from '@/lib/dates';
import { CATEGORY_LABELS, type NoticeDetail, type NoticeSummary } from '@/lib/types';
import { PinIcon } from './icons';
import { Photo } from './photo';

const Pinned = () => (
  <span className="inline-flex items-center gap-1 font-semibold text-ember-dark [&_svg]:size-4"><PinIcon /> Pinned</span>
);

export function NoticeRows({ notices, summaries = false, heading: Heading = 'h3' }: {
  notices: NoticeSummary[]; summaries?: boolean; heading?: 'h2' | 'h3';
}) {
  return (
    <ul className="divide-y divide-line">
      {notices.map((notice) => (
        <li key={notice.id} className="relative px-4 py-3 transition-colors duration-150 hover:bg-leaf">
          <Heading className="font-semibold leading-snug text-forest">
            <Link href={`/notices/${notice.slug}`} className="after:absolute after:inset-0">{notice.title}</Link>
          </Heading>
          {summaries && <p className="mt-1 max-w-[65ch] [overflow-wrap:anywhere]">{notice.summary}</p>}
          <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted">
            {notice.publishedAt && <time dateTime={notice.publishedAt}>{formatDate(notice.publishedAt)}</time>}
            <span>{CATEGORY_LABELS[notice.category]}</span>
            {notice.pinned && <Pinned />}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Shared by the public page and the staff preview, so a preview is exact. */
export function NoticeArticle({ notice }: { notice: NoticeDetail }) {
  return (
    <article>
      <h1 className="text-title font-bold tracking-tight text-forest">{notice.title}</h1>
      <p className="mt-2 flex flex-wrap gap-x-3 text-muted">
        {notice.publishedAt
          ? <time dateTime={notice.publishedAt}>{formatDate(notice.publishedAt)}</time>
          : <span>Not published yet</span>}
        <span>{CATEGORY_LABELS[notice.category]}</span>
        {notice.pinned && <Pinned />}
      </p>
      <div className="mt-5 max-w-[65ch] space-y-4 text-[1.0625rem] leading-relaxed [overflow-wrap:anywhere]">
        {notice.body.split(/\n{2,}/).map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">{paragraph}</p>
        ))}
      </div>
      {notice.image && (
        <Photo image={notice.image} sizes="(min-width: 768px) 720px, 100vw"
          className="mt-6 h-auto w-full max-w-[720px] rounded-lg border border-line" />
      )}
    </article>
  );
}
