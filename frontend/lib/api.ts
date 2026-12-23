import type { NoticeDetail, NoticeSummary, Page, Photo } from './types';

/** Server-side reads. Never cached, so staff changes show on the next page load. */
export async function apiGet<T>(path: string, headers?: HeadersInit): Promise<{ status: number; data: T | null }> {
  const base = process.env.API_INTERNAL_URL ?? 'http://127.0.0.1:4000';
  const response = await fetch(`${base}/api/v1${path}`, { cache: 'no-store', headers, signal: AbortSignal.timeout(8000) });
  if (response.ok) return { status: response.status, data: (await response.json()) as T };
  if (response.status >= 500) throw new Error(`The API answered ${response.status}`);
  return { status: response.status, data: null };
}

export type NoticeFilters = { q?: string; category?: string; page?: number; pageSize?: number };

export async function getNotices({ q, category, page = 1, pageSize = 12 }: NoticeFilters): Promise<Page<NoticeSummary>> {
  const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (q) query.set('q', q);
  if (category) query.set('category', category);
  const { data } = await apiGet<Page<NoticeSummary>>(`/notices?${query}`);
  return data ?? { items: [], page, pageSize, total: 0 };
}

export async function getNotice(slug: string): Promise<NoticeDetail | null> {
  return (await apiGet<NoticeDetail>(`/notices/${encodeURIComponent(slug)}`)).data;
}

export async function getGallery(page = 1, pageSize = 12): Promise<Page<Photo>> {
  const { data } = await apiGet<Page<Photo>>(`/gallery?page=${page}&pageSize=${pageSize}`);
  return data ?? { items: [], page, pageSize, total: 0 };
}

/** For sections that should not take the whole page down with them. */
export async function orNull<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch (error) {
    console.error('Public content unavailable:', (error as Error).message);
    return null;
  }
}

export const siteUrl = () => (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');

export const firstParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? '';
export const pageParam = (value: string | string[] | undefined) => {
  const page = Number(firstParam(value));
  return Number.isInteger(page) && page >= 1 && page <= 100_000 ? page : 1;
};
