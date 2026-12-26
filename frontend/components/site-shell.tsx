import Link from 'next/link';
import type { ReactNode } from 'react';
import { college, courses } from '@/lib/college';
import { Disclosure } from './disclosure';
import { CloseIcon, FacebookIcon, MenuIcon } from './icons';
import { NavLink } from './nav-link';

const PAGES = [
  ['/courses', 'Courses'], ['/notices', 'Notices'], ['/gallery', 'Gallery'], ['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact'],
] as const;
const PLACE = college.address ?? 'Janakpur, Dhanusha, Nepal';

const topLink = 'inline-flex min-h-10 items-center rounded-md px-2.5 text-[1.0625rem] font-medium transition-colors duration-150 hover:bg-leaf aria-[current=page]:bg-mint aria-[current=page]:text-forest-deep xl:px-3';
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
      <div className="shell relative flex min-h-15 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 py-1">
          <img src="/logo.png" alt="" width={192} height={156} className="h-9 w-auto shrink-0 lg:h-10" />
          <span className="min-w-0">
            <span className="block font-display text-xl font-bold leading-none text-forest lg:text-[1.4375rem]">{college.name}</span>
            <span className="hidden text-sm leading-tight text-muted sm:block">{PLACE}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {PAGES.map(([href, label]) => <NavLink key={href} href={href} className={topLink}>{label}</NavLink>)}
          <Link href="/admissions" className="btn btn-primary ml-2 px-3 xl:px-4">Ask about admission</Link>
        </nav>

        <nav aria-label="Main" className="lg:hidden">
          <Disclosure
            label={<><MenuIcon /> Menu</>} openLabel={<><CloseIcon /> Close</>}
            buttonClass="btn btn-secondary px-3"
            panelClass="absolute inset-x-0 top-full grid max-h-[calc(100dvh-4rem)] grid-cols-2 gap-1 overflow-y-auto border-b border-line bg-white p-3 shadow-md motion-safe:animate-menu"
          >
            {PAGES.map(([href, label]) => <NavLink key={href} href={href} className={panelLink}>{label}</NavLink>)}
            <Link href="/admissions" className="btn btn-primary col-span-2 mt-1">Ask about admission</Link>
          </Disclosure>
        </nav>
      </div>
    </header>
  );
}

const FOOTER: [string, [string, string][]][] = [
  ['Study', [
    ...courses.map((course): [string, string] => [`/courses?course=${course.slug}#${course.slug}`, course.name]),
    ['/admissions', 'Ask about admission'],
  ]],
  ['News', [['/notices', 'All notices'], ['/notices?category=admission', 'Admission notices'], ['/notices?category=exam', 'Exam notices'], ['/gallery', 'Gallery']]],
  ['College', [['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact'], ['/admin', 'Staff sign-in']]],
];
const footLink = 'inline-flex min-h-10 items-center leading-tight decoration-flame decoration-2 underline-offset-4 hover:underline lg:min-h-7';

function Footer() {
  return (
    <footer className="on-dark bg-forest text-white">
      <div className="shell grid gap-x-10 gap-y-5 py-5 lg:grid-cols-[1fr_1.7fr] lg:py-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="shrink-0 rounded-md bg-white p-2"><img src="/logo.png" alt="" width={192} height={156} loading="lazy" className="h-9 w-auto" /></span>
            <div>
              <p className="font-display text-xl font-bold leading-tight">{college.name}</p>
              <p className="text-white/85">{PLACE}</p>
            </div>
          </div>
          {(college.phone || college.email) && (
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {college.phone && <li><a className={footLink} href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a></li>}
              {college.email && <li><a className={footLink} href={`mailto:${college.email}`}>{college.email}</a></li>}
            </ul>
          )}
          <a className="btn btn-outline mt-3" href={college.facebook}><FacebookIcon /> Follow on Facebook</a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-3 sm:grid-cols-[1.7fr_1fr_1fr]">
          {FOOTER.map(([title, links], index) => (
            <div key={title} className={index === 0 ? 'col-span-2 sm:col-span-1' : ''}>
              <h2 className="text-xl font-bold leading-snug text-flame">{title}</h2>
              <ul className={index === 0 ? 'max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6' : ''}>
                {links.map(([href, label]) => (
                  <li key={href}><Link href={href} prefetch={href === '/admin' ? false : undefined} className={footLink}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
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

/** Page title on a solid block with the site's geometric pattern, lined up with the content under it. */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pt-2">
      <div className="page flex items-stretch justify-between bg-forest text-white">
        <div className="min-w-0 px-4 py-4 lg:px-5">
          <h1 className="text-title font-bold">{title}</h1>
          {children && <div className="mt-1 max-w-[75ch] text-lg leading-snug text-white/90">{children}</div>}
        </div>
        <div className="w-24 shrink-0 bg-[url(/art/pattern.svg)] bg-size-[12rem_8rem] sm:w-77 sm:bg-size-[auto_200%]" />
      </div>
    </div>
  );
}
