import 'reflect-metadata';
import sharp from 'sharp';
import { config } from '../config.js';
import { createDataSource } from '../data-source.js';
import { DocumentsService } from '../documents/documents.service.js';
import { GalleryPhoto, Notice } from '../entities.js';
import { GalleryService } from '../gallery/gallery.service.js';
import { MediaService } from '../media/media.service.js';
import { DatabaseStorage } from '../media/storage.js';
import { NoticesService } from '../notices/notices.service.js';
import { samplePdf } from './sample-pdf.js';

// Obvious sample content for local development. Never real college news.
const NOTICES = [
  ['Demo: How notices look on this site', 'general', true, 'A pinned sample notice. Replace it with a real one from the admin area.'],
  ['Demo: Sample exam routine notice', 'exam', false, 'Shows how an exam notice appears in the list.'],
  ['Demo: Sample admission notice', 'admission', false, 'Shows how an admission notice appears in the list.'],
  ['Demo: A deliberately long notice title that wraps over several lines on a small phone without being cut off', 'event', false, 'Checks that long titles wrap.'],
  ['Demo: नमुना सूचना (sample in Nepali)', 'general', false, 'नेपाली पाठ कसरी देखिन्छ भन्ने जाँच।'],
] as const;

if (config.production) throw new Error('Demo content is for development only.');

const db = await createDataSource().initialize();
try {
  if (await db.getRepository(Notice).count() || await db.getRepository(GalleryPhoto).count()) {
    throw new Error('This database already has notices or photos, so no demo content was added.');
  }
  const storage = new DatabaseStorage(db);
  const documents = new DocumentsService(db, storage);
  const media = new MediaService(db, storage, documents);
  const notices = new NoticesService(db, media, documents);
  const poster = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="#f2b632"/><circle cx="600" cy="400" r="260" fill="#a3460f"/><text x="50%" y="53%" font-family="sans-serif" font-size="90" fill="#fff" text-anchor="middle">Demo poster</text></svg>`)).png().toBuffer();
  const gallery = new GalleryService(db, media);
  for (const [index, [title, category, pinned, summary]] of NOTICES.entries()) {
    await notices.create({
      title, category, pinned, summary, status: 'published',
      // One notice shows a picture and one a PDF.
      ...(index === 0 && { imageId: (await media.create(poster, 'Demo poster, not a real college poster')).id }),
      ...(category === 'exam' && { documentId: (await documents.create(samplePdf(['Demo exam routine', 'Demo page 2']), 'Demo exam routine.pdf')).id }),
      publishedAt: new Date(Date.now() - (NOTICES.length - index) * 86_400_000).toISOString(),
      body: `${summary}\n\nThis is sample text for development. It is not college news.\n\nParagraph breaks are kept as typed.`,
    });
  }
  const sizes = [[1600, 1200], [1200, 1600], [1600, 900], [1400, 1400], [1600, 1067], [1500, 1000], [1600, 1200]];
  for (const [index, [width, height]] of sizes.entries()) {
    const hue = 20 + index * 45;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="hsl(${hue} 35% 72%)"/>
      <circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 3}" fill="hsl(${hue} 40% 40%)"/>
      <text x="50%" y="52%" font-family="sans-serif" font-size="110" fill="#fff" text-anchor="middle">Demo ${index + 1}</text></svg>`;
    const image = await media.create(await sharp(Buffer.from(svg)).png().toBuffer(), `Demo placeholder graphic ${index + 1}`);
    await gallery.create({ mediaId: image.id, caption: `Demo photo ${index + 1}, not a real campus photo` });
  }
  console.log(`Added ${NOTICES.length} demo notices and ${sizes.length} demo photos to "${config.db.name}".`);
} finally {
  await db.destroy();
}
