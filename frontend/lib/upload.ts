import { getCsrfToken, RequestError, toError } from './client-api';
import type { DocumentInfo, ImageInfo } from './types';

export const IMAGE_TYPES = 'image/jpeg,image/png,image/webp';
export const PDF_TYPE = 'application/pdf';
export const MAX_FILES = 10;
const MAX_BYTES = 5 * 1024 * 1024;

export function fileProblem(file: File, kind: 'image' | 'pdf' = 'image'): string {
  if (kind === 'pdf') {
    if (file.type !== PDF_TYPE) return 'Choose a PDF file.';
  } else if (!IMAGE_TYPES.split(',').includes(file.type)) return 'Choose a JPEG, PNG or WebP image.';
  if (file.size > MAX_BYTES) return 'This file is over 5 MB. Choose a smaller one.';
  return '';
}

type OnProgress = (percent: number) => void;
export const uploadImage = (file: File, altText: string, onProgress: OnProgress) =>
  upload<ImageInfo>('/admin/media', file, onProgress, altText);
export const uploadPdf = (file: File, onProgress: OnProgress) => upload<DocumentInfo>('/admin/documents', file, onProgress);

/** XMLHttpRequest, because fetch cannot report upload progress. */
async function upload<T>(path: string, file: File, onProgress: OnProgress, altText?: string): Promise<T> {
  const send = (token: string) => new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `/api/v1${path}`);
    xhr.setRequestHeader('X-CSRF-Token', token);
    xhr.timeout = 120_000;
    xhr.upload.onprogress = (event) => event.lengthComputable && onProgress(Math.round((event.loaded / event.total) * 100));
    const offline = () => reject(new RequestError(0, 'unavailable', 'The upload was interrupted. Check your connection and retry.'));
    xhr.onerror = offline;
    xhr.ontimeout = offline;
    xhr.onload = () => {
      if (xhr.status === 201) resolve(JSON.parse(xhr.responseText) as T);
      else reject(toError(xhr.status, xhr.responseText));
    };
    const form = new FormData();
    // Text first: the server reads fields in order.
    if (altText !== undefined) form.append('altText', altText);
    form.append('file', file);
    xhr.send(form);
  });
  try {
    return await send(await getCsrfToken());
  } catch (error) {
    if (!(error instanceof RequestError) || error.code !== 'csrf_failed') throw error;
    return send(await getCsrfToken(true));
  }
}
