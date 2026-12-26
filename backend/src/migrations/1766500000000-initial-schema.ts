import type { MigrationInterface, QueryRunner } from 'typeorm';

const STAMPS = 'created_at TIMESTAMPTZ(3) NOT NULL, updated_at TIMESTAMPTZ(3) NOT NULL';

export class InitialSchema1766500000000 implements MigrationInterface {
  name = 'InitialSchema1766500000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE admins (
      id BIGSERIAL PRIMARY KEY,
      email VARCHAR(254) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      active BOOLEAN NOT NULL DEFAULT true,
      ${STAMPS}
    )`);
    await q.query('CREATE UNIQUE INDEX uq_admins_email ON admins (email)');

    await q.query(`CREATE TABLE sessions (
      id BIGSERIAL PRIMARY KEY,
      admin_id BIGINT NOT NULL,
      token_hash CHAR(64) NOT NULL,
      expires_at TIMESTAMPTZ(3) NOT NULL,
      revoked_at TIMESTAMPTZ(3) NULL,
      ${STAMPS},
      CONSTRAINT fk_sessions_admin FOREIGN KEY (admin_id) REFERENCES admins (id) ON DELETE CASCADE
    )`);
    await q.query('CREATE UNIQUE INDEX uq_sessions_token ON sessions (token_hash)');
    await q.query('CREATE INDEX ix_sessions_admin ON sessions (admin_id)');
    await q.query('CREATE INDEX ix_sessions_expires ON sessions (expires_at)');

    await q.query(`CREATE TABLE media (
      id CHAR(36) PRIMARY KEY,
      storage_key VARCHAR(100) NOT NULL,
      thumbnail_key VARCHAR(100) NOT NULL,
      mime_type VARCHAR(50) NOT NULL,
      size INTEGER NOT NULL,
      width INTEGER NOT NULL,
      height INTEGER NOT NULL,
      alt_text VARCHAR(300) NOT NULL,
      ${STAMPS}
    )`);
    await q.query('CREATE UNIQUE INDEX uq_media_storage_key ON media (storage_key)');

    await q.query("CREATE TYPE notices_category_enum AS ENUM ('general', 'admission', 'exam', 'event')");
    await q.query("CREATE TYPE notices_status_enum AS ENUM ('draft', 'published', 'archived')");
    await q.query(`CREATE TABLE notices (
      id BIGSERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      slug VARCHAR(120) NOT NULL,
      summary VARCHAR(400) NOT NULL,
      body TEXT NOT NULL,
      category notices_category_enum NOT NULL,
      status notices_status_enum NOT NULL DEFAULT 'draft',
      pinned BOOLEAN NOT NULL DEFAULT false,
      published_at TIMESTAMPTZ(3) NULL,
      image_id CHAR(36) NULL,
      ${STAMPS},
      CONSTRAINT fk_notices_image FOREIGN KEY (image_id) REFERENCES media (id) ON DELETE RESTRICT
    )`);
    await q.query('CREATE UNIQUE INDEX uq_notices_slug ON notices (slug)');
    await q.query('CREATE INDEX ix_notices_listing ON notices (status, pinned, published_at, id)');
    await q.query('CREATE INDEX ix_notices_image ON notices (image_id)');

    await q.query(`CREATE TABLE gallery_photos (
      id BIGSERIAL PRIMARY KEY,
      media_id CHAR(36) NOT NULL,
      caption VARCHAR(300) NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL,
      visible BOOLEAN NOT NULL DEFAULT true,
      ${STAMPS},
      CONSTRAINT fk_gallery_media FOREIGN KEY (media_id) REFERENCES media (id) ON DELETE RESTRICT
    )`);
    await q.query('CREATE UNIQUE INDEX uq_gallery_media ON gallery_photos (media_id)');
    await q.query('CREATE INDEX ix_gallery_listing ON gallery_photos (visible, sort_order, id)');

    await q.query("CREATE TYPE inquiries_status_enum AS ENUM ('new', 'contacted', 'closed')");
    await q.query(`CREATE TABLE inquiries (
      id BIGSERIAL PRIMARY KEY,
      submission_id CHAR(36) NOT NULL,
      full_name VARCHAR(100) NOT NULL,
      phone VARCHAR(40) NOT NULL,
      email VARCHAR(254) NULL,
      program_interest VARCHAR(120) NULL,
      message VARCHAR(1000) NULL,
      consent_at TIMESTAMPTZ(3) NOT NULL,
      status inquiries_status_enum NOT NULL DEFAULT 'new',
      private_notes VARCHAR(5000) NOT NULL DEFAULT '',
      ${STAMPS}
    )`);
    await q.query('CREATE UNIQUE INDEX uq_inquiries_submission ON inquiries (submission_id)');
    await q.query('CREATE INDEX ix_inquiries_listing ON inquiries (status, created_at, id)');
    await q.query('CREATE INDEX ix_inquiries_created ON inquiries (created_at, id)');
  }

  async down(q: QueryRunner): Promise<void> {
    for (const table of ['inquiries', 'gallery_photos', 'notices', 'media', 'sessions', 'admins']) {
      await q.query(`DROP TABLE ${table}`);
    }
    for (const type of ['inquiries_status_enum', 'notices_status_enum', 'notices_category_enum']) {
      await q.query(`DROP TYPE ${type}`);
    }
  }
}
