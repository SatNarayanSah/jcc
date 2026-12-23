'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { RequestError, staffSend } from '@/lib/client-api';
import { fromNepalInput, toNepalInput } from '@/lib/dates';
import { type AdminNoticeDetail, CATEGORY_LABELS, type NoticeStatus } from '@/lib/types';
import { fileProblem, IMAGE_TYPES, PDF_TYPE, uploadImage, uploadPdf } from '@/lib/upload';
import { Dropdown, toOptions } from '../dropdown';
import { Field, focusFirstError } from '../field';
import { describeError } from './hooks';
import { fileSize } from '../notices';
import { NoticeStatusLabel } from './notices';
import { AdminHead, BackLink, ConfirmDelete, Feedback, panel } from './ui';

const DONE: Record<NoticeStatus, string> = { draft: 'Draft saved.', published: 'Published. It is live on the website.', archived: 'Archived. It is no longer on the website.' };
type Errors = Record<string, string>;

export function NoticeEditor({ initial, justCreated = '' }: { initial: AdminNoticeDetail | null; justCreated?: string }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState(justCreated);
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [image, setImage] = useState(initial?.image ?? null);
  const [file, setFile] = useState<{ file: File; preview: string } | null>(null);
  const [pdf, setPdf] = useState(initial?.document ?? null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<{ what: string; percent: number } | null>(null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  const preview = file?.preview;
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  /** Takes the chosen file if it is usable, and says what is wrong if not. */
  function pick(event: ChangeEvent<HTMLInputElement>, kind: 'image' | 'pdf'): File | null {
    const chosen = event.target.files?.[0];
    const field = event.target.name;
    event.target.value = '';
    if (!chosen) return null;
    const problem = fileProblem(chosen, kind);
    setErrors((previous) => ({ ...Object.fromEntries(Object.entries(previous).filter(([name]) => name !== field)), ...(problem && { [field]: problem }) }));
    return problem ? null : chosen;
  }
  function choosePdf(event: ChangeEvent<HTMLInputElement>) {
    const chosen = pick(event, 'pdf');
    if (chosen) {
      setPdfFile(chosen);
      setPdf(null);
      setDirty(true);
    }
  }
  function choose(event: ChangeEvent<HTMLInputElement>) {
    const chosen = pick(event, 'image');
    if (chosen) {
      setFile({ file: chosen, preview: URL.createObjectURL(chosen) });
      setImage(null);
      setDirty(true);
    }
  }

  async function save(status: NoticeStatus) {
    if (busy || !form.current) return;
    const data = new FormData(form.current);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    const altText = read('imageAltText');
    const found: Errors = {};
    if (!read('title')) found.title = 'Enter a title.';
    if (!read('summary')) found.summary = 'Enter a short summary.';
    if (!read('body')) found.body = 'Enter the notice text.';
    if ((file || image) && !altText) found.imageAltText = 'Describe the image for people who cannot see it.';
    setErrors(found);
    setMessage('');
    setFailure('');
    if (Object.keys(found).length) return focusFirstError(form.current, found);

    setBusy(true);
    let leaving = false;
    try {
      let current = image;
      if (file) {
        const report = (percent: number) => setProgress({ what: 'image', percent });
        report(0);
        current = await uploadImage(file.file, altText, report);
        // Remembered, so retrying a failed save does not upload the picture again.
        setImage(current);
        setFile(null);
      }
      let attached = pdf;
      if (pdfFile) {
        const report = (percent: number) => setProgress({ what: 'PDF', percent });
        report(0);
        try {
          attached = await uploadPdf(pdfFile, report);
        } catch (error) {
          // The server calls every upload "file"; this form has two.
          const { status: code, code: name, message: text, fieldErrors } = error as RequestError;
          throw new RequestError(code, name, text, fieldErrors?.file ? { pdf: fieldErrors.file } : fieldErrors);
        }
        setPdf(attached);
        setPdfFile(null);
      }
      const date = read('publishedAt');
      const shown = notice?.publishedAt ? toNepalInput(notice.publishedAt) : '';
      const body = {
        title: read('title'), summary: read('summary'), body: read('body'), category: read('category'),
        pinned: data.has('pinned'), status, imageId: current?.id ?? null, documentId: attached?.id ?? null,
        ...(current && { imageAltText: altText }),
        ...(date !== shown && { publishedAt: date ? fromNepalInput(date) : null }),
      };
      const saved = notice
        ? await staffSend<AdminNoticeDetail>('PATCH', `/admin/notices/${notice.id}`, body)
        : await staffSend<AdminNoticeDetail>('POST', '/admin/notices', body);
      setDirty(false);
      if (!notice) {
        // Stay locked until the new page opens, so a second click cannot create a copy.
        leaving = true;
        return router.replace(`/admin/notices/${saved.id}?saved=${status}`);
      }
      setNotice(saved);
      setImage(saved.image);
      setPdf(saved.document);
      setMessage(notice.status === status && status !== 'draft' ? 'Changes saved.' : DONE[status]);
    } catch (error) {
      const fields = (error as RequestError).fieldErrors ?? {};
      setErrors(fields);
      setFailure(describeError(error));
      if (Object.keys(fields).length && form.current) focusFirstError(form.current, fields);
    } finally {
      if (!leaving) setBusy(false);
      setProgress(null);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      await staffSend('DELETE', `/admin/notices/${notice!.id}`);
      setDirty(false);
      router.replace('/admin/notices');
    } catch (error) {
      setFailure(describeError(error));
      setConfirming(false);
      setBusy(false);
    }
  }

  const status = notice?.status ?? 'draft';
  const picture = file?.preview ?? image?.thumbnailUrl;
  return (
    <>
      <BackLink href="/admin/notices">All notices</BackLink>
      <AdminHead title={notice ? 'Edit notice' : 'Write a notice'}>
        {notice && <NoticeStatusLabel status={status} />}
        {notice && <Link href={`/admin/notices/${notice.id}/preview`} className="btn btn-secondary">Preview saved version</Link>}
        {notice?.status === 'published' && <a href={`/notices/${notice.slug}`} className="btn btn-secondary">View on website</a>}
      </AdminHead>
      <Feedback message={message} error={failure} />
      {/* Remounts after each save so every field shows exactly what was stored. */}
      <form
        ref={form} key={notice?.updatedAt ?? 'new'} noValidate onChange={() => setDirty(true)}
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          void save(status);
        }}
        className={`${panel} max-w-3xl space-y-4 p-4 sm:p-5`}
      >
        <Field name="title" label="Title" error={errors.title}>
          {(control) => <input {...control} defaultValue={notice?.title} maxLength={200} required className="input" />}
        </Field>
        <Field name="summary" label="Summary" hint="One or two sentences for lists and search." error={errors.summary}>
          {(control) => <textarea {...control} defaultValue={notice?.summary} rows={2} maxLength={400} required className="input" />}
        </Field>
        <Field name="body" label="Notice text" hint="Plain text. Leave an empty line between paragraphs." error={errors.body}>
          {(control) => <textarea {...control} defaultValue={notice?.body} rows={10} maxLength={20000} required className="input" />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="category" label="Category" error={errors.category}>
            {(control) => (
              <Dropdown {...control} label="Category" options={toOptions(CATEGORY_LABELS)}
                defaultValue={notice?.category ?? 'general'} onChange={() => setDirty(true)} />
            )}
          </Field>
          <Field name="publishedAt" label="Publication date" optional hint="Nepal time. Leave empty to use the moment you publish." error={errors.publishedAt}>
            {(control) => <input {...control} type="datetime-local" defaultValue={notice?.publishedAt ? toNepalInput(notice.publishedAt) : ''} className="input" />}
          </Field>
        </div>
        <label className="flex min-h-11 items-center gap-3">
          <input type="checkbox" name="pinned" defaultChecked={notice?.pinned} className="size-6 accent-forest" /> Pin to the top of the notice list
        </label>

        <fieldset className="rounded-lg border border-line p-3">
          <legend className="px-1 font-semibold">Image <span className="font-normal text-muted">(optional)</span></legend>
          {picture && <img src={picture} alt="" className="mb-3 max-h-56 rounded-lg border border-line" />}
          <Field name="file" label={picture ? 'Replace the image' : 'Choose an image'} hint="JPEG, PNG or WebP, up to 5 MB." error={errors.file}>
            {(control) => <input {...control} type="file" accept={IMAGE_TYPES} onChange={choose} className="input" />}
          </Field>
          {picture && (
            <div className="mt-3 space-y-3">
              <Field name="imageAltText" label="Image description" error={errors.imageAltText}
                hint="Say what the image shows. If it contains text, put that text in the notice too.">
                {(control) => <input {...control} defaultValue={image?.altText} maxLength={300} className="input" />}
              </Field>
              <button type="button" className="btn btn-secondary" onClick={() => {
                setFile(null);
                setImage(null);
                setDirty(true);
              }}>Remove image</button>
            </div>
          )}
        </fieldset>

        <fieldset className="rounded-lg border border-line p-3">
          <legend className="px-1 font-semibold">PDF <span className="font-normal text-muted">(optional)</span></legend>
          {(pdf ?? pdfFile) && (
            <div className="mb-3 flex items-center gap-4">
              {pdf && <img src={pdf.thumbnailUrl} alt="" width={pdf.width} height={pdf.height} className="h-28 w-auto rounded-sm border border-line" />}
              <div className="min-w-0">
                <p className="font-semibold [overflow-wrap:anywhere]">{pdf?.name ?? pdfFile?.name}</p>
                <p className="text-muted">{pdf ? `${pdf.pages} ${pdf.pages === 1 ? 'page' : 'pages'}, ${fileSize(pdf.size)}` : `${fileSize(pdfFile!.size)}, uploads when you save`}</p>
                <button type="button" className="btn btn-secondary mt-2" onClick={() => {
                  setPdf(null);
                  setPdfFile(null);
                  setDirty(true);
                }}>Remove PDF</button>
              </div>
            </div>
          )}
          <Field name="pdf" label={pdf ?? pdfFile ? 'Replace the PDF' : 'Choose a PDF'} error={errors.pdf}
            hint="Up to 5 MB, without a password. Visitors see its first page on the notice board.">
            {(control) => <input {...control} type="file" accept={PDF_TYPE} onChange={choosePdf} className="input" />}
          </Field>
        </fieldset>
        {progress && <p role="status">Uploading {progress.what}: {progress.percent}%</p>}

        <div className="flex flex-wrap gap-2 border-t border-line pt-4">
          {status === 'published' ? (
            <>
              <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
              <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => save('archived')}>Archive</button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-primary" disabled={busy} onClick={() => save('published')}>{busy ? 'Saving…' : 'Publish'}</button>
              <button type="submit" className="btn btn-secondary" disabled={busy}>{status === 'draft' ? 'Save draft' : 'Save changes'}</button>
            </>
          )}
          {notice && <button type="button" className="btn btn-danger sm:ml-auto" disabled={busy} onClick={() => setConfirming(true)}>Delete notice</button>}
        </div>
      </form>
      {confirming && notice && (
        <ConfirmDelete title="Delete this notice?" busy={busy} onCancel={() => setConfirming(false)} onConfirm={remove}
          detail={`“${notice.title}” and its web address will be gone for good. To only take it off the website, archive it instead.`} />
      )}
    </>
  );
}
