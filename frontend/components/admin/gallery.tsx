'use client';

import { type FormEvent, useState } from 'react';
import { staffGet, staffSend } from '@/lib/client-api';
import type { AdminPhoto, Page } from '@/lib/types';
import { Field, focusFirstError } from '../field';
import { useFilters, useLoad } from './hooks';
import { AdminHead, ConfirmDelete, Feedback, FilterSelect, LoadState, Modal, Pager, panel, StatusLabel, useAction } from './ui';
import { UploadPanel } from './upload-panel';

const PAGE_SIZE = 24;

export function GalleryManager() {
  const filters = useFilters();
  const visible = filters.get('visible');
  const listPath = (page: number) =>
    `/admin/gallery?${new URLSearchParams({ page: String(page), pageSize: String(PAGE_SIZE), ...(visible && { visible }) })}`;
  const { data, error, loading, reload } = useLoad(listPath(filters.page), () => staffGet<Page<AdminPhoto>>(listPath(filters.page)));
  const action = useAction();
  const [editing, setEditing] = useState<AdminPhoto | null>(null);
  const [deleting, setDeleting] = useState<AdminPhoto | null>(null);
  const first = (filters.page - 1) * PAGE_SIZE;

  /** Trades places with the photo before or after, looking on the next page when needed. */
  async function move(index: number, step: -1 | 1) {
    const photo = data!.items[index];
    const done = await action.run(async () => {
      let neighbour = data!.items[index + step];
      if (!neighbour) {
        const { items } = await staffGet<Page<AdminPhoto>>(listPath(filters.page + step));
        neighbour = step < 0 ? items[items.length - 1] : items[0];
      }
      if (neighbour) await staffSend('PUT', '/admin/gallery/order', { ids: step < 0 ? [photo.id, neighbour.id] : [neighbour.id, photo.id] });
    }, `Photo moved ${step < 0 ? 'earlier' : 'later'}.`);
    if (done) reload();
  }

  async function remove() {
    const last = data!.items.length === 1 && filters.page > 1;
    const done = await action.run(() => staffSend('DELETE', `/admin/gallery/${deleting!.id}`), 'Photo deleted.');
    setDeleting(null);
    if (done && last) filters.set({ page: String(filters.page - 1) });
    else if (done) reload();
  }

  return (
    <>
      <AdminHead title="Gallery" />
      <UploadPanel onAdded={reload} />
      <div className="mb-3 mt-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">Photos{data && ` (${data.total})`}</h2>
        <FilterSelect id="visible" label="Show" all="All photos" value={visible} options={{ true: 'Visible', false: 'Hidden' }}
          onChange={(value) => filters.set({ visible: value, page: '' })} />
      </div>
      <Feedback message={action.message} error={action.error} />
      {data && data.items.length > 0 && !error ? (
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {data.items.map((photo, index) => {
            const position = first + index + 1;
            const named = <span className="sr-only"> photo {position}: {photo.image.altText}</span>;
            return (
              <li key={photo.id} className={`${panel} overflow-hidden`}>
                <img src={photo.image.thumbnailUrl} alt={photo.image.altText} width={photo.image.width} height={photo.image.height}
                  loading="lazy" className="aspect-4/3 w-full bg-leaf object-contain" />
                <div className="p-3">
                  <p className="flex items-center justify-between gap-2 text-sm">
                    <span>{position} of {data.total}</span>
                    <StatusLabel tone={photo.visible ? 'strong' : 'quiet'}>{photo.visible ? 'Visible' : 'Hidden'}</StatusLabel>
                  </p>
                  <p className="mt-1 [overflow-wrap:anywhere]">{photo.caption || <span className="text-muted">No caption</span>}</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button type="button" className="btn btn-secondary" disabled={action.busy || position === 1} onClick={() => move(index, -1)}>Earlier{named}</button>
                    <button type="button" className="btn btn-secondary" disabled={action.busy || position === data.total} onClick={() => move(index, 1)}>Later{named}</button>
                    <button type="button" className="btn btn-secondary" disabled={action.busy} onClick={async () => {
                      const done = await action.run(() => staffSend('PATCH', `/admin/gallery/${photo.id}`, { visible: !photo.visible }),
                        photo.visible ? 'Photo hidden from the website.' : 'Photo is visible on the website.');
                      if (done) reload();
                    }}>{photo.visible ? 'Hide' : 'Show'}{named}</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setEditing(photo)}>Edit{named}</button>
                    <button type="button" className="btn btn-danger col-span-2" onClick={() => setDeleting(photo)}>Delete{named}</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <LoadState loading={loading} error={error} onRetry={reload} empty={visible ? 'No photos match this filter.' : 'No photos yet. Upload the first ones above.'} />
      )}
      {data && <Pager {...data} onPage={(page) => filters.set({ page: page > 1 ? String(page) : '' })} />}

      {editing && <EditPhoto photo={editing} onClose={() => setEditing(null)} onSaved={() => {
        setEditing(null);
        void action.run(async () => reload(), 'Photo details saved.');
      }} />}
      {deleting && (
        <ConfirmDelete title="Delete this photo?" busy={action.busy} onCancel={() => setDeleting(null)} onConfirm={remove}
          detail={`“${deleting.caption || deleting.image.altText}” will be removed for good. To only take it off the website, hide it instead.`} />
      )}
    </>
  );
}

function EditPhoto({ photo, onClose, onSaved }: { photo: AdminPhoto; onClose: () => void; onSaved: () => void }) {
  const action = useAction();
  const [errors, setErrors] = useState<Record<string, string>>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const altText = String(data.get('altText')).trim();
    const found: Record<string, string> = altText ? {} : { altText: 'Describe the image for people who cannot see it.' };
    setErrors(found);
    if (!altText) return focusFirstError(form, found);
    if (await action.run(() => staffSend('PATCH', `/admin/gallery/${photo.id}`, { altText, caption: String(data.get('caption')).trim() }))) onSaved();
  }
  return (
    <Modal title="Edit photo details" onClose={onClose}>
      <form noValidate onSubmit={submit} className="space-y-3">
        <Feedback message="" error={action.error} />
        <Field prefix="edit-" name="altText" label="Description" hint="What the photo shows, for people who cannot see it." error={errors.altText}>
          {(control) => <input {...control} defaultValue={photo.image.altText} maxLength={300} className="input" />}
        </Field>
        <Field prefix="edit-" name="caption" label="Caption" optional>
          {(control) => <input {...control} defaultValue={photo.caption} maxLength={300} className="input" />}
        </Field>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={action.busy}>{action.busy ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </Modal>
  );
}
