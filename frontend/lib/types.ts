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

/** Website text and pictures. The backend's content.schema.ts describes the same shape for the staff forms. */
export type IconName = 'book' | 'cap' | 'calendar' | 'clock' | 'code' | 'mail' | 'people' | 'phone' | 'place' | 'question' | 'send' | 'sprout';
export interface Course {
  slug: string; name: string; about: string; duration: string; entry: string; eligibility: string; schedule: string;
  level: string; icon: IconName; image: ImageInfo | null;
}
export interface Point { icon: IconName; title: string; text: string }
/** Empty text means "leave it out". Titles may hold *one or more words* in stars, which are highlighted. */
export interface SiteContent {
  college: {
    name: string; shortName: string; logo: ImageInfo | null; description: string; searchDescription: string; address: string;
    directionsUrl: string; phone: string; email: string; officeHours: string; facebook: string; footerNote: string;
  };
  home: {
    heroTag: string; heroTitle: string; heroText: string; heroImage: ImageInfo | null; coursesButton: string; noticesTitle: string; noticesEmpty: string;
    coursesTag: string; coursesTitle: string; coursesText: string; galleryTag: string; galleryTitle: string;
  };
  about: {
    tag: string; title: string; text: string; points: Point[]; note: string; button: string; badge: string;
    photoTall: ImageInfo | null; photoRound: ImageInfo | null; photoWide: ImageInfo | null;
  };
  facts: { items: { icon: IconName; value: string; label: string }[]; image: ImageInfo | null };
  courses: { items: Course[]; askButton: string; unknown: string; sharedTitle: string };
  admission: {
    button: string; stepsTag: string; stepsTitle: string; stepsText: string; formTitle: string; steps: Point[]; formNote: string; stepsImage: ImageInfo | null;
    panelTitle: string; panelText: string; panelImage: ImageInfo | null;
  };
  faq: { items: { question: string; answer: string; linkText: string; linkUrl: string }[]; tag: string; title: string; text: string; panelTitle: string; panelText: string };
  contact: { tag: string; title: string; image: ImageInfo | null };
  pages: {
    banner: ImageInfo | null; signInImage: ImageInfo | null; signInText: string;
    items: { slug: string; menu: string; title: string; text: string; description: string }[];
  };
}

export interface ContentField {
  name: string; label: string; kind: 'line' | 'text' | 'title' | 'email' | 'phone' | 'url' | 'link' | 'icon' | 'image' | 'list' | 'key';
  hint?: string; group?: string; max?: number; required?: boolean; fields?: ContentField[]; itemName?: string; maxItems?: number; fixed?: boolean;
}
export interface ContentSectionInfo { key: string; title: string; description: string }
export interface ContentSection extends ContentSectionInfo {
  path: string; fields: ContentField[]; icons: IconName[]; version: number; data: Record<string, unknown>;
}
