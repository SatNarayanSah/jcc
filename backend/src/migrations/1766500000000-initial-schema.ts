import type { MigrationInterface, QueryRunner } from 'typeorm';

const TABLE = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci';
const STAMPS = 'created_at DATETIME(3) NOT NULL, updated_at DATETIME(3) NOT NULL';

export class InitialSchema1766500000000 implements MigrationInterface {
  name = 'InitialSchema1766500000000';

  async up(q: QueryRunner): Promise<void> {
    await q.query(`CREATE TABLE admins (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(254) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      active TINYINT(1) NOT NULL DEFAULT 1,
      ${STAMPS},
      UNIQUE KEY uq_admins_email (email)
    ) ${TABLE}`);
    await q.query(`CREATE TABLE sessions (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      admin_id BIGINT UNSIGNED NOT NULL,
      token_hash CHAR(64) NOT NULL,
      expires_at DATETIME(3) NOT NULL,
      revoked_at DATETIME(3) NULL,
      ${STAMPS},
      UNIQUE KEY uq_sessions_token (token_hash),
      KEY ix_sessions_admin (admin_id),
      KEY ix_sessions_expires (expires_at),
      CONSTRAINT fk_sessions_admin FOREIGN KEY (admin_id) REFERENCES admins (id) ON DELETE CASCADE
    ) ${TABLE}`);
    await q.query(`CREATE TABLE media (
      id CHAR(36) NOT NULL PRIMARY KEY,
      storage_key VARCHAR(100) NOT NULL,
      thumbnail_key VARCHAR(100) NOT NULL,
      mime_type VARCHAR(50) NOT NULL,
      size INT UNSIGNED NOT NULL,
      width INT UNSIGNED NOT NULL,
      height INT UNSIGNED NOT NULL,
      alt_text VARCHAR(300) NOT NULL,
      ${STAMPS},
      UNIQUE KEY uq_media_storage_key (storage_key)
    ) ${TABLE}`);
    await q.query(`CREATE TABLE notices (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      slug VARCHAR(120) NOT NULL,
      summary VARCHAR(400) NOT NULL,
      body MEDIUMTEXT NOT NULL,
      category ENUM('general','admission','exam','event') NOT NULL,
      status ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
      pinned TINYINT(1) NOT NULL DEFAULT 0,
      published_at DATETIME(3) NULL,
      image_id CHAR(36) NULL,
      ${STAMPS},
      UNIQUE KEY uq_notices_slug (slug),
      KEY ix_notices_listing (status, pinned, published_at, id),
      KEY ix_notices_image (image_id),
      CONSTRAINT fk_notices_image FOREIGN KEY (image_id) REFERENCES media (id) ON DELETE RESTRICT
    ) ${TABLE}`);
    await q.query(`CREATE TABLE gallery_photos (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      media_id CHAR(36) NOT NULL,
      caption VARCHAR(300) NOT NULL DEFAULT '',
      sort_order INT NOT NULL,
      visible TINYINT(1) NOT NULL DEFAULT 1,
      ${STAMPS},
      UNIQUE KEY uq_gallery_media (media_id),
      KEY ix_gallery_listing (visible, sort_order, id),
      CONSTRAINT fk_gallery_media FOREIGN KEY (media_id) REFERENCES media (id) ON DELETE RESTRICT
    ) ${TABLE}`);
    await q.query(`CREATE TABLE inquiries (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      submission_id CHAR(36) NOT NULL,
      full_name VARCHAR(100) NOT NULL,
      phone VARCHAR(40) NOT NULL,
      email VARCHAR(254) NULL,
      program_interest VARCHAR(120) NULL,
      message VARCHAR(1000) NULL,
      consent_at DATETIME(3) NOT NULL,
      status ENUM('new','contacted','closed') NOT NULL DEFAULT 'new',
      private_notes VARCHAR(5000) NOT NULL DEFAULT '',
      ${STAMPS},
      UNIQUE KEY uq_inquiries_submission (submission_id),
      KEY ix_inquiries_listing (status, created_at, id),
      KEY ix_inquiries_created (created_at, id)
    ) ${TABLE}`);
  }

  async down(q: QueryRunner): Promise<void> {
    for (const table of ['inquiries', 'gallery_photos', 'notices', 'media', 'sessions', 'admins']) {
      await q.query(`DROP TABLE ${table}`);
    }
  }
}
