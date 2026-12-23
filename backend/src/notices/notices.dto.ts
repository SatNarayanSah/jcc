import { IsBoolean, IsIn, IsISO8601, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { Omittable, SearchQuery, Trim } from '../common/dto.js';
import { documentView } from '../documents/documents.service.js';
import {
  type Notice, NOTICE_CATEGORIES, NOTICE_STATUSES, type NoticeCategory, type NoticeStatus,
} from '../entities.js';
import { imageView } from '../media/media.service.js';

export class PublicNoticeQuery extends SearchQuery {
  @IsOptional()
  @IsIn(NOTICE_CATEGORIES, { message: 'Choose a listed category.' })
  category?: NoticeCategory;
}

export class AdminNoticeQuery extends PublicNoticeQuery {
  @IsOptional()
  @IsIn(NOTICE_STATUSES, { message: 'Choose a listed status.' })
  status?: NoticeStatus;
}

export class UpdateNoticeDto {
  @Omittable() @Trim()
  @IsString({ message: 'Enter a title.' })
  @IsNotEmpty({ message: 'Enter a title.' })
  @MaxLength(200, { message: 'The title can be at most 200 characters.' })
  title?: string;

  @Omittable() @Trim()
  @IsString({ message: 'Enter a short summary.' })
  @IsNotEmpty({ message: 'Enter a short summary.' })
  @MaxLength(400, { message: 'The summary can be at most 400 characters.' })
  summary?: string;

  @Omittable() @Trim()
  @IsString({ message: 'Enter the notice text.' })
  @IsNotEmpty({ message: 'Enter the notice text.' })
  @MaxLength(20_000, { message: 'The notice text can be at most 20,000 characters.' })
  body?: string;

  @Omittable()
  @IsIn(NOTICE_CATEGORIES, { message: 'Choose a category.' })
  category?: NoticeCategory;

  @Omittable()
  @IsIn(NOTICE_STATUSES, { message: 'Choose a listed status.' })
  status?: NoticeStatus;

  @Omittable()
  @IsBoolean({ message: 'Pinned must be true or false.' })
  pinned?: boolean;

  /** ISO 8601 with an offset. Null means "the moment it is first published". */
  @IsOptional()
  @IsISO8601({ strict: true }, { message: 'Enter a valid date and time.' })
  publishedAt?: string | null;

  @IsOptional()
  @IsUUID('4', { message: 'Choose an uploaded image.' })
  imageId?: string | null;

  @IsOptional()
  @IsUUID('4', { message: 'Choose an uploaded PDF.' })
  documentId?: string | null;

  @Omittable() @Trim()
  @IsString({ message: 'Describe the image.' })
  @IsNotEmpty({ message: 'Describe the image for people who cannot see it.' })
  @MaxLength(300, { message: 'The description can be at most 300 characters.' })
  imageAltText?: string;
}

/** Creating uses the same rules; the service also insists that these are present. */
export type CreateNoticeInput = UpdateNoticeDto & Required<Pick<UpdateNoticeDto, 'title' | 'summary' | 'body' | 'category'>>;
export const REQUIRED_NOTICE_FIELDS = {
  title: 'Enter a title.', summary: 'Enter a short summary.', body: 'Enter the notice text.', category: 'Choose a category.',
} as const;

export const noticeSummary = (notice: Notice) => ({
  id: String(notice.id),
  slug: notice.slug,
  title: notice.title,
  summary: notice.summary,
  category: notice.category,
  pinned: notice.pinned,
  publishedAt: notice.publishedAt?.toISOString() ?? null,
  image: notice.image ? imageView(notice.image) : null,
  document: notice.document ? documentView(notice.document) : null,
});

export const noticeDetail = (notice: Notice) => ({ ...noticeSummary(notice), body: notice.body });

export const adminNoticeSummary = (notice: Notice) => ({
  ...noticeSummary(notice),
  status: notice.status,
  createdAt: notice.createdAt.toISOString(),
  updatedAt: notice.updatedAt.toISOString(),
});

export const adminNoticeDetail = (notice: Notice) => ({ ...adminNoticeSummary(notice), body: notice.body });
