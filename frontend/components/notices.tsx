import Link from 'next/link';
import { formatDate } from '@/lib/dates';
import { CATEGORY_LABELS, type DocumentInfo, type NoticeDetail, type NoticeSummary } from '@/lib/types';
import { DownloadIcon, ExternalIcon, PdfIcon, PinIcon } from './icons';
import { Photo } from './photo';

const CHIP: Record<NoticeSummary['category'], string> = {
  general: 'bg-mint', admission: 'bg-[#fbdcc6]', exam: 'bg-[#d5e4ee]', event: 'bg-[#fce6b0]',
};

/** Category and pinned state. The colour repeats the word, so it is never needed to understand it. */
function Labels({ notice }: { notice: NoticeSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-ink">
      <span className={`rounded-sm px-2 py-px font-medium ${CHIP[notice.category]}`}>{CATEGORY_LABELS[notice.category]}</span>
      {notice.document && <span className="inline-flex items-center gap-1 font-medium text-forest [&_svg]:size-4"><PdfIcon /> PDF</span>}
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

/** The notice's picture, or the first page of its PDF. The title beside it says what it is, so it needs no text of its own. */
function Picture({ notice, className }: { notice: NoticeSummary; className: string }) {
  const picture = notice.image ?? notice.document;
  if (!picture) return null;
  return (
    <img src={picture.thumbnailUrl} alt="" width={picture.width} height={picture.height} loading="lazy" decoding="async"
      className={`rounded-md border border-line bg-white object-cover ${notice.image ? '' : 'object-top'} ${className}`} />
  );
}

export function NoticeRows({ notices, summaries = false, lead = false, pictures = true, heading: Heading = 'h3' }: {
  notices: NoticeSummary[]; summaries?: boolean; lead?: boolean; pictures?: boolean; heading?: 'h2' | 'h3';
}) {
  return (
    <ul className={lead && notices.length > 1 ? 'grid gap-x-10 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)]' : ''}>
      {notices.map((notice, index) => {
        const first = lead && index === 0;
        const illustrated = pictures && Boolean(notice.image ?? notice.document);
        return (
          <li key={notice.id} className={`group relative flex gap-4 border-line py-4 ${first
            ? `flex-wrap lg:row-span-4 lg:content-start lg:gap-5 lg:rounded-md lg:bg-leaf lg:p-7 lg:[&_time]:bg-white ${illustrated ? '' : 'lg:flex-col'}`
            : `border-t ${lead ? 'lg:nth-2:border-t-0' : 'first:border-t-0'}`}`}>
            {notice.publishedAt && <DateTile iso={notice.publishedAt} />}
            <div className={`min-w-0 flex-1 ${first && !illustrated ? 'lg:mt-auto lg:flex-none' : ''}`}>
              <Heading className={`font-bold leading-tight text-forest ${first ? 'text-xl lg:text-[2rem]' : 'text-xl'}`}>
                <Link href={`/notices/${notice.slug}`} className="decoration-ember decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{notice.title}</Link>
              </Heading>
              {(summaries || first) && <p className={`mt-1.5 max-w-[65ch] [overflow-wrap:anywhere] ${summaries ? '' : 'max-lg:hidden'} ${first ? 'text-lg' : ''}`}>{notice.summary}</p>}
              <div className="mt-2"><Labels notice={notice} /></div>
            </div>
            {illustrated && <Picture notice={notice} className={first ? 'h-52 w-full lg:order-first lg:h-60' : 'h-20 w-20 shrink-0 sm:h-24 sm:w-32'} />}
          </li>
        );
      })}
    </ul>
  );
}

export const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Shows the first page as a picture, because many phones cannot show a PDF inside a web page. */
function PdfBlock({ document }: { document: DocumentInfo }) {
  return (
    <section aria-labelledby="pdf" className="mt-8 max-w-[720px] rounded-md bg-mint p-4 sm:p-6">
      <h2 id="pdf" className="text-2xl font-bold leading-tight text-forest [overflow-wrap:anywhere]">{document.name}</h2>
      <p className="mt-1">PDF, {document.pages} {document.pages === 1 ? 'page' : 'pages'}, {fileSize(document.size)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={document.url} target="_blank" rel="noreferrer" className="btn btn-primary"><ExternalIcon /> Open PDF</a>
        <a href={document.url} download={document.name} className="btn btn-secondary"><DownloadIcon /> Download</a>
      </div>
      <a href={document.url} target="_blank" rel="noreferrer" className="mt-5 block">
        <img src={document.previewUrl} alt={`First page of ${document.name}`} width={document.width} height={document.height} loading="lazy" decoding="async"
          className="h-auto w-full rounded-sm border border-line bg-white" />
      </a>
      {document.pages > 1 && <p className="mt-3">This is page 1 of {document.pages}. Open the PDF to read the rest.</p>}
    </section>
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
        <a href={notice.image.url} target="_blank" rel="noreferrer" className="mt-6 block max-w-[720px]">
          <Photo image={notice.image} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full rounded-md border border-line" />
          <span className="link mt-2 inline-flex min-h-11 items-center gap-2"><ExternalIcon /> Open full size</span>
        </a>
      )}
      {notice.document && <PdfBlock document={notice.document} />}
    </article>
  );
}
