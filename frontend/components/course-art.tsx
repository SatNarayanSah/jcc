import Link from 'next/link';
import { type Course, courses } from '@/lib/college';

export const COURSE_COLOURS: Record<Course['art'], string> = {
  technology: 'bg-fern text-white', agriculture: 'bg-mint text-forest-deep', community: 'bg-flame text-forest-deep',
};

export const CourseArt = ({ course, className }: { course: Course; className?: string }) => (
  <img src={`/art/${course.art}.svg`} alt="" width={240} height={240} className={className} />
);

const courseHref = (course: Course) => `/courses?course=${course.slug}#${course.slug}`;

/** The three courses as solid tiles. Each opens that course on the comparison page. */
export function CourseTiles() {
  return (
    <ul className="grid gap-2 sm:grid-cols-3">
      {courses.map((course) => (
        <li
          key={course.slug}
          className={`page group relative flex items-center gap-3 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-ember max-sm:flex-row-reverse sm:flex-col sm:items-stretch ${COURSE_COLOURS[course.art]}`}
        >
          <CourseArt course={course} className="size-16 shrink-0 max-sm:my-2 max-sm:mr-6 sm:h-auto sm:w-full sm:p-4 sm:pb-0" />
          <div className="flex flex-1 flex-col px-4 py-2 sm:py-3">
            <h2 className="text-lg font-bold leading-[1.1] lg:text-[1.375rem]">
              <Link href={courseHref(course)} className="decoration-2 underline-offset-4 outline-none after:absolute after:inset-0 group-hover:underline">{course.name}</Link>
            </h2>
            <p className="font-medium sm:mt-auto sm:pt-1">{course.duration ?? 'See details'}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The same courses as a list, for pages where they are not the main subject. */
export function CourseRows() {
  return (
    <ul className="panel divide-y divide-line overflow-hidden">
      {courses.map((course) => (
        <li key={course.slug} className="group relative flex items-center gap-3 pr-3 sm:gap-4">
          <span className={`flex shrink-0 items-center self-stretch p-2.5 ${COURSE_COLOURS[course.art]}`}><CourseArt course={course} className="size-15" /></span>
          <div className="min-w-0 flex-1 py-2">
            <h3 className="text-lg font-semibold leading-tight text-forest">
              <Link href={courseHref(course)} className="decoration-ember decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{course.name}</Link>
            </h3>
            <p>{course.about}</p>
          </div>
          {course.duration && <p className="shrink-0 font-semibold text-forest">{course.duration}</p>}
        </li>
      ))}
    </ul>
  );
}
