import { Injectable } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { type PageQuery, paginate } from '../common/dto.js';
import { invalid, notFound } from '../common/errors.js';
import { GalleryPhoto, Media } from '../entities.js';
import { imageView, MediaService } from '../media/media.service.js';

export const publicPhoto = (photo: GalleryPhoto) => ({
  id: String(photo.id), image: imageView(photo.media), caption: photo.caption,
});
export const adminPhoto = (photo: GalleryPhoto) => ({
  ...publicPhoto(photo), visible: photo.visible, sortOrder: photo.sortOrder,
});

@Injectable()
export class GalleryService {
  constructor(private readonly db: DataSource, private readonly media: MediaService) {}

  private get repo() {
    return this.db.getRepository(GalleryPhoto);
  }

  private listing() {
    return this.repo.createQueryBuilder('p').innerJoinAndSelect('p.media', 'media')
      .orderBy('p.sortOrder', 'ASC').addOrderBy('p.id', 'DESC');
  }

  listPublic(query: PageQuery) {
    return paginate(this.listing().where('p.visible = 1'), query, publicPhoto);
  }

  listAdmin(query: PageQuery & { visible?: 'true' | 'false' }) {
    const builder = this.listing();
    if (query.visible) builder.where('p.visible = :visible', { visible: query.visible === 'true' ? 1 : 0 });
    return paginate(builder, query, adminPhoto);
  }

  private async find(id: string): Promise<GalleryPhoto> {
    const photo = await this.repo.findOne({ where: { id }, relations: { media: true } });
    if (!photo) throw notFound('This photo');
    return photo;
  }

  /** New photos go first. Repeating the call for the same image returns the existing entry. */
  async create(dto: { mediaId: string; caption?: string; visible?: boolean }): Promise<GalleryPhoto> {
    await this.media.require(dto.mediaId, 'mediaId');
    const existing = await this.repo.findOne({ where: { mediaId: dto.mediaId }, relations: { media: true } });
    if (existing) return existing;
    const first = await this.repo.minimum('sortOrder');
    const photo = await this.repo.save(this.repo.create({
      mediaId: dto.mediaId, caption: dto.caption ?? '', visible: dto.visible ?? true, sortOrder: (first ?? 1) - 1,
    }));
    return this.find(photo.id);
  }

  async update(id: string, dto: { caption?: string; visible?: boolean; altText?: string }): Promise<GalleryPhoto> {
    const photo = await this.find(id);
    if (dto.caption !== undefined) photo.caption = dto.caption;
    if (dto.visible !== undefined) photo.visible = dto.visible;
    await this.db.transaction(async (tx) => {
      if (dto.altText !== undefined) {
        photo.media.altText = dto.altText;
        await tx.getRepository(Media).save(photo.media);
      }
      await tx.getRepository(GalleryPhoto).save(photo);
    });
    return photo;
  }

  async remove(id: string): Promise<void> {
    const photo = await this.find(id);
    await this.repo.delete({ id });
    await this.media.removeIfUnused(photo.mediaId);
  }

  /** Puts the given photos in the given order, using the places those same photos already hold. */
  async reorder(ids: string[]): Promise<void> {
    await this.db.transaction(async (tx) => {
      const repo = tx.getRepository(GalleryPhoto);
      const all = await repo.find({
        select: { id: true, sortOrder: true },
        order: { sortOrder: 'ASC', id: 'DESC' },
        lock: { mode: 'pessimistic_write' },
      });
      const wanted = new Set(ids);
      if (all.filter((photo) => wanted.has(String(photo.id))).length !== ids.length) {
        throw invalid({ ids: 'The photo list has changed. Refresh and try again.' });
      }
      const next = [...ids];
      const order = all.map((photo) => (wanted.has(String(photo.id)) ? next.shift()! : String(photo.id)));
      const current = new Map(all.map((photo) => [String(photo.id), photo.sortOrder]));
      for (const [index, id] of order.entries()) {
        if (current.get(id) !== index) await repo.update({ id: In([id]) }, { sortOrder: index });
      }
    });
  }
}
