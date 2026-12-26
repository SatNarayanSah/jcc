import type { MigrationInterface, QueryRunner } from 'typeorm';

/** Website text and pictures that staff can change. Adds two tables; existing ones are untouched. */
export class SiteContent1766700000000 implements MigrationInterface {
  name = 'SiteContent1766700000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE site_content (
      key VARCHAR(40) PRIMARY KEY,
      data JSONB NOT NULL,
      version INTEGER NOT NULL,
      created_at TIMESTAMPTZ(3) NOT NULL,
      updated_at TIMESTAMPTZ(3) NOT NULL
    )`);
    await q.query(`CREATE TABLE site_content_images (
      content_key VARCHAR(40) NOT NULL,
      media_id CHAR(36) NOT NULL,
      PRIMARY KEY (content_key, media_id),
      CONSTRAINT fk_content_images_content FOREIGN KEY (content_key) REFERENCES site_content (key) ON DELETE CASCADE,
      CONSTRAINT fk_content_images_media FOREIGN KEY (media_id) REFERENCES media (id) ON DELETE RESTRICT
    )`);
    await q.query('CREATE INDEX ix_content_images_media ON site_content_images (media_id)');
  }

  async down(q: QueryRunner): Promise<void> {
    await q.query('DROP TABLE site_content_images');
    await q.query('DROP TABLE site_content');
  }
}
