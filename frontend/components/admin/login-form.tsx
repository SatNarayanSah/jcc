'use client';

import { type FormEvent, useState } from 'react';
import { publicPost, type RequestError } from '@/lib/client-api';
import { Field, focusFirstError, FormMessage } from '../field';

export function LoginForm({ notice }: { notice: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email')).trim();
    const password = String(data.get('password'));
    const found: Record<string, string> = {};
    if (!email) found.email = 'Enter your email.';
    if (!password) found.password = 'Enter your password.';
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return focusFirstError(form, found);
    setPending(true);
    try {
      await publicPost('/auth/login', { email, password });
      // A full page load, so nothing from before sign-in is reused.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign('/admin');
    } catch (error) {
      setErrors((error as RequestError).fieldErrors ?? {});
      setMessage((error as Error).message);
      setPending(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4 rounded-lg border border-line bg-white p-4 sm:p-5">
      {notice && !message && <p role="status" className="rounded-lg bg-leaf p-3">{notice}</p>}
      <FormMessage>{message}</FormMessage>
      <Field name="email" label="Email" error={errors.email}>
        {(control) => <input {...control} type="email" autoComplete="username" required maxLength={254} className="input" />}
      </Field>
      <Field name="password" label="Password" error={errors.password}>
        {(control) => <input {...control} type="password" autoComplete="current-password" required maxLength={200} className="input" />}
      </Field>
      <button type="submit" disabled={pending} className="btn btn-primary w-full">{pending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}
