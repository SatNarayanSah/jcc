import { readFile } from 'node:fs/promises';
import { Injectable, Logger } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { ApiError, type FieldErrors, invalid, isMissingTable, isStillReferenced, notFound } from '../common/errors.js';
import { Media, SiteContent, SiteContentImage } from '../entities.js';
import { imageView, MediaService } from '../media/media.service.js';
import { INITIAL } from './content.initial.js';
import { type ContentField, type ContentSection, ICONS, SECTIONS } from './content.schema.js';

type Values = Record<string, unknown>;
type Images = Map<string, { altText?: string; path: string }>;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
// Compiled files live in dist/src/content/.
const INITIAL_IMAGES = new URL('../../../initial-images/', import.meta.url);

const isObject = (value: unknown): value is Values => typeof value === 'object' && value !== null && !Array.isArray(value);
const sectionFor = (key: string): ContentSection => {
  const section = SECTIONS.find((candidate) => candidate.key === key);
  if (!section) throw notFound('This page');
  return section;
};
const slugify = (text: string) =>
  text.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-$/, '');

/** Returns only described fields, with a value for each, whatever was stored or arrives. Images become ids. */
function shape(fields: ContentField[], stored: Values): Values {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }) => {
    const value = stored[name];
    if (kind === 'list') return [name, Array.isArray(value) ? value.filter(isObject).map((item) => shape(inner, item)) : []];
    if (kind === 'image') return [name, typeof value === 'string' ? value : null];
    return [name, typeof value === 'string' ? value : ''];
  }));
}

/** Replaces every image value, at any depth. */
function mapImages(fields: ContentField[], values: Values, replace: (value: unknown) => unknown): Values {
  return Object.fromEntries(fields.map(({ name, kind, fields: inner = [] }) => [name,
    kind === 'list' ? ((values[name] ?? []) as Values[]).map((item) => mapImages(inner, item, replace))
      : kind === 'image' ? replace(values[name]) : values[name]]));
}

function problemWith(field: ContentField, value: string): string {
  if (!value) return field.required ? (field.kind === 'icon' ? 'Choose an icon.' : 'Fill this in.') : '';
  if (field.max && value.length > field.max) return `Use at most ${field.max} characters.`;
  switch (field.kind) {
    case 'icon': return (ICONS as readonly string[]).includes(value) ? '' : 'Choose a listed icon.';
    case 'email': return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter a valid email address.';
    case 'phone': return /^\+?[\d\s().-]{7,}$/.test(value) ? '' : 'Enter a valid phone number.';
    case 'url': return isWebAddress(value) ? '' : 'Enter a full address that starts with https://.';
    case 'link': return /^\/(?![/\\])\S*$/.test(value) || isWebAddress(value) ? '' : 'Enter a page such as /courses, or a full address that starts with https://.';
    default: return '';
  }
}
const isWebAddress = (value: string) => /^https?:\/\/[^\s]+$/i.test(value) && URL.canParse(value);

/** Checks what staff sent. Problems are named by path, such as `items.0.name`. */
function check(fields: ContentField[], input: unknown, at: string, errors: FieldErrors, images: Images): Values {
  const source = isObject(input) ? input : {};
  for (const name of Object.keys(source)) {
    if (!fields.some((field) => field.name === name)) errors[at + name] = 'This field is not supported.';
  }
  const result: Values = {};
  for (const field of fields) {
    const path = at + field.name;
    const value = source[field.name];
    if (field.kind === 'image') {
      const id = isObject(value) ? value.id : null;
      if (value && (typeof id !== 'string' || !UUID.test(id))) errors[path] = 'Choose an uploaded image.';
      else if (typeof id === 'string') {
        const altText = (value as Values).altText;
        if (altText !== undefined && (typeof altText !== 'string' || altText.length > 300)) errors[path] = 'The description can be at most 300 characters.';
        else images.set(id, { path, ...(typeof altText === 'string' && { altText: altText.trim() }) });
      }
      result[field.name] = id ?? null;
    } else if (field.kind === 'list') {
      const items = Array.isArray(value) ? value : [];
      if (value !== undefined && !Array.isArray(value)) errors[path] = 'This must be a list.';
      if (items.length > field.maxItems!) errors[path] = `At most ${field.maxItems} are possible.`;
      else result[field.name] = items.map((item, index) => check(field.fields!, item, `${path}.${index}.`, errors, images));
    } else {
      if (value !== undefined && typeof value !== 'string') errors[path] = 'This must be text.';
      const typed = typeof value === 'string' ? value : '';
      const clean = field.kind === 'text' ? typed.replace(/\r\n?/g, '\n').trim() : typed.replace(/\s+/g, ' ').trim();
      const problem = problemWith(field, clean);
      if (problem) errors[path] ??= problem;
      result[field.name] = clean;
    }
  }
  return result;
}

/** Gives new items an address made from their name. Existing addresses never change, so links keep working. */
function fillKeys(fields: ContentField[], values: Values, before: Values, errors: FieldErrors) {
  for (const list of fields) {
    if (list.kind !== 'list' || !list.fields!.some(({ kind }) => kind === 'key')) continue;
    const items = values[list.name] as { slug: string; name?: string }[] | undefined;
    const known = ((before[list.name] ?? []) as { slug: string }[]).map(({ slug }) => slug);
    if (!items) continue;
    if (list.fixed) {
      if (items.map(({ slug }) => slug).join() !== known.join()) errors[list.name] = 'These cannot be added, removed or moved.';
      continue;
    }
    const taken = new Set<string>();
    for (const item of items) {
      const base = known.includes(item.slug) ? item.slug : slugify(item.name ?? '') || 'item';
      let slug = base;
      for (let copy = 2; taken.has(slug) || (slug !== item.slug && known.includes(slug)); copy += 1) slug = `${base}-${copy}`;
      taken.add(slug);
      item.slug = slug;
    }
  }
}

@Injectable()
export class ContentService {
  private readonly logger = new Logger('Content');

  constructor(private readonly db: DataSource, private readonly media: MediaService) {}

  /** Before the tables exist the site still shows its first words, only without pictures. */
  private async rows(): Promise<Map<string, SiteContent>> {
    try {
      return new Map((await this.db.getRepository(SiteContent).find()).map((row) => [row.key, row]));
    } catch (error) {
      if (!isMissingTable(error)) throw error;
      this.logger.warn('The content tables are missing. Run "npm run migrate".');
      return new Map();
    }
  }

  private async load(sections: ContentSection[]) {
    const rows = await this.rows();
    const shaped = sections.map((section) => ({
      section, version: rows.get(section.key)?.version ?? 0,
      // Fields added in a later release start with their first words.
      values: shape(section.fields, { ...INITIAL[section.key], ...rows.get(section.key)?.data }),
    }));
    const ids = new Set<string>();
    for (const { section, values } of shaped) mapImages(section.fields, values, (id) => typeof id === 'string' && ids.add(id));
    const media = new Map(ids.size ? (await this.db.getRepository(Media).findBy({ id: In([...ids]) })).map((item) => [item.id, imageView(item)]) : []);
    return shaped.map(({ section, version, values }) => ({
      section, version, data: mapImages(section.fields, values, (id) => media.get(id as string) ?? null),
    }));
  }

  /** Everything the website needs, by section. */
  async readAll() {
    return Object.fromEntries((await this.load(SECTIONS)).map(({ section, data }) => [section.key, data]));
  }

  /** One section with the description of its form. */
  async readForStaff(key: string) {
    const [{ section, version, data }] = await this.load([sectionFor(key)]);
    return { ...section, icons: ICONS, version, data };
  }

  /** Every section with its form and values, for the page editor. */
  async listForStaff() {
    return (await this.load(SECTIONS)).map(({ section, version, data }) => ({ ...section, icons: ICONS, version, data }));
  }

  async save(key: string, version: unknown, input: unknown) {
    const section = sectionFor(key);
    const errors: FieldErrors = {};
    const images: Images = new Map();
    const values = check(section.fields, input, '', errors, images);
    const [before] = await this.load([section]);
    fillKeys(section.fields, values, before.data, errors);
    if (images.size) {
      const found = new Set((await this.db.getRepository(Media).findBy({ id: In([...images.keys()]) })).map(({ id }) => id));
      for (const [id, { path }] of images) if (!found.has(id)) errors[path] = 'This image is no longer available. Upload it again.';
    }
    if (Object.keys(errors).length) throw invalid(errors);

    let released: string[] = [];
    try {
      await this.db.transaction(async (tx) => {
        const contents = tx.getRepository(SiteContent);
        const links = tx.getRepository(SiteContentImage);
        const row = await contents.findOne({ where: { key }, lock: { mode: 'pessimistic_write' } });
        if ((row?.version ?? 0) !== version) {
          throw new ApiError(409, 'content_changed', 'Someone else changed this page while you were editing. Copy your changes, then reload the page.');
        }
        await contents.save(row ? Object.assign(row, { data: values, version: row.version + 1 }) : contents.create({ key, data: values, version: 1 }));
        released = (await links.findBy({ contentKey: key })).map(({ mediaId }) => mediaId).filter((id) => !images.has(id));
        await links.delete({ contentKey: key });
        if (images.size) await links.insert([...images.keys()].map((mediaId) => ({ contentKey: key, mediaId })));
        for (const [id, { altText }] of images) if (altText !== undefined) await tx.getRepository(Media).update({ id }, { altText });
      });
    } catch (error) {
      if (isStillReferenced(error)) throw invalid({ [[...images.values()][0].path]: 'An image is no longer available. Upload it again.' });
      throw error;
    }
    for (const id of released) await this.media.removeIfUnused(id);
    return this.readForStaff(key);
  }

  /** Stores the first words and pictures of every section the database does not have yet. Never changes saved ones. */
  async setUp(): Promise<void> {
    try {
      await this.db.getRepository(SiteContent).count();
    } catch (error) {
      if (!isMissingTable(error)) throw error;
      return this.logger.warn('The content tables are missing, so website images are not shown. Run "npm run migrate", then restart.');
    }
    const rows = await this.rows();
    const missing = SECTIONS.filter(({ key }) => !rows.has(key));
    // One picture can be used in several places but is stored once.
    const stored = new Map<string, string>();
    for (const { key, fields } of missing) {
      const files = new Set<string>();
      const nameOf = (value: unknown) => (isObject(value) && typeof value.file === 'string' ? value.file : null);
      mapImages(fields, INITIAL[key], (value) => nameOf(value) && files.add(nameOf(value)!));
      for (const name of files) {
        if (!stored.has(name)) stored.set(name, (await this.media.create(await readFile(new URL(name, INITIAL_IMAGES)), '')).id);
      }
      const data = shape(fields, mapImages(fields, INITIAL[key], (value) => stored.get(nameOf(value) ?? '') ?? null));
      await this.db.transaction(async (tx) => {
        await tx.getRepository(SiteContent).save(tx.getRepository(SiteContent).create({ key, data, version: 1 }));
        if (files.size) await tx.getRepository(SiteContentImage).insert([...files].map((name) => ({ contentKey: key, mediaId: stored.get(name)! })));
      });
    }
    if (missing.length) this.logger.log(`Stored the first version of: ${missing.map(({ key }) => key).join(', ')}`);
  }
}
