import type { MigrationInterface, QueryRunner } from 'typeorm';

/** PDF attachments for notices. Adds a table and an empty column; existing rows are untouched. */
export class NoticeDocuments1766600000000 implements MigrationInterface {
  name = 'NoticeDocuments1766600000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE documents (
      id CHAR(36) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      size INTEGER NOT NULL,
      pages INTEGER NOT NULL,
      width INTEGER NOT NULL,
      height INTEGER NOT NULL,
      created_at TIMESTAMPTZ(3) NOT NULL,
      updated_at TIMESTAMPTZ(3) NOT NULL
    )`);
    await q.query(`ALTER TABLE notices
      ADD COLUMN document_id CHAR(36) NULL,
      ADD CONSTRAINT fk_notices_document FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE RESTRICT`);
    await q.query('CREATE INDEX ix_notices_document ON notices (document_id)');
  }

  async down(q: QueryRunner): Promise<void> {
    await q.query('ALTER TABLE notices DROP COLUMN document_id');
    await q.query('DROP TABLE documents');
  }
}
