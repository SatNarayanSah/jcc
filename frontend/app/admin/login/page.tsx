import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/login-form';
import { Photo } from '@/components/photo';
import { firstParam, orNull } from '@/lib/api';
import { getSite } from '@/lib/content';
import { getIdentity } from '@/lib/session';

export const metadata: Metadata = { title: 'Sign in' };

export default async function Login({ searchParams }: PageProps<'/admin/login'>) {
  if (await orNull(getIdentity())) redirect('/admin');
  const reason = firstParam((await searchParams).reason);
  const site = await getSite();
  const name = site?.college.name ?? 'College website';
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-6">
        <Link href="/" className="flex items-center gap-2.5 font-head text-xl font-black leading-tight text-forest">
          {site?.college.logo && <Photo eager image={site.college.logo} alt="" sizes="80px" className="h-10 w-auto" />} {name}
        </Link>
        <h1 className="mb-3 mt-5 text-title font-black text-ink">Staff sign-in</h1>
        <LoginForm notice={reason === 'signed-out' ? 'Please sign in to continue.' : ''} />
      </main>
      <aside aria-label="About the staff area" className="on-dark relative hidden flex-col justify-end bg-forest p-10 text-white lg:flex">
        {site?.pages.signInImage && <Photo eager image={site.pages.signInImage} alt="" sizes="50vw" className="absolute inset-0 size-full object-cover opacity-35" />}
        <p className="relative max-w-[12ch] font-head text-display font-black">{name}</p>
        {site && <p className="relative mt-3 text-lg">{site.pages.signInText}</p>}
      </aside>
    </div>
  );
}
