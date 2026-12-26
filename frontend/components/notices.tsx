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
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem] text-ink">
      <span className={`rounded-sm px-1.5 font-medium ${CHIP[notice.category]}`}>{CATEGORY_LABELS[notice.category]}</span>
      {notice.document && <span className="inline-flex items-center gap-1 font-medium text-forest [&_svg]:size-4"><PdfIcon /> PDF</span>}
      {notice.pinned && <span className="inline-flex items-center gap-1 font-semibold text-ember-dark [&_svg]:size-4"><PinIcon /> Pinned</span>}
    </p>
  );
}

/** The day large, month and year under it, like a wall calendar. */
function DateTile({ iso }: { iso: string }) {
  const [day, ...rest] = formatDate(iso).split(' ');
  return (
    <time dateTime={iso} className="flex h-fit w-16 shrink-0 flex-col items-center rounded-sm bg-leaf py-1.5 text-center text-forest">
      <span className="font-display text-2xl font-bold leading-none tabular-nums">{day} </span>
      <span className="text-[0.8125rem] font-medium leading-tight">{rest.join(' ')}</span>
    </time>
  );
}

const titleLink = 'decoration-ember decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline';

/** The whole picture, or the whole first page of the PDF, never cropped. The title above says what it is. */
function Picture({ notice, sizes }: { notice: NoticeSummary; sizes: string }) {
  const { image, document } = notice;
  const className = 'mx-auto h-auto max-h-96 w-auto max-w-full rounded-sm bg-white md:mr-0 md:max-h-60';
  if (image) return <Photo image={image} alt="" sizes={sizes} className={className} />;
  if (!document) return null;
  const small = Math.round(document.width * (640 / Math.max(document.width, document.height)));
  return (
    <img src={document.previewUrl} srcSet={`${document.thumbnailUrl} ${small}w, ${document.previewUrl} ${document.width}w`} sizes={sizes}
      alt="" width={document.width} height={document.height} loading="lazy" decoding="async" className={`${className} border border-line`} />
  );
}

/** One notice per row, with its full picture beside the text, so a notice without one leaves no hole. */
export function NoticeCards({ notices }: { notices: NoticeSummary[] }) {
  return (
    <ul className="panel divide-y divide-line">
      {notices.map((notice) => (
        <li key={notice.id} className={`group relative grid gap-3 p-3 ${notice.image || notice.document ? 'md:grid-cols-[minmax(0,1fr)_20rem] md:gap-5' : ''}`}>
          <div className="flex min-w-0 gap-3">
            {notice.publishedAt && <DateTile iso={notice.publishedAt} />}
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-semibold leading-tight text-forest"><Link href={`/notices/${notice.slug}`} className={titleLink}>{notice.title}</Link></h2>
              <p className="mt-0.5 max-w-[75ch] leading-snug [overflow-wrap:anywhere]">{notice.summary}</p>
              <div className="mt-1.5"><Labels notice={notice} /></div>
            </div>
          </div>
          <Picture notice={notice} sizes="(min-width: 768px) 320px, 100vw" />
        </li>
      ))}
    </ul>
  );
}

/** Notices as a dense text list. `summaries` adds one line about each. */
export function NoticeRows({ notices, summaries = false }: { notices: NoticeSummary[]; summaries?: boolean }) {
  return (
    <ul className="panel divide-y divide-line">
      {notices.map((notice) => (
        <li key={notice.id} className="group relative flex gap-3 px-3 py-2">
          {notice.publishedAt && <DateTile iso={notice.publishedAt} />}
          <div className={`min-w-0 flex-1 self-center ${summaries ? 'sm:flex sm:items-center sm:gap-4' : ''}`}>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold leading-tight text-forest"><Link href={`/notices/${notice.slug}`} className={titleLink}>{notice.title}</Link></h3>
              {summaries && <p className="line-clamp-1 [overflow-wrap:anywhere]">{notice.summary}</p>}
            </div>
            <div className="mt-1 shrink-0 sm:mt-0.5"><Labels notice={notice} /></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Shows the first page as a picture, because many phones cannot show a PDF inside a web page. */
function PdfBlock({ document }: { document: DocumentInfo }) {
  return (
    <section aria-labelledby="pdf" className="panel-info mt-5 max-w-[720px] p-3 sm:p-4">
      <h2 id="pdf" className="text-xl font-semibold leading-tight text-forest [overflow-wrap:anywhere]">{document.name}</h2>
      <p className="mt-1">PDF, {document.pages} {document.pages === 1 ? 'page' : 'pages'}, {fileSize(document.size)}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a href={document.url} target="_blank" rel="noreferrer" className="btn btn-primary"><ExternalIcon /> Open PDF</a>
        <a href={document.url} download={document.name} className="btn btn-secondary"><DownloadIcon /> Download</a>
      </div>
      <a href={document.url} target="_blank" rel="noreferrer" className="mt-3 block">
        <img src={document.previewUrl} alt={`First page of ${document.name}`} width={document.width} height={document.height} loading="lazy" decoding="async"
          className="h-auto w-full rounded-sm border border-line bg-white" />
      </a>
      {document.pages > 1 && <p className="mt-2">This is page 1 of {document.pages}. Open the PDF to read the rest.</p>}
    </section>
  );
}

/** Shared by the public page and the staff preview, so a preview is exact. */
export function NoticeArticle({ notice }: { notice: NoticeDetail }) {
  return (
    <article>
      <h1 className="text-title font-bold text-forest">{notice.title}</h1>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        {notice.publishedAt
          ? <time dateTime={notice.publishedAt} className="font-semibold">{formatDate(notice.publishedAt)}</time>
          : <span>Not published yet</span>}
        <Labels notice={notice} />
      </div>
      <div className="mt-4 max-w-[68ch] space-y-3 text-lg leading-normal [overflow-wrap:anywhere]">
        {notice.body.split(/\n{2,}/).map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">{paragraph}</p>
        ))}
      </div>
      {notice.image && (
        <a href={notice.image.url} target="_blank" rel="noreferrer" className="mt-4 block max-w-[720px]">
          <Photo image={notice.image} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full rounded-md border border-line" />
          <span className="link inline-flex min-h-11 items-center gap-2"><ExternalIcon /> Open full size</span>
        </a>
      )}
      {notice.document && <PdfBlock document={notice.document} />}
    </article>
  );
}
