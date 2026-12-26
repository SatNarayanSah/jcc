import type { Metadata } from 'next';
import { cache } from 'react';
import { apiGet, orNull } from './api';
import type { SiteContent } from './types';

/** All website text and pictures, read once per page load. Null when the API does not answer. */
export const getSite = cache((): Promise<SiteContent | null> =>
  orNull(apiGet<SiteContent>('/content').then(({ data }) => {
    if (!data) throw new Error('The API has no website content');
    return data;
  })));

/** For pages: without content there is nothing to show, so the error page takes over. */
export async function requireSite(): Promise<SiteContent> {
  const site = await getSite();
  if (!site) throw new Error('Website content unavailable');
  return site;
}

export type PageSlug = 'courses' | 'notices' | 'gallery' | 'about' | 'faq' | 'contact' | 'admissions';
export const pageInfo = (site: SiteContent, slug: PageSlug) =>
  site.pages.items.find((page) => page.slug === slug) ?? { slug, menu: slug, title: slug, text: '', description: '' };

export async function pageMetadata(slug: PageSlug): Promise<Metadata> {
  const site = await getSite();
  const alternates = { canonical: `/${slug}` };
  if (!site) return { alternates };
  const { title, description } = pageInfo(site, slug);
  return { title, description, alternates };
}

export const telephone = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const courseLink = (slug: string) => `/courses?course=${slug}#${slug}`;
