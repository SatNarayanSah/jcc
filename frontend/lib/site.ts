import type { SiteContent } from './types';

/** Helpers for website content that also work in the browser, where the staff preview draws the same pages. */
export type PageSlug = 'courses' | 'notices' | 'gallery' | 'about' | 'faq' | 'contact' | 'admissions';

export const pageInfo = (site: SiteContent, slug: PageSlug) =>
  site.pages.items.find((page) => page.slug === slug) ?? { slug, menu: slug, title: slug, text: '', description: '' };

/** Where a page's own words are stored, such as `pages.items.2`. */
export const pagePath = (site: SiteContent, slug: PageSlug) => `pages.items.${site.pages.items.findIndex((page) => page.slug === slug)}`;

export const telephone = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const courseLink = (slug: string) => `/courses?course=${slug}`;

/** Marks which field an element shows, so staff can click it in the preview to change it. */
export const edit = (path: string) => ({ 'data-edit': path });
/** Marks a whole part of a page. The names are in lib/website-parts.ts. */
export const part = (id: string) => ({ 'data-part': id });
