import type { MigrationInterface, QueryRunner } from 'typeorm';

/** PDF attachments for notices. Adds a table and an empty column; existing rows are untouched. */
export class NoticeDocuments1766600000000 implements MigrationInterface {
  name = 'NoticeDocuments1766600000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE documents (
      id CHAR(36) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      size INT UNSIGNED NOT NULL,
      pages INT UNSIGNED NOT NULL,
      width INT UNSIGNED NOT NULL,
      height INT UNSIGNED NOT NULL,
      created_at DATETIME(3) NOT NULL, updated_at DATETIME(3) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci`);
    await q.query(`ALTER TABLE notices
      ADD COLUMN document_id CHAR(36) NULL AFTER image_id,
      ADD KEY ix_notices_document (document_id),
      ADD CONSTRAINT fk_notices_document FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE RESTRICT`);
  }

  async down(q: QueryRunner): Promise<void> {
    await q.query('ALTER TABLE notices DROP FOREIGN KEY fk_notices_document, DROP KEY ix_notices_document, DROP COLUMN document_id');
    await q.query('DROP TABLE documents');
  }
}
