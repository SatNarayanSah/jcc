import { type RequestError } from '@/lib/client-api';
import type { ContentField, ContentSection, ImageInfo, SiteContent } from '@/lib/types';
import { uploadImage } from '@/lib/upload';
import { uuid } from '@/lib/uuid';

/** A picture as it stands in the form: stored already, or chosen and waiting for Save. */
export interface Picture { image: ImageInfo | null; file?: File; preview?: string; altText: string }
export interface Item { id: string; open: boolean; values: Values }
export type Value = string | Picture | null | Item[];
export type Values = Record<string, Value>;
/** All sections by key. A path such as `courses.items.0.name` starts with the section. */
export type Root = Record<string, Values>;
export type Errors = Record<string, string>;

/** Stored data to form values. */
export function toForm(fields: ContentField[], data: Record<string, unknown>): Values {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }): [string, Value] => {
    const value = data[name];
    if (kind === 'list') return [name, (value as Record<string, unknown>[]).map((item) => ({ id: uuid(), open: false, values: toForm(inner, item) }))];
    if (kind === 'image') return [name, value ? { image: value as ImageInfo, altText: (value as ImageInfo).altText } : null];
    return [name, value as string];
  }));
}

export const emptyItem = (fields: ContentField[]): Values =>
  Object.fromEntries(fields.map(({ name, kind }) => [name, kind === 'image' ? null : kind === 'list' ? [] : kind === 'icon' ? 'book' : '']));

/** Form values to what the API stores. Every picture must be uploaded by now. */
export function toData(fields: ContentField[], values: Values): Record<string, unknown> {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }) => {
    const value = values[name];
    if (kind === 'list') return [name, (value as Item[]).map((item) => toData(inner, item.values))];
    if (kind === 'image') return [name, value && { id: (value as Picture).image!.id, altText: (value as Picture).altText }];
    return [name, value];
  }));
}

/** Form values to what the pages draw, waiting pictures included. */
function toPreview(fields: ContentField[], values: Values, id = ''): Record<string, unknown> {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }) => {
    const value = values[name];
    if (kind === 'list') return [name, (value as Item[]).map((item) => toPreview(inner, item.values, item.id))];
    if (kind === 'image') {
      const picture = value as Picture | null;
      if (!picture?.preview) return [name, picture?.image ?? null];
      return [name, { id: picture.preview, url: picture.preview, thumbnailUrl: picture.preview, altText: picture.altText, width: 640, height: 480 }];
    }
    // A new item gets its address when it is saved.
    if (kind === 'key') return [name, value || id];
    return [name, value];
  }));
}
export const toSite = (sections: ContentSection[], root: Root) =>
  Object.fromEntries(sections.map(({ key, fields }) => [key, toPreview(fields, root[key])])) as unknown as SiteContent;

/** Uploads waiting pictures one by one. `store` runs after each, so a retry never sends one twice. */
export async function uploadAll(fields: ContentField[], values: Values, path: string, store: (path: string, picture: Picture) => void): Promise<Values> {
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
        if (fieldErrors?.file) throw Object.assign(error as RequestError, { fieldErrors: { [path + name]: fieldErrors.file } });
        throw error;
      }
    }
  }
  return done;
}

function replaceIn(values: Values, [name, index, ...rest]: string[], change: (value: Value) => Value): Values {
  if (index === undefined) return { ...values, [name]: change(values[name]) };
  return { ...values, [name]: (values[name] as Item[]).map((item, at) => (at === Number(index) ? { ...item, values: replaceIn(item.values, rest, change) } : item)) };
}
/** Returns a copy with the value at `path` changed. */
export function replaceAt(root: Root, path: string, change: (value: Value) => Value): Root {
  const [key, ...rest] = path.split('.');
  return { ...root, [key]: replaceIn(root[key], rest, change) };
}

export function valueAt(root: Root, path: string): Value | undefined {
  const [key, ...rest] = path.split('.');
  let values: Values | undefined = root[key];
  let value: Value | undefined;
  for (const step of rest) {
    if (Array.isArray(value)) {
      values = value[Number(step)]?.values;
      value = undefined;
    } else value = values?.[step];
  }
  return value;
}

/** The description of the field at `path`. */
export function fieldAt(sections: ContentSection[], path: string): ContentField | undefined {
  const [key, ...rest] = path.split('.').filter((step) => !/^\d+$/.test(step));
  let fields = sections.find((section) => section.key === key)?.fields;
  let field: ContentField | undefined;
  for (const step of rest) {
    field = fields?.find(({ name }) => name === step);
    fields = field?.fields;
  }
  return field;
}

/** Turns a field of lib/website-parts.ts into real paths: `pages.items[about].title` into `pages.items.3.title`. */
export function expand(pattern: string, root: Root): string[] {
  const match = /^(\w+)\.(\w+)\[([\w*-]+)\]\.(\w+)$/.exec(pattern);
  if (!match) return [pattern];
  const [, key, list, slug, name] = match;
  return (root[key][list] as Item[]).flatMap((item, index) => (slug === '*' || item.values.slug === slug ? [`${key}.${list}.${index}.${name}`] : []));
}
