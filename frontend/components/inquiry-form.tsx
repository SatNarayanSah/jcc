'use client';

import Link from 'next/link';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { publicPost, RequestError } from '@/lib/client-api';
import { uuid } from '@/lib/uuid';
import { Dropdown } from './dropdown';
import { Field, focusFirstError, FormMessage } from './field';

type Errors = Record<string, string>;

function validate(values: { fullName: string; phone: string; email: string; message: string; consent: boolean }): Errors {
  const errors: Errors = {};
  if (values.fullName.length < 2 || values.fullName.length > 100) errors.fullName = 'Enter your full name (2 to 100 characters).';
  const digits = values.phone.replace(/\D/g, '');
  if (!/^\+?[\d\s().-]+$/.test(values.phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number, for example 98XXXXXXXX or +977 98XXXXXXXX.';
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address, or leave it blank.';
  }
  if (values.message.length > 1000) errors.message = 'The message can be at most 1,000 characters.';
  if (!values.consent) errors.consent = 'Tick the box so the college may contact you.';
  return errors;
}

export function InquiryForm({ programs, selected }: { programs: string[]; selected: string }) {
  // Kept until the server confirms storage, so a retry can never create a second record.
  const submissionId = useRef<string | null>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const [received, setReceived] = useState(false);

  useEffect(() => {
    if (received) confirmation.current?.focus();
  }, [received]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    const values = {
      fullName: read('fullName'), phone: read('phone'), email: read('email'),
      programInterest: read('programInterest'), message: read('message'), consent: data.has('consent'),
    };
    const found = validate(values);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    submissionId.current ??= uuid();
    try {
      const reply = await publicPost<{ received?: boolean }>('/inquiries', {
        ...values, submissionId: submissionId.current, website: read('website'),
      });
      if (reply?.received !== true) throw new RequestError(0, 'unavailable', 'Your inquiry was not confirmed. Try again.');
      submissionId.current = null;
      setReceived(true);
    } catch (error) {
      const failure = error as RequestError;
      const fields = failure.fieldErrors ?? {};
      setErrors(fields);
      setMessage(`${failure.message} Nothing you typed has been lost.`);
      if (Object.keys(fields).length) focusFirstError(form, fields);
    } finally {
      setPending(false);
    }
  }

  if (received) {
    return (
      <div className="rounded-md border-t-4 border-ember bg-mint p-5 sm:p-7">
        <h2 ref={confirmation} tabIndex={-1} className="text-section font-bold text-forest outline-none">
          Thank you. The college has received your inquiry.
        </h2>
        <p className="mt-2">This is a request for follow-up. It does not enroll you or hold a place.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/notices" className="btn btn-primary">View notices</Link>
          <button type="button" className="btn btn-secondary" onClick={() => setReceived(false)}>Send another inquiry</button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-5 rounded-md border-t-4 border-ember bg-white p-4 shadow-[0_0_0_1px_var(--color-line)] sm:p-7">
      <noscript><p>This form needs JavaScript. You can reach the college from the Contact page instead.</p></noscript>
      <FormMessage>{message}</FormMessage>
      <div className="grid items-start gap-5 sm:grid-cols-2">
      <Field name="fullName" label="Full name" error={errors.fullName}>
        {(control) => <input {...control} type="text" autoComplete="name" required maxLength={100} className="input" />}
      </Field>
      <Field name="phone" label="Phone number" error={errors.phone}>
        {(control) => <input {...control} type="tel" inputMode="tel" autoComplete="tel" required maxLength={40} className="input" />}
      </Field>
      </div>
      <Field name="email" label="Email" optional error={errors.email}>
        {(control) => <input {...control} type="email" inputMode="email" autoComplete="email" maxLength={254} className="input" />}
      </Field>
      <Field name="programInterest" label="Course you are interested in" optional error={errors.programInterest}>
        {(control) => (programs.length ? (
          <Dropdown {...control} label="Course you are interested in" defaultValue={selected || 'Undecided'}
            options={['Undecided', ...programs].map((program) => ({ value: program, label: program }))} />
        ) : (
          <input {...control} type="text" maxLength={120} defaultValue={selected} className="input" />
        ))}
      </Field>
      <Field name="message" label="Your question" optional hint="Up to 1,000 characters. Please leave out ID numbers and documents." error={errors.message}>
        {(control) => <textarea {...control} rows={4} maxLength={1000} className="input" />}
      </Field>
      {/* Hidden from people and assistive technology; only automated senders fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label className="flex min-h-11 items-start gap-3 py-2">
          <input type="checkbox" name="consent" required className="mt-0.5 size-6 shrink-0 accent-forest"
            aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
          <span>I agree that the college may contact me about admission.</span>
        </label>
        {errors.consent && <p id="consent-error" className="font-medium text-danger">{errors.consent}</p>}
      </div>
      <button type="submit" disabled={pending} className="btn btn-primary w-full px-6 text-lg sm:w-auto">
        {pending ? 'Sending…' : 'Send inquiry'}
      </button>
    </form>
  );
}
