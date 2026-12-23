import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { apiGet } from './api';
import type { Identity } from './types';

/** The signed-in admin, or null. The API decides; this only passes the visitor's cookie along. */
export const getIdentity = cache(async (): Promise<Identity | null> => {
  const cookie = (await headers()).get('cookie');
  return cookie ? (await apiGet<Identity>('/auth/me', { cookie })).data : null;
});

/** Call at the top of every staff page, before rendering anything. */
export async function requireAdmin(): Promise<Identity> {
  return (await getIdentity()) ?? redirect('/admin/login?reason=signed-out');
}

export async function staffRead<T>(path: string): Promise<T | null> {
  return (await apiGet<T>(path, { cookie: (await headers()).get('cookie') ?? '' })).data;
}
