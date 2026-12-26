import {
  BeforeInsert, BeforeUpdate, Column, Entity, Index, JoinColumn, ManyToOne,
  PrimaryColumn, PrimaryGeneratedColumn,
} from 'typeorm';

export const NOTICE_CATEGORIES = ['general', 'admission', 'exam', 'event'] as const;
export const NOTICE_STATUSES = ['draft', 'published', 'archived'] as const;
export const INQUIRY_STATUSES = ['new', 'contacted', 'closed'] as const;
export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];
export type NoticeStatus = (typeof NOTICE_STATUSES)[number];
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

/** Timestamps come from the application so they are UTC whatever the database server time zone is. */
abstract class Timestamped {
  @Column({ name: 'created_at', type: 'timestamptz', precision: 3 })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamptz', precision: 3 })
  updatedAt: Date;

  @BeforeInsert()
  protected stampCreated() {
    this.createdAt = new Date();
    this.updatedAt = this.createdAt;
  }

  @BeforeUpdate()
  protected stampUpdated() {
    this.updatedAt = new Date();
  }
}

@Entity('admins')
export class Admin extends Timestamped {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Index('uq_admins_email', { unique: true })
  @Column({ type: 'varchar', length: 254 })
  email: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash: string;

  @Column({ type: 'boolean', default: true })
  active: boolean;
}

@Entity('sessions')
export class Session extends Timestamped {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Index('ix_sessions_admin')
  @Column({ name: 'admin_id', type: 'bigint' })
  adminId: string;

  @ManyToOne(() => Admin, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'admin_id', foreignKeyConstraintName: 'fk_sessions_admin' })
  admin: Admin;

  @Index('uq_sessions_token', { unique: true })
  @Column({ name: 'token_hash', type: 'char', length: 64 })
  tokenHash: string;

  @Index('ix_sessions_expires')
  @Column({ name: 'expires_at', type: 'timestamptz', precision: 3 })
  expiresAt: Date;

  @Column({ name: 'revoked_at', type: 'timestamptz', precision: 3, nullable: true })
  revokedAt: Date | null;
}

@Entity('media')
export class Media extends Timestamped {
  /** Random UUID, so image addresses cannot be guessed. */
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Index('uq_media_storage_key', { unique: true })
  @Column({ name: 'storage_key', type: 'varchar', length: 100 })
  storageKey: string;

  @Column({ name: 'thumbnail_key', type: 'varchar', length: 100 })
  thumbnailKey: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 50 })
  mimeType: string;

  @Column({ type: 'int' })
  size: number;

  @Column({ type: 'int' })
  width: number;

  @Column({ type: 'int' })
  height: number;

  @Column({ name: 'alt_text', type: 'varchar', length: 300 })
  altText: string;
}

/** A PDF attached to a notice. Its files are named after the id; width and height describe the first-page picture. */
@Entity('documents')
export class Document extends Timestamped {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'int' })
  size: number;

  @Column({ type: 'int' })
  pages: number;

  @Column({ type: 'int' })
  width: number;

  @Column({ type: 'int' })
  height: number;
}

@Entity('notices')
@Index('ix_notices_listing', ['status', 'pinned', 'publishedAt', 'id'])
export class Notice extends Timestamped {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Index('uq_notices_slug', { unique: true })
  @Column({ type: 'varchar', length: 120 })
  slug: string;

  @Column({ type: 'varchar', length: 400 })
  summary: string;

  @Column({ type: 'text' })
  body: string;

  @Column({ type: 'enum', enum: NOTICE_CATEGORIES })
  category: NoticeCategory;

  @Column({ type: 'enum', enum: NOTICE_STATUSES, default: 'draft' })
  status: NoticeStatus;

  @Column({ type: 'boolean', default: false })
  pinned: boolean;

  @Column({ name: 'published_at', type: 'timestamptz', precision: 3, nullable: true })
  publishedAt: Date | null;

  @Index('ix_notices_image')
  @Column({ name: 'image_id', type: 'char', length: 36, nullable: true })
  imageId: string | null;

  @ManyToOne(() => Media, { onDelete: 'RESTRICT', nullable: true })
  @JoinColumn({ name: 'image_id', foreignKeyConstraintName: 'fk_notices_image' })
  image: Media | null;

  @Index('ix_notices_document')
  @Column({ name: 'document_id', type: 'char', length: 36, nullable: true })
  documentId: string | null;

  @ManyToOne(() => Document, { onDelete: 'RESTRICT', nullable: true })
  @JoinColumn({ name: 'document_id', foreignKeyConstraintName: 'fk_notices_document' })
  document: Document | null;
}

@Entity('gallery_photos')
@Index('ix_gallery_listing', ['visible', 'sortOrder', 'id'])
export class GalleryPhoto extends Timestamped {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Index('uq_gallery_media', { unique: true })
  @Column({ name: 'media_id', type: 'char', length: 36 })
  mediaId: string;

  // One photo per image is enforced by the unique index above.
  @ManyToOne(() => Media, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'media_id', foreignKeyConstraintName: 'fk_gallery_media' })
  media: Media;

  @Column({ type: 'varchar', length: 300, default: '' })
  caption: string;

  @Column({ name: 'sort_order', type: 'int' })
  sortOrder: number;

  @Column({ type: 'boolean', default: true })
  visible: boolean;
}

/** The bytes of an uploaded picture or PDF, under the name its record gives it. */
@Entity('stored_files')
export class StoredFile extends Timestamped {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  key: string;

  @Column({ type: 'bytea' })
  data: Buffer;
}

/** One part of the website, such as the homepage. What `data` may hold is described in content/content.schema.ts. */
@Entity('site_content')
export class SiteContent extends Timestamped {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  key: string;

  @Column({ type: 'jsonb' })
  data: Record<string, unknown>;

  /** Goes up with every save, so two people cannot overwrite each other unnoticed. */
  @Column({ type: 'int' })
  version: number;
}

/** Which pictures a part of the website uses. Keeps them from being cleaned up, and makes them public. */
@Entity('site_content_images')
export class SiteContentImage {
  @PrimaryColumn({ name: 'content_key', type: 'varchar', length: 40 })
  contentKey: string;

  @Index('ix_content_images_media')
  @PrimaryColumn({ name: 'media_id', type: 'char', length: 36 })
  mediaId: string;

  @ManyToOne(() => SiteContent, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'content_key', foreignKeyConstraintName: 'fk_content_images_content' })
  content: SiteContent;

  @ManyToOne(() => Media, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'media_id', foreignKeyConstraintName: 'fk_content_images_media' })
  media: Media;
}

@Entity('inquiries')
@Index('ix_inquiries_listing', ['status', 'createdAt', 'id'])
@Index('ix_inquiries_created', ['createdAt', 'id'])
export class Inquiry extends Timestamped {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Index('uq_inquiries_submission', { unique: true })
  @Column({ name: 'submission_id', type: 'char', length: 36 })
  submissionId: string;

  @Column({ name: 'full_name', type: 'varchar', length: 100 })
  fullName: string;

  @Column({ type: 'varchar', length: 40 })
  phone: string;

  @Column({ type: 'varchar', length: 254, nullable: true })
  email: string | null;

  @Column({ name: 'program_interest', type: 'varchar', length: 120, nullable: true })
  programInterest: string | null;

  @Column({ type: 'varchar', length: 1000, nullable: true })
  message: string | null;

  @Column({ name: 'consent_at', type: 'timestamptz', precision: 3 })
  consentAt: Date;

  @Column({ type: 'enum', enum: INQUIRY_STATUSES, default: 'new' })
  status: InquiryStatus;

  @Column({ name: 'private_notes', type: 'varchar', length: 5000, default: '' })
  privateNotes: string;
}

export const entities = [Admin, Session, Media, Document, Notice, GalleryPhoto, Inquiry, SiteContent, SiteContentImage, StoredFile];
