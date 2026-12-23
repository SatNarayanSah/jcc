import 'reflect-metadata';
import { createDataSource } from '../data-source.js';
import { MediaService } from '../media/media.service.js';
import { LocalStorage } from '../media/storage.js';

const db = await createDataSource().initialize();
try {
  const { images, files } = await new MediaService(db, new LocalStorage()).cleanUp();
  console.log(`Removed ${images} unused image(s) and ${files} stray file(s) older than 24 hours.`);
} finally {
  await db.destroy();
}
