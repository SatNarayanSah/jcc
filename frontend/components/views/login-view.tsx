import Link from 'next/link';
import type { ReactNode } from 'react';
import { edit, part } from '@/lib/site';
import type { SiteContent } from '@/lib/types';
import { Photo } from '../photo';

/** The form comes from the page, so signing in also works while the website content cannot be read. */
export function LoginView({ site, children }: { site: SiteContent | null; children: ReactNode }) {
  const name = site?.college.name ?? 'College website';
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-6">
        <Link href="/" className="flex items-center gap-2.5 font-head text-xl font-black leading-tight text-forest">
          {site?.college.logo && <Photo eager image={site.college.logo} edit="college.logo" alt="" sizes="80px" className="h-10 w-auto" />} {name}
        </Link>
        <h1 className="mb-3 mt-5 text-title font-black text-ink">Staff sign-in</h1>
        {children}
      </main>
      <aside {...part('signin')} aria-label="About the staff area" className="on-dark relative hidden flex-col justify-end bg-forest p-10 text-white lg:flex">
        {site?.pages.signInImage && <Photo eager image={site.pages.signInImage} edit="pages.signInImage" alt="" sizes="50vw" className="absolute inset-0 size-full object-cover opacity-35" />}
        <p className="relative max-w-[12ch] font-head text-display font-black">{name}</p>
        {site && <p {...edit('pages.signInText')} className="relative mt-3 text-lg">{site.pages.signInText}</p>}
      </aside>
    </div>
  );
}
