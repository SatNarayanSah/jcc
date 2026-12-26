import type { MigrationInterface, QueryRunner } from 'typeorm';

/** Uploaded pictures and PDFs. Adds one table; existing ones are untouched. */
export class StoredFiles1766800000000 implements MigrationInterface {
  name = 'StoredFiles1766800000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE stored_files (
      key VARCHAR(100) PRIMARY KEY,
      data BYTEA NOT NULL,
      created_at TIMESTAMPTZ(3) NOT NULL,
      updated_at TIMESTAMPTZ(3) NOT NULL
    )`);
    // Pictures and PDFs are compressed already, so do not spend time compressing them again.
    await q.query('ALTER TABLE stored_files ALTER COLUMN data SET STORAGE EXTERNAL');
  }

  async down(q: QueryRunner): Promise<void> {
    await q.query('DROP TABLE stored_files');
  }
}
