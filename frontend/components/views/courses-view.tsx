import Link from 'next/link';
import { ArrowRight, CapIcon, CheckIcon, ClockIcon, NamedIcon } from '@/components/icons';
import { Photo } from '@/components/photo';
import { PageBanner } from '@/components/site-frame';
import { courseLink, edit, part } from '@/lib/site';
import type { SiteContent } from '@/lib/types';

const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);

/** One tab for each course, and everything about the open one below. `wanted` is its address; otherwise the first opens. */
export function CoursesView({ site, wanted = '' }: { site: SiteContent; wanted?: string }) {
  const { items: courses, askButton, unknown } = site.courses;
  const index = Math.max(0, courses.findIndex((course) => course.slug === wanted));
  const course = courses.at(index);
  if (!course) {
    return (
      <>
        <PageBanner site={site} page="courses" />
        <p {...part('list')} className="shell py-9 text-lg">Courses will appear here once the college adds them.</p>
      </>
    );
  }

  const path = `courses.items.${index}`;
  // The first four matter to everyone, so a gap is said openly. The others are left out until the college fills them in.
  const facts = ([
    ['Duration', 'duration', course.duration || unknown], ['Who can join', 'entry', course.entry],
    ['Eligibility', 'eligibility', course.eligibility || unknown], ['Schedule', 'schedule', course.schedule || unknown],
    ['University', 'affiliation', course.affiliation], ['Seats', 'seats', course.seats], ['Fees', 'fees', course.fees],
  ] as const).filter(([, , value]) => value);
  const lists = ([['Subjects', 'subjects', lines(course.subjects)], ['Work after the course', 'careers', lines(course.careers)]] as const)
    .filter(([, , items]) => items.length);

  return (
    <>
      <PageBanner site={site} page="courses" />
      <div {...part('list')} className="shell py-5 lg:py-9">
        <nav aria-label="Courses">
          <ul className="grid gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-3">
            {courses.map((item, at) => (
              <li key={item.slug} {...edit(`courses.items.${at}`)} className="lg:min-w-0 lg:flex-1 lg:basis-60">
                {/* Links rather than buttons: every course has its own address to share, and they work before scripts load. */}
                <Link href={courseLink(item.slug)} scroll={false} aria-current={at === index ? 'true' : undefined}
                  className="group flex h-full min-h-14 items-center gap-3 border-2 border-forest px-3 py-2 text-big font-bold leading-tight transition-colors duration-150 leaf-[1.5rem] hover:bg-mint aria-[current=true]:border-ember aria-[current=true]:bg-ember aria-[current=true]:text-white lg:px-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-white group-aria-[current=true]:bg-white group-aria-[current=true]:text-ember"><NamedIcon name={item.icon} /></span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article aria-labelledby="course" className="mt-5 bg-white p-4 shadow-soft leaf-[2.75rem] sm:p-6 lg:mt-7 lg:p-8">
          <div className="grid items-start gap-x-9 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
            <div className="min-w-0">
              <div className="relative">
                {course.image ? (
                  <Photo eager image={course.image} edit={`${path}.image`} sizes="(min-width: 1024px) 640px, 100vw" className="h-44 w-full object-cover leaf-[2rem] sm:h-64 lg:h-72" />
                ) : (
                  <div {...edit(`${path}.image`)} className="grid h-28 place-items-center bg-forest text-white leaf-[2rem] lg:h-44 [&_svg]:size-16"><NamedIcon name={course.icon} /></div>
                )}
                <span {...edit(`${path}.level`)} className="absolute -right-1 top-4 inline-flex items-center gap-1.5 bg-forest px-4 py-1.5 font-bold text-white outline-2 outline-white leaf-[1rem]"><CapIcon /> {course.level}</span>
              </div>
              <h2 id="course" {...edit(`${path}.name`)} className="mt-4 text-heading font-black">{course.name}</h2>
              <p {...edit(`${path}.about`)} className="mt-2 text-lg leading-snug lg:text-xl">{course.about}</p>
              {course.overview && (
                <div {...edit(`${path}.overview`)} className="mt-3 max-w-[70ch] space-y-3 text-muted [overflow-wrap:anywhere]">
                  {course.overview.split(/\n{2,}/).map((paragraph, at) => <p key={at} className="whitespace-pre-line">{paragraph}</p>)}
                </div>
              )}
            </div>

            <div className="on-dark min-w-0 bg-forest p-5 text-white leaf-[2.25rem] lg:p-6">
              <h3 className="flex items-center gap-2 text-section font-black"><ClockIcon /> Course details</h3>
              <dl className="mt-3 divide-y divide-white/20 border-y border-white/20">
                {facts.map(([label, field, value]) => (
                  <div key={field} {...edit(`${path}.${field}`)} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5 leading-snug">
                    <dt className="font-bold">{label}</dt>
                    <dd className="min-w-0 whitespace-pre-line [overflow-wrap:anywhere]">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/admissions?course=${course.slug}`} {...edit('courses.askButton')} className="btn btn-primary mt-4 w-full">
                {askButton}<span className="sr-only"> {course.name}</span> <ArrowRight />
              </Link>
            </div>
          </div>

          {lists.length > 0 && (
            <div className={`mt-6 grid gap-x-9 gap-y-6 border-t border-line pt-5 ${lists.length > 1 ? 'lg:grid-cols-[1.35fr_1fr]' : ''}`}>
              {lists.map(([label, field, items]) => (
                <section key={field} aria-labelledby={field} {...edit(`${path}.${field}`)}>
                  <h3 id={field} className="text-section font-black">{label}</h3>
                  <ul className={`mt-2 grid gap-x-6 gap-y-1.5 ${field === 'subjects' ? 'sm:grid-cols-2' : ''}`}>
                    {items.map((item, at) => <li key={at} className="flex min-w-0 gap-2 leading-snug [overflow-wrap:anywhere] [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_svg]:text-ember"><CheckIcon /> {item}</li>)}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </article>
      </div>
    </>
  );
}
