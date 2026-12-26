'use client';

import { type ChangeEvent, useState } from 'react';
import type { ContentField, IconName } from '@/lib/types';
import { fileProblem, IMAGE_TYPES } from '@/lib/upload';
import { uuid } from '@/lib/uuid';
import { Dropdown } from '../../dropdown';
import { Field } from '../../field';
import { ChevronDown, NamedIcon } from '../../icons';
import { emptyItem, type Errors, type Item, type Picture, type Value, type Values } from './form';

export interface Tools {
  errors: Errors; busy: boolean; icons: IconName[];
  set: (path: string, change: (value: Value) => Value) => void;
  setOpen: (path: string, id: string, open: boolean) => void;
  setProblem: (path: string, problem: string) => void;
  preview: (file: File) => string;
}

const ICON_LABELS: Record<IconName, string> = {
  book: 'Book', cap: 'Graduation cap', calendar: 'Calendar', clock: 'Clock', code: 'Computer', mail: 'Letter', people: 'People',
  phone: 'Phone', place: 'Map pin', question: 'Question mark', send: 'Paper plane', sprout: 'Plant',
};

/** One field. `data-path` lets the editor find it, and tells the preview what to highlight. */
export function AnyField({ field, path, value, tools }: { field: ContentField; path: string; value: Value; tools: Tools }) {
  const props = { field, path, tools };
  return (
    <div data-path={path}>
      {field.kind === 'list' ? <ListField {...props} items={value as Item[]} />
        : field.kind === 'image' ? <PictureField {...props} picture={value as Picture | null} />
          : <TextField {...props} value={value as string} />}
    </div>
  );
}

const INPUT_TYPES: Partial<Record<ContentField['kind'], string>> = { email: 'email', phone: 'tel', url: 'url' };

function TextField({ field: { label, kind, hint, max = 0, required }, path, value, tools }: { field: ContentField; path: string; value: string; tools: Tools }) {
  const change = (next: string) => tools.set(path, () => next);
  return (
    <Field name={path} label={label} hint={hint} optional={!required} error={tools.errors[path]}>
      {(control) => {
        if (kind === 'icon') {
          return (
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ember text-white"><NamedIcon name={value as IconName} /></span>
              <Dropdown {...control} label={label} className="min-w-0 flex-1" value={value} onChange={change} options={tools.icons.map((name) => ({ value: name, label: ICON_LABELS[name] ?? name }))} />
            </div>
          );
        }
        const shared = { ...control, value, maxLength: max || undefined, required, className: 'input', onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(event.target.value) };
        return kind === 'text' ? <textarea {...shared} rows={max > 1000 ? 6 : 3} /> : <input {...shared} type={INPUT_TYPES[kind] ?? 'text'} />;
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
    <fieldset className="space-y-3 rounded-lg border border-line p-3">
      <legend className="px-1 font-semibold">{label}</legend>
      {source ? <img src={source} alt={picture?.altText || `Current picture: ${label}`} className="max-h-40 w-full rounded-md bg-leaf object-contain" />
        : <p className="rounded-md bg-leaf p-3 text-center text-muted">No picture yet</p>}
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
    </fieldset>
  );
}

function ListField({ field, path, items, tools }: { field: ContentField; path: string; items: Item[]; tools: Tools }) {
  const { label, itemName = 'Item', fields = [], maxItems = 1 } = field;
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
      <h3 className="mb-2 font-semibold">{label}</h3>
      {tools.errors[path] && <p className="mb-2 text-problem">{tools.errors[path]}</p>}
      <p role="status" className="sr-only">{announcement}</p>
      <ol className="space-y-2">
        {items.map((item, index) => {
          const name = (item.values[titleField] as string) || `New ${itemName.toLowerCase()}`;
          const named = <span className="sr-only"> {name}</span>;
          return (
            <li key={item.id} data-path={`${path}.${index}`}>
              <details open={item.open} className="group/item rounded-lg border border-line" onToggle={(event) => tools.setOpen(path, item.id, event.currentTarget.open)}>
                <summary className="flex min-h-12 list-none items-center gap-3 px-3 py-2 -outline-offset-3 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{index + 1}</span>
                  <span className="min-w-0 flex-1 font-bold leading-tight [overflow-wrap:anywhere]">{name}</span>
                  <span className="group-open/item:rotate-180"><ChevronDown /></span>
                </summary>
                <div className="space-y-4 border-t border-line p-3">
                  {fields.filter(({ kind }) => kind !== 'key').map((inner) => (
                    <AnyField key={inner.name} field={inner} path={`${path}.${index}.${inner.name}`} value={(item.values as Values)[inner.name]} tools={tools} />
                  ))}
                  <div className="flex flex-wrap gap-2 border-t border-line pt-3">
                    <button type="button" className="btn btn-secondary" disabled={tools.busy || index === 0} onClick={() => move(index, -1, name)}>Move up{named}</button>
                    <button type="button" className="btn btn-secondary" disabled={tools.busy || index === items.length - 1} onClick={() => move(index, 1, name)}>Move down{named}</button>
                    <button type="button" className="btn btn-danger" disabled={tools.busy} onClick={() => {
                      change((list) => list.filter(({ id }) => id !== item.id));
                      setAnnouncement(`${name} deleted. Save to keep this change.`);
                    }}>Delete{named}</button>
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn btn-primary mt-3" disabled={tools.busy || items.length >= maxItems}
        onClick={() => change((list) => [...list, { id: uuid(), open: true, values: emptyItem(fields) }])}>
        Add {itemName.toLowerCase()}
      </button>
    </section>
  );
}
