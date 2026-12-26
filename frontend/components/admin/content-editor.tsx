'use client';

import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { type RequestError, staffSend } from '@/lib/client-api';
import type { ContentField, ContentSection, IconName, ImageInfo } from '@/lib/types';
import { fileProblem, IMAGE_TYPES, uploadImage } from '@/lib/upload';
import { uuid } from '@/lib/uuid';
import { Dropdown } from '../dropdown';
import { Field } from '../field';
import { ChevronDown, NamedIcon } from '../icons';
import { describeError } from './hooks';
import { AdminHead, BackLink, Feedback, panel } from './ui';

/** A picture as it stands in the form: stored already, or chosen and waiting for Save. */
interface Picture { image: ImageInfo | null; file?: File; preview?: string; altText: string }
type Value = string | Picture | null | Item[];
type Values = Record<string, Value>;
interface Item { id: string; open: boolean; values: Values }
type Errors = Record<string, string>;

const ICON_LABELS: Record<IconName, string> = {
  book: 'Book', cap: 'Graduation cap', calendar: 'Calendar', clock: 'Clock', code: 'Computer', mail: 'Letter', people: 'People',
  phone: 'Phone', place: 'Map pin', question: 'Question mark', send: 'Paper plane', sprout: 'Plant',
};

/** Stored data to form values. */
function toForm(fields: ContentField[], data: Record<string, unknown>): Values {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }): [string, Value] => {
    const value = data[name];
    if (kind === 'list') return [name, (value as Record<string, unknown>[]).map((item) => ({ id: uuid(), open: false, values: toForm(inner, item) }))];
    if (kind === 'image') return [name, value ? { image: value as ImageInfo, altText: (value as ImageInfo).altText } : null];
    return [name, value as string];
  }));
}
const emptyItem = (fields: ContentField[]): Values => Object.fromEntries(fields.map(({ name, kind }) => [name, kind === 'image' ? null : kind === 'list' ? [] : kind === 'icon' ? 'book' : '']));

/** Form values to what the API stores. Every picture must be uploaded by now. */
function toData(fields: ContentField[], values: Values): Record<string, unknown> {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }) => {
    const value = values[name];
    if (kind === 'list') return [name, (value as Item[]).map((item) => toData(inner, item.values))];
    if (kind === 'image') return [name, value && { id: (value as Picture).image!.id, altText: (value as Picture).altText }];
    return [name, value];
  }));
}

/** Uploads waiting pictures one by one. `store` runs after each, so a retry never sends one twice. */
async function uploadAll(fields: ContentField[], values: Values, path: string, store: (path: string, picture: Picture) => void): Promise<Values> {
  const done: Values = { ...values };
  for (const { name, kind, fields: inner = [] } of fields) {
    const value = values[name];
    if (kind === 'list') {
      const items: Item[] = [];
      for (const [index, item] of (value as Item[]).entries()) items.push({ ...item, values: await uploadAll(inner, item.values, `${path}${name}.${index}.`, store) });
      done[name] = items;
    } else if (kind === 'image' && (value as Picture | null)?.file) {
      const { file, altText } = value as Picture;
      try {
        // The API wants a description with every upload; the real one, even an empty one, is stored on save.
        const picture = { image: await uploadImage(file!, altText.trim() || 'Website picture', () => undefined), altText };
        done[name] = picture;
        store(path + name, picture);
      } catch (error) {
        const { fieldErrors } = error as RequestError;
        if (fieldErrors?.file) (error as { fieldErrors: Errors }).fieldErrors = { [path + name]: fieldErrors.file };
        throw error;
      }
    }
  }
  return done;
}

/** Returns a copy with one value changed. The path is `name` or `list.0.name`. */
function replaceAt(values: Values, path: string, change: (value: Value) => Value): Values {
  const [name, index, ...rest] = path.split('.');
  if (index === undefined) return { ...values, [name]: change(values[name]) };
  return { ...values, [name]: (values[name] as Item[]).map((item, at) => (at === Number(index) ? { ...item, values: replaceAt(item.values, rest.join('.'), change) } : item)) };
}

export function ContentEditor({ initial }: { initial: ContentSection }) {
  const form = useRef<HTMLFormElement>(null);
  const previews = useRef(new Set<string>());
  const [version, setVersion] = useState(initial.version);
  const [values, setValues] = useState(() => toForm(initial.fields, initial.data));
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const set = (path: string, change: (value: Value) => Value) => {
    setValues((current) => replaceAt(current, path, change));
    setDirty(true);
    setMessage('');
  };
  /** Opening an item is not a change that needs saving. */
  const setOpen = (path: string, id: string, open: boolean) =>
    setValues((current) => replaceAt(current, path, (value) => (value as Item[]).map((item) => (item.id === id && item.open !== open ? { ...item, open } : item))));
  const setProblem = (path: string, problem: string) =>
    setErrors((current) => ({ ...Object.fromEntries(Object.entries(current).filter(([name]) => name !== path)), ...(problem && { [path]: problem }) }));
  const preview = (file: File) => {
    const url = URL.createObjectURL(file);
    previews.current.add(url);
    return url;
  };

  function showProblems(found: Errors) {
    setErrors(found);
    const paths = Object.keys(found);
    if (!paths.length) return;
    // A closed item would hide its problem.
    setValues((current) => Object.fromEntries(Object.entries(current).map(([name, value]) => [name,
      Array.isArray(value) ? value.map((item, index) => (paths.some((path) => path.startsWith(`${name}.${index}.`)) ? { ...item, open: true } : item)) : value])));
    requestAnimationFrame(() => {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage('');
    setFailure('');
    setErrors({});
    try {
      const ready = await uploadAll(initial.fields, values, '', (path, picture) => setValues((current) => replaceAt(current, path, () => picture)));
      const saved = await staffSend<ContentSection>('PUT', `/admin/content/${initial.key}`, { version, data: toData(initial.fields, ready) });
      const fresh = toForm(initial.fields, saved.data);
      // Keep the same items open, so the page does not jump.
      for (const [name, value] of Object.entries(fresh)) {
        if (Array.isArray(value)) value.forEach((item, index) => Object.assign(item, { open: (ready[name] as Item[])[index].open, id: (ready[name] as Item[])[index].id }));
      }
      setValues(fresh);
      setVersion(saved.version);
      setDirty(false);
      setMessage('Saved. The website shows it now.');
    } catch (error) {
      setFailure(describeError(error));
      showProblems((error as RequestError).fieldErrors ?? {});
    } finally {
      setBusy(false);
    }
  }

  const tools: Tools = { errors, busy, icons: initial.icons, set, setOpen, setProblem, preview };
  return (
    <>
      <BackLink href="/admin/website">All website parts</BackLink>
      <AdminHead title={initial.title}>
        <a href={initial.path} target="_blank" rel="noreferrer" className="btn btn-secondary">View on website</a>
      </AdminHead>
      <form ref={form} noValidate onSubmit={save} className="max-w-3xl">
        <div className={`${panel} space-y-4 p-4 sm:p-5`}>
          <Fields fields={initial.fields} values={values} path="" tools={tools} />
        </div>
        {/* Stays in reach on long forms. */}
        <div className="sticky bottom-0 z-20 mt-4 border-t border-line bg-white py-3">
          <Feedback message={message} error={failure} />
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
            {dirty && !busy && <p className="text-muted">You have changes that are not saved yet.</p>}
          </div>
        </div>
      </form>
    </>
  );
}

interface Tools {
  errors: Errors; busy: boolean; icons: IconName[];
  set: (path: string, change: (value: Value) => Value) => void;
  setOpen: (path: string, id: string, open: boolean) => void;
  setProblem: (path: string, problem: string) => void;
  preview: (file: File) => string;
}

function Fields({ fields, values, path, tools }: { fields: ContentField[]; values: Values; path: string; tools: Tools }) {
  return fields.filter(({ kind }) => kind !== 'key').map((field) => {
    const at = path + field.name;
    const props = { field, path: at, tools };
    return (
      <div key={field.name}>
        {field.group && <h2 className="mb-3 border-b-2 border-ember pb-1 pt-2 text-section font-bold">{field.group}</h2>}
        {field.kind === 'list' ? <ListField {...props} items={values[field.name] as Item[]} />
          : field.kind === 'image' ? <PictureField {...props} picture={values[field.name] as Picture | null} />
            : <TextField {...props} value={values[field.name] as string} />}
      </div>
    );
  });
}

const INPUT_TYPES: Partial<Record<ContentField['kind'], string>> = { email: 'email', phone: 'tel', url: 'url' };

function TextField({ field: { label, kind, hint, max, required }, path, value, tools }: { field: ContentField; path: string; value: string; tools: Tools }) {
  const change = (next: string) => tools.set(path, () => next);
  return (
    <Field name={path} label={label} hint={hint} optional={!required} error={tools.errors[path]}>
      {(control) => {
        if (kind === 'icon') {
          return (
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ember text-white"><NamedIcon name={value as IconName} /></span>
              <Dropdown {...control} label={label} className="flex-1" value={value} onChange={change} options={tools.icons.map((name) => ({ value: name, label: ICON_LABELS[name] ?? name }))} />
            </div>
          );
        }
        const shared = { ...control, value, maxLength: max, required, className: 'input', onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(event.target.value) };
        return kind === 'text' ? <textarea {...shared} rows={max && max > 500 ? 4 : 2} /> : <input {...shared} type={INPUT_TYPES[kind] ?? 'text'} />;
      }}
    </Field>
  );
}

function PictureField({ field: { label, hint }, path, picture, tools }: { field: ContentField; path: string; picture: Picture | null; tools: Tools }) {
  const source = picture?.preview ?? picture?.image?.thumbnailUrl;
  function choose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const problem = fileProblem(file);
    tools.setProblem(path, problem);
    if (!problem) tools.set(path, () => ({ image: null, file, preview: tools.preview(file), altText: '' }));
  }
  return (
    <fieldset className="grid gap-3 rounded-lg border border-line p-3 sm:grid-cols-[11rem_1fr]">
      <legend className="px-1 font-semibold">{label}</legend>
      {source ? <img src={source} alt={picture?.altText || `Current picture: ${label}`} className="max-h-40 w-full rounded-md bg-leaf object-contain" />
        : <p className="grid min-h-24 place-items-center rounded-md bg-leaf p-3 text-center text-muted">No picture</p>}
      <div className="min-w-0 space-y-2">
        <Field name={path} label={source ? 'Replace with' : 'Choose a picture'} hint={`JPEG, PNG or WebP, up to 5 MB.${hint ? ` ${hint}` : ''}`} error={tools.errors[path]}>
          {(control) => <input {...control} type="file" accept={IMAGE_TYPES} onChange={choose} disabled={tools.busy} aria-label={`${label}: ${source ? 'replace with' : 'choose a picture'}`} className="input" />}
        </Field>
        {picture && (
          <>
            <Field name={`${path}-alt`} label="What it shows" optional hint="For people who cannot see it. Leave empty if it is only decoration.">
              {(control) => <input {...control} type="text" value={picture.altText} maxLength={300} className="input" onChange={(event) => tools.set(path, (value) => ({ ...(value as Picture), altText: event.target.value }))} />}
            </Field>
            <button type="button" className="btn btn-secondary" disabled={tools.busy} onClick={() => tools.set(path, () => null)}>Remove picture<span className="sr-only">: {label}</span></button>
          </>
        )}
      </div>
    </fieldset>
  );
}

function ListField({ field, path, items, tools }: { field: ContentField; path: string; items: Item[]; tools: Tools }) {
  const { label, itemName = 'Item', fields = [], maxItems = 1, fixed } = field;
  const [announcement, setAnnouncement] = useState('');
  const change = (next: (items: Item[]) => Item[]) => {
    // Problems are named by position, so they no longer fit once items move.
    Object.keys(tools.errors).filter((name) => name.startsWith(`${path}.`)).forEach((name) => tools.setProblem(name, ''));
    tools.set(path, (value) => next(value as Item[]));
  };
  const move = (index: number, step: number, name: string) => {
    change((list) => {
      const next = [...list];
      [next[index], next[index + step]] = [next[index + step], next[index]];
      return next;
    });
    setAnnouncement(`${name} is now number ${index + step + 1}.`);
  };
  const titleField = fields.find(({ kind }) => kind === 'line')!.name;
  return (
    <section aria-label={label}>
      {!field.group && <h2 className="mb-2 text-section font-bold">{label}</h2>}
      {tools.errors[path] && <p className="mb-2 text-problem">{tools.errors[path]}</p>}
      <p role="status" className="sr-only">{announcement}</p>
      <ol className="space-y-2">
        {items.map((item, index) => {
          const name = (item.values[titleField] as string) || `New ${itemName.toLowerCase()}`;
          const named = <span className="sr-only"> {name}</span>;
          return (
            <li key={item.id}>
              <details open={item.open} className="group rounded-lg border border-line" onToggle={(event) => tools.setOpen(path, item.id, event.currentTarget.open)}>
                <summary className="flex min-h-12 list-none items-center gap-3 px-3 py-2 -outline-offset-3 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{index + 1}</span>
                  <span className="min-w-0 flex-1 font-bold leading-tight [overflow-wrap:anywhere]">{name}</span>
                  <span className="group-open:rotate-180"><ChevronDown /></span>
                </summary>
                <div className="space-y-4 border-t border-line p-3">
                  <Fields fields={fields} values={item.values} path={`${path}.${index}.`} tools={tools} />
                  {!fixed && (
                    <div className="flex flex-wrap gap-2 border-t border-line pt-3">
                      <button type="button" className="btn btn-secondary" disabled={tools.busy || index === 0} onClick={() => move(index, -1, name)}>Move up{named}</button>
                      <button type="button" className="btn btn-secondary" disabled={tools.busy || index === items.length - 1} onClick={() => move(index, 1, name)}>Move down{named}</button>
                      <button type="button" className="btn btn-danger" disabled={tools.busy} onClick={() => {
                        change((list) => list.filter(({ id }) => id !== item.id));
                        setAnnouncement(`${name} removed. Save to keep this change.`);
                      }}>Remove{named}</button>
                    </div>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      {!fixed && (
        <button type="button" className="btn btn-secondary mt-3" disabled={tools.busy || items.length >= maxItems}
          onClick={() => change((list) => [...list, { id: uuid(), open: true, values: emptyItem(fields) }])}>
          Add {itemName.toLowerCase()}
        </button>
      )}
    </section>
  );
}
