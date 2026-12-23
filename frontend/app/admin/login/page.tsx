import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/login-form';
import { firstParam, orNull } from '@/lib/api';
import { college } from '@/lib/college';
import { getIdentity } from '@/lib/session';

export const metadata: Metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

export default async function Login({ searchParams }: PageProps<'/admin/login'>) {
  if (await orNull(getIdentity())) redirect('/admin');
  const reason = firstParam((await searchParams).reason);
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-10">
        <Link href="/" className="flex items-center gap-3 text-lg font-bold leading-tight text-forest">
          <img src="/logo.png" alt="" width={192} height={156} className="h-10 w-auto" /> {college.name}
        </Link>
        <h1 className="mb-5 mt-8 text-title font-bold text-forest">Staff sign-in</h1>
        <LoginForm notice={reason === 'signed-out' ? 'Please sign in to continue.' : ''} />
      </main>
      <div className="hidden flex-col bg-forest lg:flex">
        <img src="/art/hero.svg" alt="" width={640} height={560} className="m-auto w-4/5 max-w-2xl" />
        <div className="band-dark" />
      </div>
    </div>
  );
}
