import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/login-form';
import { LoginView } from '@/components/views/login-view';
import { firstParam, orNull } from '@/lib/api';
import { getSite } from '@/lib/content';
import { getIdentity } from '@/lib/session';

export const metadata: Metadata = { title: 'Sign in' };

export default async function Login({ searchParams }: PageProps<'/admin/login'>) {
  if (await orNull(getIdentity())) redirect('/admin');
  const reason = firstParam((await searchParams).reason);
  return (
    <LoginView site={await getSite()}>
      <LoginForm notice={reason === 'signed-out' ? 'Please sign in to continue.' : ''} />
    </LoginView>
  );
}
