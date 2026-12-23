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

      <div className="-mt-8 md:hidden">
        {courses.map((course, index) => (
          <details key={course.slug} id={course.slug} open={chosen ? course.slug === chosen : index === 0} className="group scroll-mt-16">
            <summary className={`flex min-h-24 list-none items-center gap-4 px-4 py-3 [&::-webkit-details-marker]:hidden ${COURSE_COLOURS[course.art]}`}>
              <CourseArt course={course} className="size-18 shrink-0" />
              <span className="flex-1">
                <span className="block text-xl font-bold leading-tight">{course.name}</span>
                {course.duration && <span>{course.duration}</span>}
              </span>
              <span className="group-open:rotate-180"><ChevronDown /></span>
            </summary>
            <dl className="space-y-3 px-4 py-5 text-lg">
              {ROWS.map(([label, read]) => (
                <div key={label}>
                  <dt className="font-bold text-forest">{label}</dt>
                  <dd>{read(course) ?? UNKNOWN}</dd>
                </div>
              ))}
            </dl>
            <div className="px-4 pb-7"><Ask course={course} /></div>
          </details>
        ))}
      </div>

      <div className="shell hidden pb-16 md:block">
        <table className="w-full table-fixed border-collapse text-left text-lg">
          <caption className="sr-only">Course comparison</caption>
          <thead>
            <tr>
              <td className="w-32 lg:w-40" />
              {courses.map((course) => (
                <th key={course.slug} scope="col" className={`p-5 align-top lg:p-6 ${COURSE_COLOURS[course.art]}`}>
                  <CourseArt course={course} className="mx-auto mb-4 h-auto w-full max-w-44" />
                  <span className="text-2xl font-bold leading-tight">{course.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, read]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="py-4 pr-3 align-top font-bold text-forest">{label}</th>
                {courses.map((course) => (
                  <td key={course.slug} className={`px-5 py-4 align-top lg:px-6 ${read(course) ? '' : 'text-muted'} ${course.slug === chosen ? 'bg-leaf' : ''}`}>{read(course) ?? UNKNOWN}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-4 pr-3 font-bold text-forest">Questions</th>
              {courses.map((course) => <td key={course.slug} className={`px-5 py-5 lg:px-6 ${course.slug === chosen ? 'bg-leaf' : ''}`}><Ask course={course} /></td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
