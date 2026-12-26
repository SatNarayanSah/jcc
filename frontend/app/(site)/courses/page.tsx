import type { Metadata } from 'next';
import Link from 'next/link';
import { COURSE_COLOURS, CourseArt } from '@/components/course-art';
import { ChevronDown } from '@/components/icons';
import { PageHead } from '@/components/site-shell';
import { firstParam } from '@/lib/api';
import { type Course, courses } from '@/lib/college';

export const metadata: Metadata = {
  title: 'Courses',
  description: 'Compare the bachelor’s courses at Janakpur Community College by duration and eligibility.',
  alternates: { canonical: '/courses' },
};

const ROWS: [string, (course: Course) => string | null][] = [
  ['What you study', (course) => course.about],
  ['Duration', (course) => course.duration],
  ['Eligibility', (course) => course.eligibility],
  ['Schedule', (course) => course.schedule],
];
const UNKNOWN = 'Ask the college';
/** The column someone arrived for. */
const CHOSEN = 'bg-[#fdf4d9]';

const Ask = ({ course }: { course: Course }) => (
  <Link href={`/admissions?course=${course.slug}`} className="btn btn-primary">
    Ask about this course<span className="sr-only"> {course.name}</span>
  </Link>
);

export default async function Courses({ searchParams }: PageProps<'/courses'>) {
  const wanted = firstParam((await searchParams).course);
  const chosen = courses.some((course) => course.slug === wanted) ? wanted : '';
  return (
    <>
      <PageHead title="Compare courses">See what each course covers, how long it takes and who can apply.</PageHead>

      <div className="shell space-y-2 pb-4 pt-2 md:hidden">
        {courses.map((course, index) => (
          <details key={course.slug} id={course.slug} open={chosen ? course.slug === chosen : index === 0} className="page panel group scroll-mt-17">
            <summary className={`flex min-h-18 list-none items-center gap-3 px-3 py-2 [&::-webkit-details-marker]:hidden ${COURSE_COLOURS[course.art]}`}>
              <CourseArt course={course} className="size-14 shrink-0" />
              <span className="flex-1">
                <span className="block font-display text-lg font-semibold leading-tight">{course.name}</span>
                {course.duration && <span>{course.duration}</span>}
              </span>
              <span className="group-open:rotate-180"><ChevronDown /></span>
            </summary>
            <dl className="space-y-2 px-3 py-3">
              {ROWS.map(([label, read]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-2">
                  <dt className="font-semibold text-forest">{label}</dt>
                  <dd>{read(course) ?? UNKNOWN}</dd>
                </div>
              ))}
            </dl>
            <div className="px-3 pb-3 *:w-full"><Ask course={course} /></div>
          </details>
        ))}
      </div>

      <div className="shell hidden py-5 md:block">
        <div className="panel overflow-hidden">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Course comparison</caption>
            <thead>
              <tr>
                <td className="w-32 bg-leaf lg:w-40" />
                {courses.map((course) => (
                  <th key={course.slug} scope="col" className={`px-4 py-2.5 ${COURSE_COLOURS[course.art]}`}>
                    <span className="flex items-center gap-3 max-lg:flex-col max-lg:items-start max-lg:gap-1">
                      <CourseArt course={course} className="size-20 shrink-0" />
                      <span className="font-display text-xl font-semibold leading-tight">{course.name}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, read]) => {
                const values = courses.map((course) => read(course) ?? UNKNOWN);
                // One answer for every course is said once, across all of them.
                const shared = values.every((value) => value === values[0]);
                return (
                  <tr key={label} className="border-b border-line">
                    <th scope="row" className="bg-leaf px-4 py-2.5 align-top font-semibold text-forest">{label}</th>
                    {shared ? <td colSpan={courses.length} className="px-4 py-2.5">{values[0]}{values[0] === UNKNOWN ? ' about any course.' : ''}</td>
                      : courses.map((course, index) => (
                        <td key={course.slug} className={`px-4 py-2.5 align-top ${course.slug === chosen ? CHOSEN : ''}`}>{values[index]}</td>
                      ))}
                  </tr>
                );
              })}
              <tr>
                <th scope="row" className="bg-leaf px-4 py-2.5 font-semibold text-forest">Questions</th>
                {courses.map((course) => <td key={course.slug} className={`px-4 py-2.5 ${course.slug === chosen ? CHOSEN : ''}`}><Ask course={course} /></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
