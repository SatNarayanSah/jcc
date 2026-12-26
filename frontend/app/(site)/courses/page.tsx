import Link from 'next/link';
import { CourseCard, CourseIcon } from '@/components/course-list';
import { ChevronDown } from '@/components/icons';
import { Photo } from '@/components/photo';
import { Highlight } from '@/components/section-head';
import { PageHead } from '@/components/site-shell';
import { firstParam } from '@/lib/api';
import { pageMetadata, requireSite } from '@/lib/content';
import type { Course } from '@/lib/types';

export const generateMetadata = () => pageMetadata('courses');

const ROWS: [string, (course: Course) => string][] = [
  ['What you study', (course) => course.about],
  ['Duration', (course) => course.duration],
  ['Eligibility', (course) => course.eligibility],
  ['Schedule', (course) => course.schedule],
];

const Ask = ({ course, label }: { course: Course; label: string }) => (
  <Link href={`/admissions?course=${course.slug}`} className="btn btn-primary">
    {label}<span className="sr-only"> {course.name}</span>
  </Link>
);

export default async function Courses({ searchParams }: PageProps<'/courses'>) {
  const [{ courses: { items: courses, askButton, unknown, sharedTitle } }, params] = await Promise.all([requireSite(), searchParams]);
  const wanted = firstParam(params.course);
  const chosen = courses.some((course) => course.slug === wanted) ? wanted : '';
  // An answer that fits every course is said once under the cards on wide screens; others go on their own card.
  const answers = ROWS.slice(2).map(([label, read]) => ({ label, read, shared: new Set(courses.map(read)).size === 1 }));
  const shared = answers.filter((answer) => answer.shared);
  const own = answers.filter((answer) => !answer.shared);
  return (
    <>
      <PageHead page="courses" />
      {!courses.length && <p className="shell py-9 text-lg">Courses will appear here once the college adds them.</p>}

      <div className="shell space-y-3 py-5 md:hidden">
        {courses.map((course, index) => (
          <details key={course.slug} id={course.slug} open={chosen ? course.slug === chosen : index === 0} className="group overflow-hidden bg-white shadow-soft scroll-mt-19 leaf-[1.75rem]">
            <summary className="flex min-h-17 list-none items-center gap-3 px-4 py-2 -outline-offset-3 [&::-webkit-details-marker]:hidden">
              <CourseIcon course={course} />
              <span className="min-w-0 flex-1">
                <span className="block font-head text-xl font-bold leading-tight">{course.name}</span>
                {course.duration && <span className="text-sm text-muted">{course.duration}</span>}
              </span>
              <span className="group-open:rotate-180"><ChevronDown /></span>
            </summary>
            {course.image && <Photo image={course.image} sizes="100vw" className="h-36 w-full object-cover" />}
            <dl className="space-y-2 border-t border-line px-3 py-3">
              {ROWS.map(([label, read]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-2">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="min-w-0 whitespace-pre-line [overflow-wrap:anywhere]">{read(course) || unknown}</dd>
                </div>
              ))}
            </dl>
            <div className="px-3 pb-3 *:w-full"><Ask course={course} label={askButton} /></div>
          </details>
        ))}
      </div>

      <div className="shell hidden py-9 md:block lg:py-11">
        <ul className="grid grid-cols-3 gap-4 lg:gap-6">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} unknown={unknown} className={course.slug === chosen ? 'outline-3 outline-ember' : ''} title={<h2 className="font-bold">{course.name}</h2>}>
              {own.length > 0 && (
                <dl className="mt-3 space-y-1 leading-snug">
                  {own.map(({ label, read }) => <div key={label}><dt className="inline font-bold">{label}: </dt><dd className="inline">{read(course) || unknown}</dd></div>)}
                </dl>
              )}
              <div className="mt-3 *:w-full"><Ask course={course} label={askButton} /></div>
            </CourseCard>
          ))}
        </ul>
      </div>

      {courses.length > 0 && shared.length > 0 && (
        <section aria-labelledby="every" className="shell hidden pb-9 md:block lg:pb-11">
          <div className="on-dark grid items-center gap-x-10 gap-y-4 bg-forest p-6 text-white leaf-[2.75rem] lg:grid-cols-[1fr_1.6fr] lg:p-8">
            <h2 id="every" className="text-title font-black"><Highlight text={sharedTitle} /></h2>
            <dl className="space-y-2">
              {shared.map(({ label, read }) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-3"><dt className="font-bold">{label}</dt><dd className="whitespace-pre-line leading-snug">{read(courses[0]) || unknown}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      )}
    </>
  );
}
