'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RequestError, staffSend } from '@/lib/client-api';
import { Disclosure } from '../disclosure';
import { CloseIcon, MenuIcon } from '../icons';
import { NavLink } from '../nav-link';

const LINKS = [
  ['/admin', 'Dashboard'], ['/admin/notices', 'Notices'], ['/admin/gallery', 'Gallery'], ['/admin/inquiries', 'Inquiries'],
] as const;
const item = 'flex min-h-11 w-full items-center rounded-md px-3 font-medium transition-colors duration-150 hover:bg-white/15 aria-[current=page]:bg-white aria-[current=page]:text-forest';

function Items() {
  const [problem, setProblem] = useState('');
  async function signOut() {
    try {
      await staffSend('POST', '/auth/logout');
    } catch (error) {
      // An already ended session is signed out; anything else is not, so say so.
      if (!(error instanceof RequestError) || error.status !== 401) {
        return setProblem('You are still signed in. Check your connection and try again.');
      }
    }
    // A full page load clears private pages the router may still hold.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign('/admin/login');
  }
  return (
    <>
      {LINKS.map(([href, label]) => <NavLink key={href} href={href} exact={href === '/admin'} className={item}>{label}</NavLink>)}
      <Link href="/" className={`${item} mt-2 border-t border-white/25`}>View website</Link>
      <button type="button" className={item} onClick={signOut}>Sign out</button>
      <p role="alert" className="px-3 text-sm">{problem}</p>
    </>
  );
}

export function AdminNav({ email }: { email: string }) {
  return (
    <header className="bg-forest text-white lg:sticky lg:top-0 lg:h-dvh lg:w-56 lg:shrink-0 lg:overflow-y-auto">
      <div className="relative flex min-h-16 items-center justify-between gap-3 px-4 lg:block lg:pt-4">
        <div className="min-w-0">
          <p className="font-bold">JCC staff area</p>
          <p className="truncate text-sm text-white/80">{email}</p>
        </div>
        <nav aria-label="Staff" className="lg:hidden">
          <Disclosure
            label={<><MenuIcon /> Menu</>} openLabel={<><CloseIcon /> Close</>} buttonClass="btn btn-secondary px-3"
            panelClass="absolute inset-x-0 top-full z-30 bg-forest p-3 shadow-lg motion-safe:animate-menu"
          >
            <Items />
          </Disclosure>
        </nav>
      </div>
      <nav aria-label="Staff" className="hidden px-1 py-3 lg:block"><Items /></nav>
    </header>
  );
}
