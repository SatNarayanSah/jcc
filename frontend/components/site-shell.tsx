import Link from 'next/link';
import type { ReactNode } from 'react';
import { college } from '@/lib/college';
import { Disclosure } from './disclosure';
import { ChevronDown, CloseIcon, MenuIcon } from './icons';
import { NavLink } from './nav-link';

const MAIN = [['/courses', 'Courses'], ['/notices', 'Notices'], ['/gallery', 'Gallery']] as const;
const COLLEGE = [['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']] as const;

const topLink = 'inline-flex min-h-11 items-center gap-1 border-b-[3px] border-transparent px-3 text-lg font-medium transition-colors duration-150 hover:border-sun aria-[current=page]:border-ember aria-[current=page]:text-forest';
const panelLink = 'flex min-h-11 items-center rounded-md px-3 text-lg font-medium transition-colors duration-150 hover:bg-leaf aria-[current=page]:bg-leaf aria-[current=page]:text-forest';

export function SkipLink() {
  return (
    <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:px-4 focus:py-2">
      Skip to content
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-line)]">
      <div className="shell relative flex min-h-16 lg:min-h-18 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 py-1.5">
          <img src="/logo.png" alt="" width={192} height={156} className="h-9 w-auto shrink-0 lg:h-11" />
          <span className="text-lg font-bold leading-[1.1] text-forest lg:text-xl">{college.name}</span>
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

const footLink = 'inline-flex min-h-11 items-center text-lg underline-offset-4 transition-colors duration-150 hover:text-sun hover:underline';

function Footer() {
  return (
    <footer className="on-dark bg-forest text-white">
      <div className="band-dark" />
      <div className="shell grid gap-8 py-10 md:grid-cols-[1fr_auto] lg:py-14">
        <div>
          <p className="max-w-[14ch] text-section font-bold">{college.name}</p>
          {college.address && <p className="mt-2">{college.address}</p>}
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {college.phone && <li><a className={footLink} href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a></li>}
            {college.email && <li><a className={footLink} href={`mailto:${college.email}`}>{college.email}</a></li>}
            <li><a className={`${footLink} underline`} href={college.facebook}>Facebook page</a></li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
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

const ART = { bird: [240, 180], branch: [360, 180], fish: [400, 170], lotus: [240, 240] } as const;

/** Page title on the college green, with one drawing and the painted border under it. */
export function PageHead({ title, art = 'branch', children }: { title: string; art?: keyof typeof ART; children?: ReactNode }) {
  const [width, height] = ART[art];
  return (
    <div className="on-dark mb-8 overflow-hidden bg-forest text-white lg:mb-12">
      <div className="shell flex min-h-36 items-center justify-between gap-4 lg:min-h-52">
        <div className="min-w-0 py-7 lg:py-10">
          <h1 className="text-title font-bold">{title}</h1>
          {children && <div className="mt-3 max-w-[48ch] text-lg text-white/90 lg:text-xl">{children}</div>}
        </div>
        <img src={`/art/${art}.svg`} alt="" width={width} height={height}
          className="h-auto w-24 shrink-0 self-end pb-4 sm:h-36 sm:w-auto lg:h-46 lg:pb-5" />
      </div>
      <div className="band-dark" />
    </div>
  );
}
