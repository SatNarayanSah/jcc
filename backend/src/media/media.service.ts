import { randomUUID } from 'node:crypto';
import { Injectable, Logger, type OnApplicationShutdown } from '@nestjs/common';
import sharp, { type OutputInfo } from 'sharp';
import { DataSource, In, LessThan } from 'typeorm';
import { invalid, isStillReferenced, notFound } from '../common/errors.js';
import { DocumentsService } from '../documents/documents.service.js';
import { Document, GalleryPhoto, Media, Notice, Session, SiteContentImage } from '../entities.js';
import { MediaStorage } from './storage.js';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const MAX_PIXELS = 40_000_000;
const DAY_MS = 86_400_000;
const BAD_IMAGE = 'Choose a valid JPEG, PNG or WebP image.';

export const imageView = (media: Media) => ({
  id: media.id,
  url: `/api/v1/media/${media.id}/image`,
  thumbnailUrl: `/api/v1/media/${media.id}/thumbnail`,
  altText: media.altText,
  width: media.width,
  height: media.height,
});
export type ImageView = ReturnType<typeof imageView>;

function hasImageSignature(data: Buffer): boolean {
  const hex = data.subarray(0, 8).toString('hex');
  return hex.startsWith('ffd8ff')
    || hex === '89504e470d0a1a0a'
    || (data.toString('latin1', 0, 4) === 'RIFF' && data.toString('latin1', 8, 12) === 'WEBP');
}

@Injectable()
export class MediaService implements OnApplicationShutdown {
  private readonly logger = new Logger('Media');
  private timer?: NodeJS.Timeout;

  constructor(
    private readonly db: DataSource, private readonly storage: MediaStorage, private readonly documents: DocumentsService,
  ) {}

  /** Re-encodes to WebP, which drops metadata and anything hidden in the original file. */
  async create(data: Buffer, altText: string): Promise<Media> {
    if (!hasImageSignature(data)) throw invalid({ file: BAD_IMAGE });
    let full: { data: Buffer; info: OutputInfo };
    let thumbnail: Buffer;
    try {
      const source = sharp(data, { limitInputPixels: MAX_PIXELS, failOn: 'error' }).rotate();
      full = await source.clone().resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
      thumbnail = await source.clone().resize(640, 640, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 74 }).toBuffer();
    } catch {
      throw invalid({ file: `${BAD_IMAGE} It may be damaged or larger than 40 megapixels.` });
    }

    const id = randomUUID();
    const media = this.db.getRepository(Media).create({
      id, storageKey: `${id}.webp`, thumbnailKey: `${id}-thumb.webp`, mimeType: 'image/webp',
      size: full.data.length, width: full.info.width, height: full.info.height, altText,
    });
    try {
      await this.storage.put(media.storageKey, full.data);
      await this.storage.put(media.thumbnailKey, thumbnail);
      return await this.db.getRepository(Media).save(media);
    } catch (error) {
      await this.removeFiles(media);
      throw error;
    }
  }

  async require(id: string, field: string): Promise<Media> {
    const media = await this.db.getRepository(Media).findOneBy({ id });
    if (!media) throw invalid({ [field]: 'This image is no longer available. Upload it again.' });
    return media;
  }

  /** Public only while a visible photo, a published notice or the website itself uses the image. */
  async findServable(id: string, isAdmin: () => Promise<boolean>): Promise<Media> {
    const media = await this.db.getRepository(Media).findOneBy({ id });
    if (!media) throw notFound('This image');
    const isPublic = await this.db.getRepository(GalleryPhoto).existsBy({ mediaId: id, visible: true })
      || await this.db.getRepository(Notice).existsBy({ imageId: id, status: 'published' })
      || await this.db.getRepository(SiteContentImage).existsBy({ mediaId: id });
    if (!isPublic && !(await isAdmin())) throw notFound('This image');
    return media;
  }

  /** The foreign keys decide: a referenced image refuses deletion, so its files stay. */
  async removeIfUnused(id: string): Promise<boolean> {
    const media = await this.db.getRepository(Media).findOneBy({ id });
    if (!media) return false;
    try {
      await this.db.getRepository(Media).delete({ id });
    } catch (error) {
      if (isStillReferenced(error)) return false;
      throw error;
    }
    await this.removeFiles(media);
    return true;
  }

  private async removeFiles(media: Media) {
    for (const key of [media.storageKey, media.thumbnailKey]) {
      await this.storage.remove(key).catch(() => this.logger.warn(`Could not remove ${key}; cleanup will retry.`));
    }
  }

  /** Removes uploads nobody attached within a day, files without a record, and dead sessions. */
  async cleanUp(olderThan = new Date(Date.now() - DAY_MS)): Promise<{ images: number; documents: number; files: number }> {
    const candidates = await this.db.getRepository(Media).createQueryBuilder('m')
      .where('m.createdAt < :olderThan', { olderThan })
      .andWhere('NOT EXISTS (SELECT 1 FROM notices n WHERE n.image_id = m.id)')
      .andWhere('NOT EXISTS (SELECT 1 FROM gallery_photos g WHERE g.media_id = m.id)')
      .andWhere('NOT EXISTS (SELECT 1 FROM site_content_images c WHERE c.media_id = m.id)')
      .getMany();
    let images = 0;
    for (const { id } of candidates) if (await this.removeIfUnused(id)) images += 1;
    const documents = await this.documents.removeUnused(olderThan);

    const old = (await this.storage.list()).filter((file) => file.modifiedAt < olderThan).map((file) => file.key);
    let files = 0;
    for (let at = 0; at < old.length; at += 500) {
      const keys = old.slice(at, at + 500);
      const known = await this.db.getRepository(Media).findBy([{ storageKey: In(keys) }, { thumbnailKey: In(keys) }]);
      const kept = new Set(known.flatMap((media) => [media.storageKey, media.thumbnailKey]));
      const documentIds = new Set((await this.db.getRepository(Document).findBy({ id: In(keys.map((key) => key.slice(0, 36))) })).map(({ id }) => id));
      for (const key of keys) {
        // A document's files all start with its 36-character id.
        if (!kept.has(key) && !documentIds.has(key.slice(0, 36))) {
          await this.storage.remove(key);
          files += 1;
        }
      }
    }
    await this.db.getRepository(Session).delete({ expiresAt: LessThan(new Date()) });
    return { images, documents, files };
  }

  scheduleCleanup() {
    const run = () => this.cleanUp().catch((error: Error) => this.logger.error(`Cleanup failed: ${error.name}`));
    void run();
    this.timer = setInterval(run, 3_600_000);
    this.timer.unref();
  }

  onApplicationShutdown() {
    clearInterval(this.timer);
  }
}
