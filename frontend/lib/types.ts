export const CATEGORY_LABELS = { general: 'General', admission: 'Admission', exam: 'Exam', event: 'Event' } as const;
export const NOTICE_STATUS_LABELS = { draft: 'Draft', published: 'Published', archived: 'Archived' } as const;
export const INQUIRY_STATUS_LABELS = { new: 'New', contacted: 'Contacted', closed: 'Closed' } as const;
export type Category = keyof typeof CATEGORY_LABELS;
export type NoticeStatus = keyof typeof NOTICE_STATUS_LABELS;
export type InquiryStatus = keyof typeof INQUIRY_STATUS_LABELS;

export interface Page<T> { items: T[]; page: number; pageSize: number; total: number }

export interface ImageInfo {
  id: string; url: string; thumbnailUrl: string; altText: string; width: number; height: number;
}
/** A PDF, with a picture of its first page. */
export interface DocumentInfo {
  id: string; name: string; url: string; previewUrl: string; thumbnailUrl: string;
  pages: number; size: number; width: number; height: number;
}
export interface NoticeSummary {
  id: string; slug: string; title: string; summary: string; category: Category; pinned: boolean;
  publishedAt: string | null; image: ImageInfo | null; document: DocumentInfo | null;
}
export interface NoticeDetail extends NoticeSummary { body: string }
export interface AdminNotice extends NoticeSummary { status: NoticeStatus; createdAt: string; updatedAt: string }
export interface AdminNoticeDetail extends AdminNotice { body: string }
export interface Photo { id: string; image: ImageInfo; caption: string }
export interface AdminPhoto extends Photo { visible: boolean; sortOrder: number }
export interface InquirySummary {
  id: string; fullName: string; phone: string; email: string | null; programInterest: string | null;
  status: InquiryStatus; createdAt: string; updatedAt: string;
}
export interface InquiryDetail extends InquirySummary { message: string | null; consentAt: string; privateNotes: string }
export interface Dashboard {
  counts: { newInquiries: number; publishedNotices: number; visiblePhotos: number };
  recentInquiries: InquirySummary[];
}
export interface Identity { admin: { id: string; email: string }; csrfToken: string }
