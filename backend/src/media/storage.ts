import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { isMissingTable } from '../common/errors.js';
import { config } from '../config.js';
import { DOCUMENT_FILES } from '../documents/document-files.js';
import { Document, Media, StoredFile } from '../entities.js';

/** Swap this implementation to move uploads to object storage later. */
export abstract class MediaStorage {
  /** Reports at startup whether uploads can be saved. */
  abstract check(): Promise<void>;
  abstract put(key: string, data: Buffer): Promise<void>;
  /** Resolves to null when the file is missing. */
  abstract open(key: string): Promise<{ stream: Readable; size: number } | null>;
  abstract remove(key: string): Promise<void>;
  abstract list(): Promise<{ key: string; modifiedAt: Date }[]>;
}

/** Keeps uploads in the database, so they survive every deploy and are the same on every server that uses it. */
@Injectable()
export class DatabaseStorage extends MediaStorage {
  private readonly logger = new Logger('Storage');

  constructor(private readonly db: DataSource) {
    super();
  }

  private get repo() {
    return this.db.getRepository(StoredFile);
  }

  async check() {
    try {
      const copied = await this.importFolder();
      if (copied) this.logger.log(`Copied ${copied} older file(s) from ${config.storageDir} into the database`);
      this.logger.log(`Uploads are kept in the database (${await this.repo.count()} files there now)`);
    } catch (error) {
      if (!isMissingTable(error)) throw error;
      this.logger.error('Uploads will fail: the table for files is missing. Run "npm run migrate", then restart.');
    }
  }

  async put(key: string, data: Buffer) {
    await this.repo.insert(this.repo.create({ key, data }));
  }

  async open(key: string) {
    const file = await this.repo.findOneBy({ key });
    if (!file) this.logger.warn(`The database lists ${key}, but its file is missing. Upload it again.`);
    return file && { stream: Readable.from(file.data, { objectMode: false }), size: file.data.length };
  }

  async remove(key: string) {
    await this.repo.delete({ key });
  }

  async list() {
    const files = await this.repo.find({ select: { key: true, createdAt: true } });
    return files.map(({ key, createdAt }) => ({ key, modifiedAt: createdAt }));
  }

  /** Earlier versions kept uploads in STORAGE_DIR. Copies the ones still in use; the folder itself is left alone. */
  async importFolder(): Promise<number> {
    const media = await this.db.getRepository(Media).find({ select: { id: true, storageKey: true, thumbnailKey: true } });
    const documents = await this.db.getRepository(Document).find({ select: { id: true } });
    const stored = new Set((await this.list()).map(({ key }) => key));
    const missing = [
      ...media.flatMap(({ storageKey, thumbnailKey }) => [storageKey, thumbnailKey]),
      ...documents.flatMap(({ id }) => Object.values(DOCUMENT_FILES).map(({ key }) => key(id))),
    ].filter((key) => !stored.has(key));
    let copied = 0;
    for (const key of missing) {
      const data = await readFile(join(config.storageDir, key)).catch(() => null);
      if (!data) continue;
      await this.repo.createQueryBuilder().insert().values(this.repo.create({ key, data })).orIgnore().execute();
      copied += 1;
    }
    return copied;
  }
}
