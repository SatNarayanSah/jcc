'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RequestError, staffSend } from '@/lib/client-api';
import { Disclosure } from '../disclosure';
import { CloseIcon, ExternalIcon, HomeIcon, InboxIcon, MenuIcon, NoticeIcon, PhotoIcon, SignOutIcon } from '../icons';
import { NavLink } from '../nav-link';

const LINKS = [
  ['/admin', 'Dashboard', HomeIcon], ['/admin/notices', 'Notices', NoticeIcon],
  ['/admin/gallery', 'Gallery', PhotoIcon], ['/admin/inquiries', 'Inquiries', InboxIcon],
] as const;
const item = 'flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-lg font-medium transition-colors duration-150 hover:bg-white/15 aria-[current=page]:bg-sun aria-[current=page]:text-forest-deep';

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
      {LINKS.map(([href, label, Icon]) => <NavLink key={href} href={href} exact={href === '/admin'} className={item}><Icon /> {label}</NavLink>)}
      <hr className="my-3 border-white/25" />
      <Link href="/" className={item}><ExternalIcon /> View website</Link>
      <button type="button" className={item} onClick={signOut}><SignOutIcon /> Sign out</button>
      <p role="alert" className="px-3 text-sm">{problem}</p>
    </>
  );
}

export function AdminNav({ email }: { email: string }) {
  return (
    <header className="on-dark bg-forest text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:flex-col lg:shrink-0 lg:overflow-y-auto">
      <div className="relative flex min-h-16 items-center justify-between gap-3 px-4 lg:block lg:px-6 lg:pt-6">
        <div className="min-w-0">
          <p className="text-xl font-bold leading-tight">JCC staff area</p>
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
      <nav aria-label="Staff" className="hidden px-3 py-5 lg:block"><Items /></nav>
      <img src="/art/bird.svg" alt="" width={240} height={180} className="mx-auto mt-auto hidden w-36 pb-4 lg:block lg:[@media(max-height:640px)]:hidden" />
      <div className="band-dark hidden shrink-0 lg:block" />
    </header>
  );
}
