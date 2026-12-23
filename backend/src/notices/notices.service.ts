import { randomBytes } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { DataSource, type SelectQueryBuilder } from 'typeorm';
import { contains, paginate } from '../common/dto.js';
import { invalid, isDbError, notFound } from '../common/errors.js';
import { DocumentsService } from '../documents/documents.service.js';
import { Media, Notice } from '../entities.js';
import { MediaService } from '../media/media.service.js';
import {
  type AdminNoticeQuery, adminNoticeSummary, type CreateNoticeInput, noticeSummary, type PublicNoticeQuery,
  REQUIRED_NOTICE_FIELDS, type UpdateNoticeDto,
} from './notices.dto.js';

export function slugify(title: string): string {
  const slug = title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-+|-+$/g, '');
  // Titles written entirely in Devanagari have no Latin letters to build an address from.
  return slug || 'notice';
}

@Injectable()
export class NoticesService {
  constructor(private readonly db: DataSource, private readonly media: MediaService, private readonly documents: DocumentsService) {}

  private get repo() {
    return this.db.getRepository(Notice);
  }

  private filtered(query: PublicNoticeQuery): SelectQueryBuilder<Notice> {
    const builder = this.repo.createQueryBuilder('n').leftJoinAndSelect('n.image', 'image').leftJoinAndSelect('n.document', 'document').where('1 = 1');
    if (query.category) builder.andWhere('n.category = :category', { category: query.category });
    if (query.q) builder.andWhere('(n.title LIKE :q OR n.summary LIKE :q)', { q: contains(query.q) });
    return builder;
  }

  listPublic(query: PublicNoticeQuery) {
    const builder = this.filtered(query).andWhere("n.status = 'published'")
      .orderBy('n.pinned', 'DESC').addOrderBy('n.publishedAt', 'DESC').addOrderBy('n.id', 'DESC');
    return paginate(builder, query, noticeSummary);
  }

  listAdmin(query: AdminNoticeQuery) {
    const builder = this.filtered(query).orderBy('n.createdAt', 'DESC').addOrderBy('n.id', 'DESC');
    if (query.status) builder.andWhere('n.status = :status', { status: query.status });
    return paginate(builder, query, adminNoticeSummary);
  }

  async findPublic(slug: string): Promise<Notice> {
    const notice = await this.repo.findOne({ where: { slug, status: 'published' }, relations: { image: true, document: true } });
    if (!notice) throw notFound('This notice');
    return notice;
  }

  async find(id: string): Promise<Notice> {
    const notice = await this.repo.findOne({ where: { id }, relations: { image: true, document: true } });
    if (!notice) throw notFound('This notice');
    return notice;
  }

  async create(input: UpdateNoticeDto): Promise<Notice> {
    const missing = Object.entries(REQUIRED_NOTICE_FIELDS)
      .filter(([field]) => input[field as keyof typeof REQUIRED_NOTICE_FIELDS] === undefined);
    if (missing.length) throw invalid(Object.fromEntries(missing));
    const dto = input as CreateNoticeInput;
    const notice = this.repo.create({ status: 'draft', pinned: false, publishedAt: null, imageId: null, documentId: null });
    await this.apply(notice, dto);
    const base = slugify(dto.title);
    for (let attempt = 0; ; attempt += 1) {
      notice.slug = attempt === 0 ? base : `${base}-${randomBytes(3).toString('hex')}`;
      try {
        await this.repo.save(notice);
        return await this.find(notice.id);
      } catch (error) {
        if (!isDbError(error, 'ER_DUP_ENTRY') || attempt >= 5) throw error;
      }
    }
  }

  /** The slug never changes, so shared links keep working after a title edit. */
  async update(id: string, dto: UpdateNoticeDto): Promise<Notice> {
    const notice = await this.find(id);
    const { imageId: previousImage, documentId: previousDocument } = notice;
    await this.apply(notice, dto);
    await this.repo.save(notice);
    if (previousImage && previousImage !== notice.imageId) await this.media.removeIfUnused(previousImage);
    if (previousDocument && previousDocument !== notice.documentId) await this.documents.removeIfUnused(previousDocument);
    return this.find(id);
  }

  async remove(id: string): Promise<void> {
    const notice = await this.find(id);
    await this.repo.delete({ id });
    if (notice.imageId) await this.media.removeIfUnused(notice.imageId);
    if (notice.documentId) await this.documents.removeIfUnused(notice.documentId);
  }

  private async apply(notice: Notice, dto: UpdateNoticeDto): Promise<void> {
    const { imageId, imageAltText, documentId, publishedAt, ...fields } = dto;
    if (publishedAt) {
      const date = new Date(publishedAt);
      if (date.getTime() > Date.now() + 60_000) {
        throw invalid({ publishedAt: 'The publication date cannot be in the future.' });
      }
      notice.publishedAt = date;
    } else if (publishedAt === null) {
      notice.publishedAt = null;
    }
    if (imageId !== undefined) {
      notice.image = imageId ? await this.media.require(imageId, 'imageId') : null;
      notice.imageId = imageId;
    }
    if (documentId !== undefined) {
      notice.document = documentId ? await this.documents.require(documentId) : null;
      notice.documentId = documentId;
    }
    if (imageAltText !== undefined && notice.image) {
      notice.image.altText = imageAltText;
      await this.db.getRepository(Media).save(notice.image);
    }
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) Object.assign(notice, { [key]: value });
    }
    // Set on first publication, then kept through archiving and republishing.
    if (notice.status === 'published') notice.publishedAt ??= new Date();
  }
}
