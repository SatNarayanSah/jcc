import Link from 'next/link';
import { formatDate } from '@/lib/dates';
import { CATEGORY_LABELS, type NoticeDetail, type NoticeSummary } from '@/lib/types';
import { PinIcon } from './icons';
import { Photo } from './photo';

const CHIP: Record<NoticeSummary['category'], string> = {
  general: 'bg-mint', admission: 'bg-[#fbdcc6]', exam: 'bg-[#d5e4ee]', event: 'bg-[#fce6b0]',
};

/** Category and pinned state. The colour repeats the word, so it is never needed to understand it. */
function Labels({ notice }: { notice: NoticeSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-ink">
      <span className={`rounded-sm px-2 py-px font-medium ${CHIP[notice.category]}`}>{CATEGORY_LABELS[notice.category]}</span>
      {notice.pinned && <span className="inline-flex items-center gap-1 font-semibold text-ember-dark [&_svg]:size-4"><PinIcon /> Pinned</span>}
    </p>
  );
}

/** The day large, month and year under it, like a wall calendar. */
function DateTile({ iso }: { iso: string }) {
  const [day, ...rest] = formatDate(iso).split(' ');
  return (
    <time dateTime={iso} className="flex h-fit w-18 shrink-0 flex-col items-center rounded-md border-t-4 border-ember bg-leaf px-1 pb-1.5 pt-2 text-center text-forest">
      <span className="text-3xl font-bold leading-none tabular-nums">{day} </span>
      <span className="text-sm font-medium leading-tight">{rest.join(' ')}</span>
    </time>
  );
}

export function NoticeRows({ notices, summaries = false, lead = false, heading: Heading = 'h3' }: {
  notices: NoticeSummary[]; summaries?: boolean; lead?: boolean; heading?: 'h2' | 'h3';
}) {
  return (
    <ul className={lead && notices.length > 1 ? 'grid gap-x-10 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)]' : ''}>
      {notices.map((notice, index) => {
        const first = lead && index === 0;
        return (
          <li key={notice.id} className={`group relative flex gap-4 border-line py-4 ${first
            ? 'lg:row-span-4 lg:flex-col lg:gap-5 lg:rounded-md lg:bg-leaf lg:p-7 lg:[&_time]:bg-white'
            : `border-t ${lead ? 'lg:nth-2:border-t-0' : 'first:border-t-0'}`}`}>
            {notice.publishedAt && <DateTile iso={notice.publishedAt} />}
            <div className={`min-w-0 ${first ? 'lg:mt-auto' : ''}`}>
              <Heading className={`font-bold leading-tight text-forest ${first ? 'text-xl lg:text-[2rem]' : 'text-xl'}`}>
                <Link href={`/notices/${notice.slug}`} className="decoration-ember decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{notice.title}</Link>
              </Heading>
              {(summaries || first) && <p className={`mt-1.5 max-w-[65ch] [overflow-wrap:anywhere] ${summaries ? '' : 'max-lg:hidden'} ${first ? 'text-lg' : ''}`}>{notice.summary}</p>}
              <div className="mt-2"><Labels notice={notice} /></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Shared by the public page and the staff preview, so a preview is exact. */
export function NoticeArticle({ notice }: { notice: NoticeDetail }) {
  return (
    <article>
      <h1 className="text-title font-bold text-forest">{notice.title}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg">
        {notice.publishedAt
          ? <time dateTime={notice.publishedAt} className="font-semibold">{formatDate(notice.publishedAt)}</time>
          : <span>Not published yet</span>}
        <Labels notice={notice} />
      </div>
      <div className="mt-6 max-w-[65ch] space-y-4 text-lg leading-relaxed [overflow-wrap:anywhere]">
        {notice.body.split(/\n{2,}/).map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">{paragraph}</p>
        ))}
      </div>
      {notice.image && (
        <Photo image={notice.image} sizes="(min-width: 768px) 720px, 100vw"
          className="mt-6 h-auto w-full max-w-[720px] rounded-md border border-line" />
      )}
    </article>
  );
}
