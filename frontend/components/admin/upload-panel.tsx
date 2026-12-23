'use client';

import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { type RequestError, staffSend } from '@/lib/client-api';
import { uuid } from '@/lib/uuid';
import { fileProblem, IMAGE_TYPES, MAX_FILES, uploadImage } from '@/lib/upload';
import { Field } from '../field';
import { describeError } from './hooks';
import { panel } from './ui';

interface Item {
  key: string; file: File; preview: string; altText: string; caption: string;
  state: 'ready' | 'sending' | 'failed'; progress: number; error: string;
  /** Set once the file itself is stored, so a retry only repeats the last step. */
  mediaId?: string;
}

export function UploadPanel({ onAdded }: { onAdded: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [visible, setVisible] = useState(true);
  const [problems, setProblems] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const previews = useRef(new Set<string>());

  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const change = (key: string, changes: Partial<Item>) =>
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...changes } : item)));
  const drop = (item: Item) => {
    URL.revokeObjectURL(item.preview);
    previews.current.delete(item.preview);
    setItems((list) => list.filter(({ key }) => key !== item.key));
  };

  function choose(event: ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []);
    event.target.value = '';
    const room = MAX_FILES - items.length;
    const found = chosen.slice(room).map((file) => `${file.name}: only ${MAX_FILES} photos at a time.`);
    const accepted: Item[] = [];
    for (const file of chosen.slice(0, room)) {
      const problem = fileProblem(file);
      if (problem) {
        found.push(`${file.name}: ${problem}`);
        continue;
      }
      const preview = URL.createObjectURL(file);
      previews.current.add(preview);
      accepted.push({ key: uuid(), file, preview, altText: '', caption: '', state: 'ready', progress: 0, error: '' });
    }
    setItems([...items, ...accepted]);
    setProblems(found);
    setMessage('');
  }

  async function send(item: Item): Promise<boolean> {
    change(item.key, { state: 'sending', error: '', progress: item.mediaId ? 100 : 0 });
    let { mediaId } = item;
    try {
      if (!mediaId) {
        mediaId = (await uploadImage(item.file, item.altText.trim(), (progress) => change(item.key, { progress }))).id;
        change(item.key, { mediaId });
      }
      await staffSend('POST', '/admin/gallery', { mediaId, caption: item.caption.trim(), visible });
      drop(item);
      return true;
    } catch (error) {
      // The server's reason for this particular file is more useful than its general message.
      const [reason] = Object.values((error as RequestError).fieldErrors ?? {});
      change(item.key, { state: 'failed', error: reason ?? describeError(error) });
      return false;
    }
  }

  async function sendAll(list: Item[]) {
    const missing = list.filter((item) => !item.altText.trim());
    if (missing.length) {
      for (const item of missing) change(item.key, { error: 'Describe this photo first.' });
      document.getElementById(`${missing[0].key}-altText`)?.focus();
      return;
    }
    setBusy(true);
    setMessage('');
    let added = 0;
    // One at a time: kinder to slow connections, and the order stays as chosen.
    for (const item of [...list].reverse()) if (await send(item)) added += 1;
    setBusy(false);
    const failed = list.length - added;
    setMessage(`${added} ${added === 1 ? 'photo' : 'photos'} added.${failed ? ` ${failed} not added. See the messages below.` : ''}`);
    if (added) onAdded();
  }

  return (
    <section id="upload" aria-labelledby="upload-title" className={`${panel} scroll-mt-4 p-4`}>
      <h2 id="upload-title" className="text-lg font-bold text-forest">Upload photos</h2>
      <label htmlFor="photos" className="mt-2 block font-semibold">Choose photos</label>
      <p id="photos-hint" className="text-sm text-muted">Up to {MAX_FILES} at a time. JPEG, PNG or WebP, 5 MB each. Only use photos the college may publish.</p>
      <input id="photos" aria-describedby="photos-hint" type="file" multiple accept={IMAGE_TYPES} onChange={choose} disabled={busy} className="input mt-1" />
      <div role="alert">
        {problems.length > 0 && <ul className="mt-2 list-disc pl-5 font-medium text-danger">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul>}
      </div>
      <p role="status" className={message ? 'mt-2 font-medium text-forest' : undefined}>{message}</p>

      {items.length > 0 && (
        <>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li key={item.key} className="grid gap-3 py-3 sm:grid-cols-[10rem_1fr]">
                <img src={item.preview} alt="" className="aspect-4/3 w-full max-w-40 rounded-lg bg-leaf object-contain" />
                <div className="min-w-0 space-y-2">
                  <p className="text-sm text-muted [overflow-wrap:anywhere]">{item.file.name}</p>
                  <Field prefix={`${item.key}-`} name="altText" label="Description" hint="What the photo shows, for people who cannot see it." error={item.error}>
                    {(control) => (
                      <input {...control} value={item.altText} maxLength={300} className="input" disabled={item.state === 'sending' || Boolean(item.mediaId)}
                        onChange={(event) => change(item.key, { altText: event.target.value, error: '' })} />
                    )}
                  </Field>
                  <Field prefix={`${item.key}-`} name="caption" label="Caption" optional>
                    {(control) => (
                      <input {...control} value={item.caption} maxLength={300} className="input" disabled={item.state === 'sending'}
                        onChange={(event) => change(item.key, { caption: event.target.value })} />
                    )}
                  </Field>
                  {item.state === 'sending' ? (
                    <label className="flex items-center gap-3 text-sm">
                      {item.progress < 100 ? `Uploading ${item.progress}%` : 'Finishing…'}
                      <progress max={100} value={item.progress} className="h-2 flex-1 accent-forest" />
                    </label>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {item.state === 'failed' && (
                        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => sendAll([item])}>Retry<span className="sr-only"> {item.file.name}</span></button>
                      )}
                      <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => drop(item)}>Remove<span className="sr-only"> {item.file.name}</span></button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={() => sendAll(items)}>
              {busy ? 'Uploading…' : `Upload ${items.length} ${items.length === 1 ? 'photo' : 'photos'}`}
            </button>
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" checked={visible} disabled={busy} onChange={(event) => setVisible(event.target.checked)} className="size-6 accent-forest" />
              Show on the website straight away
            </label>
          </div>
        </>
      )}
    </section>
  );
}
