/** Every stored file is named after the document, so the record needs no paths. */
export const DOCUMENT_FILES = {
  file: { key: (id: string) => `${id}.pdf`, type: 'application/pdf' },
  preview: { key: (id: string) => `${id}-page.webp`, type: 'image/webp' },
  thumbnail: { key: (id: string) => `${id}-page-thumb.webp`, type: 'image/webp' },
} as const;
export type DocumentVariant = keyof typeof DOCUMENT_FILES;
