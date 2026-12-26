import 'reflect-metadata';
import { config } from '../config.js';
import { createDataSource } from '../data-source.js';
import { DatabaseStorage } from '../media/storage.js';
import { restoreMigrationLog } from '../migrations/restore-log.js';

const direction = process.argv[2];
const db = await createDataSource().initialize();
try {
  if (direction === 'down') {
    await db.undoLastMigration({ transaction: 'each' });
    console.log(`Reverted the latest migration on "${config.db.name}".`);
  } else {
    const restored = await restoreMigrationLog(db);
    if (restored.length) console.log(`The list of applied migrations was empty, but these tables exist. Noted as applied: ${restored.join(', ')}`);
    const done = await db.runMigrations({ transaction: 'each' });
    console.log(done.length ? `Applied to "${config.db.name}": ${done.map((m) => m.name).join(', ')}` : `"${config.db.name}" is up to date.`);
    const copied = await new DatabaseStorage(db).importFolder();
    if (copied) console.log(`Copied ${copied} uploaded file(s) from ${config.storageDir} into the database.`);
  }
} finally {
  await db.destroy();
}
