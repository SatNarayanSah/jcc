import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown } from '@/components/icons';
import { PageHead } from '@/components/site-shell';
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
  <Link href={`/admissions?course=${course.slug}`} className="btn btn-secondary">
    Ask about this course<span className="sr-only">: {course.name}</span>
  </Link>
);

export default function Courses() {
  return (
    <>
      <PageHead title="Compare courses">See what each course covers, how long it takes and who can apply.</PageHead>

      <div className="shell space-y-2 md:hidden">
        {courses.map((course, index) => (
          <details key={course.slug} id={course.slug} open={index === 0} className="group rounded-lg border border-line bg-white">
            <summary className="flex min-h-14 list-none items-center justify-between gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-bold text-forest">{course.name}</span>
                {course.duration && <span className="text-sm text-muted">{course.duration}</span>}
              </span>
              <span className="group-open:rotate-180"><ChevronDown /></span>
            </summary>
            <dl className="space-y-2 border-t border-line px-4 py-3">
              {ROWS.map(([label, read]) => (
                <div key={label}>
                  <dt className="text-sm font-semibold text-muted">{label}</dt>
                  <dd>{read(course) ?? UNKNOWN}</dd>
                </div>
              ))}
            </dl>
            <div className="px-4 pb-4"><Ask course={course} /></div>
          </details>
        ))}
      </div>

      <div className="shell hidden md:block">
        <table className="w-full table-fixed border-collapse overflow-hidden rounded-lg bg-white text-left align-top">
          <caption className="sr-only">Course comparison</caption>
          <thead>
            <tr className="bg-forest text-white">
              <td className="w-32 border border-forest p-3" />
              {courses.map((course) => (
                <th key={course.slug} scope="col" className="border border-forest p-3 align-bottom text-lg leading-snug">{course.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, read]) => (
              <tr key={label}>
                <th scope="row" className="border border-line p-3 align-top">{label}</th>
                {courses.map((course) => (
                  <td key={course.slug} className={`border border-line p-3 align-top ${read(course) ? '' : 'text-muted'}`}>{read(course) ?? UNKNOWN}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="border border-line p-3">Questions</th>
              {courses.map((course) => <td key={course.slug} className="border border-line p-3"><Ask course={course} /></td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
