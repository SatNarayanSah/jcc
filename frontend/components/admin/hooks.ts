'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { RequestError } from '@/lib/client-api';

interface Loaded<T> { key: string; data: T | null; error: string }

/** Loads data for a key and reloads on demand. An ended session goes to the sign-in page. */
export function useLoad<T>(key: string, load: () => Promise<T>) {
  const router = useRouter();
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Loaded<T> | null>(null);
  const token = `${key}#${version}`;

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setResult({ key: token, data, error: '' }),
      (error: RequestError) => {
        if (!active) return;
        if (error.status === 401) router.replace('/admin/login?reason=signed-out');
        else setResult({ key: token, data: null, error: error.message });
      },
    );
    return () => {
      active = false;
    };
    // `load` is described entirely by the key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const reload = useCallback(() => setVersion((value) => value + 1), []);
  // While reloading the same list, keep showing what is there.
  const sameList = result?.key.split('#')[0] === key;
  return {
    data: sameList ? result.data : null,
    error: result?.key === token ? result.error : '',
    loading: result?.key !== token,
    reload,
  };
}

/** List filters live in the address, so Back and refresh keep them. Never put personal data here. */
export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const set = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value);
      else next.delete(name);
    }
    router.replace(`${pathname}${next.size ? `?${next}` : ''}`, { scroll: false });
  };
  const page = Number(params.get('page'));
  return { get: (name: string) => params.get(name) ?? '', page: Number.isInteger(page) && page > 0 ? page : 1, set };
}

export function describeError(error: unknown): string {
  const failure = error as RequestError;
  return failure.status === 401
    ? 'Your session has ended. Sign in again in a new tab, then return here and retry. Your work is still on this page.'
    : failure.message;
}
