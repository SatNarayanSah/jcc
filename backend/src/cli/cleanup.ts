import 'reflect-metadata';
import { createDataSource } from '../data-source.js';
import { DocumentsService } from '../documents/documents.service.js';
import { MediaService } from '../media/media.service.js';
import { DatabaseStorage } from '../media/storage.js';

const db = await createDataSource().initialize();
try {
  const storage = new DatabaseStorage(db);
  const { images, documents, files } = await new MediaService(db, storage, new DocumentsService(db, storage)).cleanUp();
  console.log(`Removed ${images} unused image(s), ${documents} unused PDF(s) and ${files} stray file(s) older than 24 hours.`);
} finally {
  await db.destroy();
}
