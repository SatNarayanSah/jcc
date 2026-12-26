import type { DataSource } from 'typeorm';

/** What each migration leaves behind, as `table.column`. List every migration here. */
const LEAVES: [timestamp: number, name: string, columns: string[]][] = [
  [1766500000000, 'InitialSchema1766500000000', [
    'admins.password_hash', 'sessions.token_hash', 'media.storage_key', 'notices.slug', 'gallery_photos.media_id', 'inquiries.submission_id',
  ]],
  [1766600000000, 'NoticeDocuments1766600000000', ['documents.pages', 'notices.document_id']],
  [1766700000000, 'SiteContent1766700000000', ['site_content.data', 'site_content_images.media_id']],
  [1766800000000, 'StoredFiles1766800000000', ['stored_files.data']],
];

/**
 * Emptying every table, for example from the database console, also empties the list of applied migrations.
 * The next deploy would then try to create tables that exist. This notes the migrations whose tables are
 * all there, so only the missing ones run. It does nothing while the list has entries or the database is new.
 */
export async function restoreMigrationLog(db: DataSource): Promise<string[]> {
  await db.showMigrations(); // Creates the list if it is missing.
  return db.transaction(async (tx) => {
    const [{ count }] = await tx.query('SELECT count(*)::int AS count FROM migrations');
    if (count) return [];
    const rows: { name: string }[] = await tx.query(
      "SELECT table_name || '.' || column_name AS name FROM information_schema.columns WHERE table_schema = current_schema()",
    );
    const present = new Set(rows.map(({ name }) => name));
    const restored: string[] = [];
    let gap = '';
    for (const [timestamp, name, columns] of LEAVES) {
      const found = columns.filter((column) => present.has(column));
      // Half of a migration, or a later one without an earlier one, is not something to guess about.
      if (found.length && (gap || found.length < columns.length)) {
        const missing = gap || columns.filter((column) => !present.has(column)).join(', ');
        throw new Error(`The list of applied migrations is empty and the tables are incomplete (missing: ${missing}). Nothing was changed. Restore a backup, or use an empty database.`);
      }
      if (!found.length) {
        gap ||= columns.join(', ');
        continue;
      }
      await tx.query('INSERT INTO migrations (timestamp, name) VALUES ($1, $2)', [timestamp, name]);
      restored.push(name);
    }
    return restored;
  });
}
