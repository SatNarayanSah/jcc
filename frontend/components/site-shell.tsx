import Link from 'next/link';
import type { ReactNode } from 'react';
import { courseLink, getSite, pageInfo, type PageSlug, requireSite, telephone } from '@/lib/content';
import type { SiteContent } from '@/lib/types';
import { Disclosure } from './disclosure';
import { CloseIcon, FacebookIcon, MailIcon, MenuIcon, NextIcon, PhoneIcon, PlaceIcon } from './icons';
import { NavLink } from './nav-link';
import { Photo } from './photo';
import { RetryNotice } from './retry';

const MENU: PageSlug[] = ['courses', 'notices', 'gallery', 'about', 'faq', 'contact'];

const topLink = 'inline-flex min-h-11 items-center px-2 text-[1.0625rem] font-bold text-ink transition-colors duration-150 hover:text-forest aria-[current=page]:text-forest aria-[current=page]:underline aria-[current=page]:decoration-ember aria-[current=page]:decoration-3 aria-[current=page]:underline-offset-8 xl:px-3';
const panelLink = 'flex min-h-11 items-center rounded-md px-3 font-bold transition-colors duration-150 hover:bg-mint aria-[current=page]:bg-mint aria-[current=page]:text-forest';

export function SkipLink() {
  return (
    <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:px-4 focus:py-2">
      Skip to content
    </a>
  );
}

function Logo({ college: { name, logo }, dark = false }: { college: SiteContent['college']; dark?: boolean }) {
  const [first, ...rest] = name.split(' ');
  return (
    <>
      {logo && (
        <span className={dark ? 'shrink-0 bg-white p-2 leaf-[1rem]' : 'shrink-0'}>
          <Photo eager={!dark} image={logo} alt="" sizes="80px" className="h-10 w-auto max-w-24 object-contain lg:h-12" />
        </span>
      )}
      <span className={`min-w-0 font-head text-xl font-black leading-[1.05] lg:text-2xl ${dark ? 'text-white' : 'text-forest'}`}>
        {first} {rest.length > 0 && <span className={`block ${dark ? '' : 'text-ember'}`}>{rest.join(' ')}</span>}
      </span>
    </>
  );
}

/** Orange on the left, green on the right, above the main bar. It scrolls away; the main bar stays. */
function TopBar({ college }: { college: SiteContent['college'] }) {
  return (
    <div className="on-dark hidden h-11 bg-forest text-white lg:block">
      <div className="shell flex h-full items-center justify-between">
        {college.facebook ? (
          <div className="relative flex h-full items-center gap-2.5 bg-ember pr-8 text-big font-bold text-white before:absolute before:right-full before:h-full before:w-[50vw] before:bg-ember">
            Follow us:
            <a href={college.facebook} aria-label="Facebook" className="grid size-8 place-items-center rounded-full bg-forest text-white transition-colors duration-150 hover:bg-white hover:text-forest [&_svg]:size-4"><FacebookIcon /></a>
          </div>
        ) : <span />}
        <ul className="flex items-center divide-x divide-white/30 *:flex *:items-center *:gap-2 *:px-5">
          <li className="last:pr-0"><PlaceIcon /> {college.address}</li>
          {college.email && <li className="last:pr-0"><MailIcon /> <a href={`mailto:${college.email}`} className="hover:underline">{college.email}</a></li>}
          {college.phone && <li className="last:pr-0"><PhoneIcon /> <a href={telephone(college.phone)} className="hover:underline">{college.phone}</a></li>}
        </ul>
      </div>
    </div>
  );
}

function Header({ site }: { site: SiteContent }) {
  const links = MENU.map((slug) => ({ href: `/${slug}`, label: pageInfo(site, slug).menu }));
  const ask = site.admission.button;
  return (
    <header className="sticky top-0 z-40 overflow-x-clip bg-white shadow-soft lg:-top-11">
      <TopBar college={site.college} />
      <div className="shell relative flex min-h-16 items-center justify-between gap-3 lg:min-h-20">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 py-1"><Logo college={site.college} /></Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {links.map(({ href, label }) => <NavLink key={href} href={href} className={topLink}>{label}</NavLink>)}
          <Link href="/admissions" className="btn btn-primary ml-3">{ask}</Link>
        </nav>

        <nav aria-label="Main" className="lg:hidden">
          <Disclosure
            label={<><MenuIcon /> Menu</>} openLabel={<><CloseIcon /> Close</>}
            buttonClass="btn btn-primary px-3.5"
            panelClass="absolute inset-x-0 top-full grid max-h-[calc(100dvh-4rem)] grid-cols-2 gap-1 overflow-y-auto border-t border-line bg-white p-3 shadow-lg motion-safe:animate-menu"
          >
            {links.map(({ href, label }) => <NavLink key={href} href={href} className={panelLink}>{label}</NavLink>)}
            <Link href="/admissions" className="btn btn-primary col-span-2 mt-1">{ask}</Link>
          </Disclosure>
        </nav>
      </div>
    </header>
  );
}

const footLink = 'inline-flex min-h-10 items-center gap-2 leading-tight text-white/90 transition-colors duration-150 before:border-y-4 before:border-l-5 before:border-y-transparent before:border-l-ember hover:text-white hover:underline lg:min-h-8';
const chip = 'grid size-8 shrink-0 place-items-center bg-ember text-white leaf-[0.625rem] [&_svg]:size-4';

function Footer({ site }: { site: SiteContent }) {
  const { college } = site;
  const page = (slug: PageSlug): [string, string] => [`/${slug}`, pageInfo(site, slug).menu];
  const groups: [string, [string, string][]][] = [
    [pageInfo(site, 'courses').menu, [
      ...site.courses.items.map((course): [string, string] => [courseLink(course.slug), course.name]),
      ['/admissions', site.admission.button],
    ]],
    [pageInfo(site, 'notices').menu, [['/notices', 'All notices'], ['/notices?category=admission', 'Admission notices'], ['/notices?category=exam', 'Exam notices'], page('gallery')]],
    ['College', [page('about'), page('faq'), page('contact'), ['/admin', 'Staff sign-in']]],
  ];
  return (
    <footer className="on-dark bg-forest text-white">
      <div className="shell grid gap-x-10 gap-y-6 py-8 lg:grid-cols-[1.1fr_1.9fr] lg:py-11">
        <div>
          <div className="flex items-center gap-3"><Logo college={college} dark /></div>
          <p className="mt-4 max-w-[42ch] leading-snug text-white/90">{college.description}</p>
          <ul className="mt-3 space-y-2 *:flex *:items-center *:gap-3">
            {college.phone && <li><span className={chip}><PhoneIcon /></span><a className="hover:underline" href={telephone(college.phone)}>{college.phone}</a></li>}
            <li><span className={chip}><PlaceIcon /></span>{college.address}</li>
            {college.email && <li><span className={chip}><MailIcon /></span><a className="hover:underline" href={`mailto:${college.email}`}>{college.email}</a></li>}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-5 sm:grid-cols-[1.6fr_1fr_1fr]">
          {groups.map(([title, links], index) => (
            <div key={title} className={index === 0 ? 'col-span-2 sm:col-span-1' : ''}>
              <h2 className="text-xl font-bold leading-tight">{title}</h2>
              <span className="mb-2 mt-2 block h-[3px] w-20 bg-linear-to-r from-white/25 from-20% via-ember via-20% to-white/25 to-55%" />
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}><Link href={href} prefetch={href === '/admin' ? false : undefined} className={footLink}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-4">
          <p className="text-white/90">© {new Date().getFullYear()} <span className="font-bold text-white">{college.name}</span>.{college.footerNote && <span className="block text-sm sm:inline"> {college.footerNote}</span>}</p>
          {college.facebook && <a className="grid size-11 place-items-center bg-white text-ember transition-colors duration-150 leaf-[0.75rem] hover:bg-ember hover:text-white" href={college.facebook} aria-label="Facebook"><FacebookIcon /></a>}
        </div>
      </div>
    </footer>
  );
}

export async function SiteShell({ children }: { children: ReactNode }) {
  const site = await getSite();
  if (!site) {
    return (
      <main className="mx-auto max-w-lg p-4">
        <h1 className="text-section font-bold">Something went wrong</h1>
        <RetryNotice what="This website" />
      </main>
    );
  }
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header site={site} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer site={site} />
    </div>
  );
}

/** Title and path on a dark photo. A `page` brings its own words; otherwise pass a title. `plain` leaves the h1 to the page, as on a single notice. */
export async function PageHead({ page, title: given, children, plain = false, parent }: {
  page?: PageSlug; title?: string; children?: ReactNode; plain?: boolean; parent?: PageSlug;
}) {
  const site = await requireSite();
  const own = page && pageInfo(site, page);
  const title = own?.title ?? given;
  const text = own?.text || children;
  const Title = plain ? 'p' : 'h1';
  const { banner } = site.pages;
  return (
    <div className="on-dark relative bg-forest text-center text-white">
      {banner && <Photo eager image={banner} alt="" sizes="100vw" className="absolute inset-0 size-full object-cover opacity-30" />}
      <div className="shell relative py-7 lg:py-11">
        <Title className="font-head text-title font-black">{title}</Title>
        <nav aria-label="Breadcrumb" className="mt-1.5">
          <ol className="flex flex-wrap items-center justify-center gap-x-1.5 font-bold [&_svg]:size-4">
            <li className="flex items-center gap-1.5"><Link href="/" className="hover:underline">Home</Link> <NextIcon /></li>
            {parent && <li className="flex items-center gap-1.5"><Link href={`/${parent}`} className="hover:underline">{pageInfo(site, parent).menu}</Link> <NextIcon /></li>}
            <li aria-current="page" className="underline decoration-ember decoration-3 underline-offset-4">{title}</li>
          </ol>
        </nav>
        {text && <div className="mx-auto mt-2 max-w-[65ch] text-balance leading-snug text-white/90 sm:text-lg">{text}</div>}
      </div>
    </div>
  );
}
