import 'reflect-metadata';
import { config } from '../config.js';
import { createDataSource } from '../data-source.js';

const direction = process.argv[2];
const db = await createDataSource().initialize();
try {
  if (direction === 'down') {
    await db.undoLastMigration({ transaction: 'each' });
    console.log(`Reverted the latest migration on "${config.db.name}".`);
  } else {
    const done = await db.runMigrations({ transaction: 'each' });
    console.log(done.length ? `Applied to "${config.db.name}": ${done.map((m) => m.name).join(', ')}` : `"${config.db.name}" is up to date.`);
  }
} finally {
  await db.destroy();
}
