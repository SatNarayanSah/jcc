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
      <main className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-6">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold leading-tight text-forest">
          <img src="/logo.png" alt="" width={192} height={156} className="h-10 w-auto" /> {college.name}
        </Link>
        <h1 className="mb-3 mt-5 text-title font-bold text-forest">Staff sign-in</h1>
        <LoginForm notice={reason === 'signed-out' ? 'Please sign in to continue.' : ''} />
      </main>
      <div className="hidden bg-forest bg-[url(/art/pattern.svg)] bg-size-[30rem_20rem] lg:block" />
    </div>
  );
}
