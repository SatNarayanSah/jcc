import { randomUUID } from 'node:crypto';
import { PDFiumLibrary } from '@hyzyla/pdfium';
import { Injectable, Logger } from '@nestjs/common';
import sharp from 'sharp';
import { DataSource } from 'typeorm';
import { invalid, isDbError, notFound } from '../common/errors.js';
import { Document, Notice } from '../entities.js';
import { MediaStorage } from '../media/storage.js';

const PREVIEW_SIZE = 1600;
const BAD_PDF = 'Choose a valid PDF. It may be damaged or protected with a password.';

/** Every stored file is named after the document, so the record needs no paths. */
export const DOCUMENT_FILES = {
  file: { key: (id: string) => `${id}.pdf`, type: 'application/pdf' },
  preview: { key: (id: string) => `${id}-page.webp`, type: 'image/webp' },
  thumbnail: { key: (id: string) => `${id}-page-thumb.webp`, type: 'image/webp' },
} as const;
export type DocumentVariant = keyof typeof DOCUMENT_FILES;

export const documentView = (document: Document) => ({
  id: document.id,
  name: document.name,
  url: `/api/v1/documents/${document.id}/file`,
  previewUrl: `/api/v1/documents/${document.id}/preview`,
  thumbnailUrl: `/api/v1/documents/${document.id}/thumbnail`,
  pages: document.pages,
  size: document.size,
  width: document.width,
  height: document.height,
});

/** Keeps letters of any script, and drops path and control characters. */
export function cleanName(original: string): string {
  // Multipart file names arrive as Latin-1 although browsers send UTF-8.
  const name = Buffer.from(original, 'latin1').toString('utf8').normalize('NFC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/["*/:<>?\\|]/g, ' ').replace(/\.pdf$/i, '').replace(/\s+/g, ' ').trim();
  return `${[...name].slice(0, 120).join('').trim() || 'document'}.pdf`;
}

@Injectable()
export class DocumentsService {
  private readonly logger = new Logger('Documents');

  constructor(private readonly db: DataSource, private readonly storage: MediaStorage) {}

  private get repo() {
    return this.db.getRepository(Document);
  }

  /** Stores the PDF unchanged, with a picture of its first page for lists and phones. */
  async create(data: Buffer, originalName: string): Promise<Document> {
    if (!data.subarray(0, 1024).includes('%PDF-')) throw invalid({ file: 'Choose a PDF file.' });
    const { pages, preview, thumbnail, width, height } = await this.readFirstPage(data);
    const document = this.repo.create({
      id: randomUUID(), name: cleanName(originalName), size: data.length, pages, width, height,
    });
    try {
      await this.storage.put(DOCUMENT_FILES.file.key(document.id), data);
      await this.storage.put(DOCUMENT_FILES.preview.key(document.id), preview);
      await this.storage.put(DOCUMENT_FILES.thumbnail.key(document.id), thumbnail);
      return await this.repo.save(document);
    } catch (error) {
      await this.removeFiles(document.id);
      throw error;
    }
  }

  /** PDFium runs inside WebAssembly, so a hostile file cannot reach the server. A new copy is used each time. */
  private async readFirstPage(data: Buffer) {
    const library = await PDFiumLibrary.init();
    try {
      const pdf = await library.loadDocument(data);
      try {
        const pages = pdf.getPageCount();
        const page = pdf.getPage(0);
        const size = page.getOriginalSize();
        const scale = PREVIEW_SIZE / Math.max(size.originalWidth, size.originalHeight);
        const bitmap = await page.render({ scale, render: 'bitmap', renderFormFields: true });
        const picture = sharp(bitmap.data, { raw: { width: bitmap.width, height: bitmap.height, channels: 4 } })
          .flatten({ background: '#ffffff' });
        return {
          pages, width: bitmap.width, height: bitmap.height,
          preview: await picture.clone().webp({ quality: 80 }).toBuffer(),
          thumbnail: await picture.clone().resize(640, 640, { fit: 'inside' }).webp({ quality: 74 }).toBuffer(),
        };
      } finally {
        pdf.destroy();
      }
    } catch {
      throw invalid({ file: BAD_PDF });
    } finally {
      library.destroy();
    }
  }

  async require(id: string): Promise<Document> {
    const document = await this.repo.findOneBy({ id });
    if (!document) throw invalid({ documentId: 'This PDF is no longer available. Upload it again.' });
    return document;
  }

  /** Public only while a published notice uses it. */
  async findServable(id: string, isAdmin: () => Promise<boolean>): Promise<Document> {
    const document = await this.repo.findOneBy({ id });
    if (!document) throw notFound('This PDF');
    const isPublic = await this.db.getRepository(Notice).existsBy({ documentId: id, status: 'published' });
    if (!isPublic && !(await isAdmin())) throw notFound('This PDF');
    return document;
  }

  /** The foreign key decides: a PDF still used by a notice refuses deletion. */
  async removeIfUnused(id: string): Promise<boolean> {
    try {
      const { affected } = await this.repo.delete({ id });
      if (!affected) return false;
    } catch (error) {
      if (isDbError(error, 'ER_ROW_IS_REFERENCED_2')) return false;
      throw error;
    }
    await this.removeFiles(id);
    return true;
  }

  async removeUnused(olderThan: Date): Promise<number> {
    const candidates = await this.repo.createQueryBuilder('d')
      .where('d.createdAt < :olderThan', { olderThan })
      .andWhere('NOT EXISTS (SELECT 1 FROM notices n WHERE n.document_id = d.id)')
      .getMany();
    let removed = 0;
    for (const { id } of candidates) if (await this.removeIfUnused(id)) removed += 1;
    return removed;
  }

  private async removeFiles(id: string) {
    for (const { key } of Object.values(DOCUMENT_FILES)) {
      await this.storage.remove(key(id)).catch(() => this.logger.warn(`Could not remove ${key(id)}; cleanup will retry.`));
    }
  }
}
