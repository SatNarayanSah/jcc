import Link from 'next/link';
import { formatDate } from '@/lib/dates';
import { CATEGORY_LABELS, type DocumentInfo, type NoticeDetail, type NoticeSummary } from '@/lib/types';
import { ArrowRight, CalendarIcon, DownloadIcon, ExternalIcon, NoticeIcon, PdfIcon, PinIcon } from './icons';
import { Photo } from './photo';

/** Category, PDF and pinned state. */
function Labels({ notice }: { notice: NoticeSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink">
      <span className="rounded-full border border-forest px-2.5 font-bold">{CATEGORY_LABELS[notice.category]}</span>
      {notice.document && <span className="inline-flex items-center gap-1 font-medium text-forest [&_svg]:size-4"><PdfIcon /> PDF</span>}
      {notice.pinned && <span className="inline-flex items-center gap-1 font-bold [&_svg]:size-4 [&_svg]:text-ember"><PinIcon /> Pinned</span>}
    </p>
  );
}

function DateTile({ iso }: { iso: string }) {
  const [day, ...rest] = formatDate(iso).split(' ');
  return (
    <time dateTime={iso} className="flex h-fit w-16 shrink-0 flex-col items-center bg-forest py-1.5 text-center text-white leaf-[1rem]">
      <span className="font-head text-2xl font-black leading-none tabular-nums">{day} </span>
      <span className="text-xs font-medium leading-tight">{rest.join(' ')}</span>
    </time>
  );
}

const titleLink = 'after:absolute after:inset-0 group-hover:text-forest';

/** The whole picture, or the whole first page of the PDF, never cropped. The title below says what it is. */
function Picture({ notice }: { notice: NoticeSummary }) {
  const { image, document } = notice;
  const className = 'size-full object-contain';
  const sizes = '(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw';
  if (image) return <Photo image={image} alt="" sizes={sizes} className={className} />;
  if (!document) return null;
  const small = Math.round(document.width * (640 / Math.max(document.width, document.height)));
  return (
    <img src={document.previewUrl} srcSet={`${document.thumbnailUrl} ${small}w, ${document.previewUrl} ${document.width}w`} sizes={sizes}
      alt="" width={document.width} height={document.height} loading="lazy" decoding="async" className={className} />
  );
}

/** Cards with the full picture on top. A notice without one shows its date there instead. */
export function NoticeCards({ notices }: { notices: NoticeSummary[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {notices.map((notice) => {
        const pictured = Boolean(notice.image || notice.document);
        const [day, ...month] = notice.publishedAt ? formatDate(notice.publishedAt).split(' ') : [''];
        return (
          <li key={notice.id} className="group relative flex min-w-0 flex-col bg-white p-3 shadow-soft leaf-[2.5rem] sm:p-4">
            <div className="relative">
              <div className={`flex items-center justify-center gap-2 overflow-hidden leaf-[2rem] ${pictured ? 'h-56 bg-leaf' : 'h-24 bg-forest text-white sm:h-56 sm:flex-col sm:gap-0'}`}>
                {pictured ? <Picture notice={notice} /> : (
                  <>
                    <span aria-hidden="true" className="outlined-white font-head text-6xl font-black leading-none sm:text-8xl">{day}</span>
                    <span aria-hidden="true" className="text-lg font-bold">{month.join(' ')}</span>
                  </>
                )}
              </div>
              {notice.publishedAt && (
                <time dateTime={notice.publishedAt} className={pictured ? 'absolute -right-1 top-4 inline-flex items-center gap-1.5 bg-forest px-3 py-1.5 text-sm font-bold text-white leaf-[1.125rem] [&_svg]:size-4' : 'sr-only'}>
                  <CalendarIcon /> {formatDate(notice.publishedAt)}
                </time>
              )}
            </div>
            <div className="mt-3 border-b border-line pb-2.5"><Labels notice={notice} /></div>
            <h2 className="mt-2.5 text-xl font-bold leading-tight"><Link href={`/notices/${notice.slug}`} className={titleLink}>{notice.title}</Link></h2>
            <p className="mb-3 mt-1 line-clamp-3 leading-snug text-muted [overflow-wrap:anywhere]">{notice.summary}</p>
            <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 self-start bg-ember px-4 py-2 text-big font-bold text-white transition-colors duration-150 leaf-[1.25rem] group-hover:bg-forest group-hover:text-white [&_svg]:size-4">Read notice <ArrowRight /></span>
          </li>
        );
      })}
    </ul>
  );
}

const WIDE = ['', 'lg:grid-cols-1', 'sm:grid-cols-2', 'sm:grid-cols-3', 'sm:grid-cols-2 lg:grid-cols-4'];

/** Up to four notices as text cards for the homepage: icon, day of the month, title. */
export function NoticeTiles({ notices }: { notices: NoticeSummary[] }) {
  return (
    <ul className={`grid min-w-0 gap-3 lg:gap-4 ${WIDE[notices.length] ?? WIDE[4]}`}>
      {notices.map((notice) => {
        const [day, month] = notice.publishedAt ? formatDate(notice.publishedAt).split(' ') : ['', ''];
        return (
          <li key={notice.id} className="group relative min-w-0 bg-white p-3 text-ink shadow-soft leaf-[2.25rem] max-sm:flex max-sm:gap-3 sm:p-4 lg:p-5">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <span className="hidden size-14 place-items-center rounded-full bg-forest text-white shadow-[5px_5px_0_0_var(--color-mint)] transition-colors duration-150 group-hover:bg-ember group-hover:text-white sm:grid [&_svg]:size-7"><NoticeIcon /></span>
              {notice.publishedAt && (
                <time dateTime={notice.publishedAt} className="w-14 text-center sm:w-auto sm:text-right">
                  <span className="sr-only">{formatDate(notice.publishedAt)}</span>
                  <span aria-hidden="true" className="outlined block font-head text-4xl font-black leading-none lg:text-5xl">{day}</span>
                  <span aria-hidden="true" className="block text-sm font-bold leading-none text-forest">{month}</span>
                </time>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-lg font-bold leading-tight sm:mt-3 sm:line-clamp-3 lg:text-xl"><Link href={`/notices/${notice.slug}`} className={titleLink}>{notice.title}</Link></h3>
              <p className="mb-2 mt-1 line-clamp-2 leading-snug text-muted [overflow-wrap:anywhere] max-sm:hidden">{notice.summary}</p>
              <div className="max-sm:mt-1"><Labels notice={notice} /></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Notices as a dense text list, for the side of a page. */
export function NoticeRows({ notices }: { notices: NoticeSummary[] }) {
  return (
    <ul className="panel divide-y divide-line px-1">
      {notices.map((notice) => (
        <li key={notice.id} className="group relative flex gap-3 px-3 py-3">
          {notice.publishedAt && <DateTile iso={notice.publishedAt} />}
          <div className="min-w-0 flex-1 self-center">
            <h3 className="text-lg font-bold leading-tight"><Link href={`/notices/${notice.slug}`} className={titleLink}>{notice.title}</Link></h3>
            <div className="mt-1"><Labels notice={notice} /></div>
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
      <h2 id="pdf" className="text-xl font-semibold leading-tight text-ink [overflow-wrap:anywhere]">{document.name}</h2>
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
      <h1 className="text-title font-black text-ink">{notice.title}</h1>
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
