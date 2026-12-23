import Link from 'next/link';
import type { ReactNode } from 'react';
import { college } from '@/lib/college';
import { Disclosure } from './disclosure';
import { ChevronDown, CloseIcon, MenuIcon } from './icons';
import { NavLink } from './nav-link';

const MAIN = [['/courses', 'Courses'], ['/notices', 'Notices'], ['/gallery', 'Gallery']] as const;
const COLLEGE = [['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']] as const;

const topLink = 'inline-flex min-h-11 items-center gap-1 border-b-2 border-transparent px-3 font-medium transition-colors duration-150 hover:border-ember aria-[current=page]:border-ember aria-[current=page]:text-forest';
const panelLink = 'flex min-h-11 items-center rounded-md px-3 font-medium transition-colors duration-150 hover:bg-leaf aria-[current=page]:bg-leaf aria-[current=page]:text-forest';

export function SkipLink() {
  return (
    <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:px-4 focus:py-2">
      Skip to content
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell relative flex min-h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 py-1.5">
          <img src="/logo.png" alt="" width={192} height={156} className="h-8 w-auto shrink-0 sm:h-9" />
          <span className="text-[1.0625rem] font-bold leading-tight text-forest">{college.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {MAIN.map(([href, label]) => <NavLink key={href} href={href} className={topLink}>{label}</NavLink>)}
          <Disclosure
            className="relative" label={<>College <ChevronDown /></>} buttonClass={topLink}
            panelClass="absolute right-0 top-full z-10 mt-1 w-44 rounded-lg border border-line bg-white p-1 shadow-md motion-safe:animate-menu"
          >
            {COLLEGE.map(([href, label]) => <NavLink key={href} href={href} className={panelLink}>{label}</NavLink>)}
          </Disclosure>
          <Link href="/admissions" className="btn btn-primary ml-2">Ask about admission</Link>
        </nav>

        <nav aria-label="Main" className="lg:hidden">
          <Disclosure
            label={<><MenuIcon /> Menu</>} openLabel={<><CloseIcon /> Close</>}
            buttonClass="btn btn-secondary px-3"
            panelClass="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white p-3 shadow-md motion-safe:animate-menu"
          >
            <div className="grid grid-cols-2 gap-1">
              {[...MAIN, ...COLLEGE].map(([href, label]) => <NavLink key={href} href={href} className={panelLink}>{label}</NavLink>)}
            </div>
            <Link href="/admissions" className="btn btn-primary mt-2 w-full">Ask about admission</Link>
          </Disclosure>
        </nav>
      </div>
    </header>
  );
}

const footLink = 'inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-150 hover:underline';

function Footer() {
  return (
    <footer className="mt-10 border-t-4 border-ember bg-forest text-white">
      <div className="shell flex flex-col gap-4 py-6 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-bold">{college.name}</p>
          {college.address && <p className="mt-1">{college.address}</p>}
          <ul className="flex flex-wrap gap-x-5">
            {college.phone && <li><a className={footLink} href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a></li>}
            {college.email && <li><a className={footLink} href={`mailto:${college.email}`}>{college.email}</a></li>}
            <li><a className={`${footLink} underline`} href={college.facebook}>Facebook page</a></li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-4">
            {[...MAIN, ...COLLEGE, ['/admissions', 'Admission'], ['/admin', 'Staff sign-in']].map(([href, label]) => (
              <li key={href}><Link href={href} prefetch={href === '/admin' ? false : undefined} className={footLink}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pb-5 pt-6 lg:pt-8">
      <h1 className="text-title font-bold tracking-tight text-forest">{title}</h1>
      {children && <div className="mt-2 max-w-[65ch] text-lg text-muted">{children}</div>}
    </div>
  );
}
