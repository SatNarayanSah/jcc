import Link from 'next/link';
import { type Course, courses } from '@/lib/college';

export const COURSE_COLOURS: Record<Course['art'], string> = {
  technology: 'bg-rust text-white', agriculture: 'bg-sun text-forest-deep', community: 'bg-mint text-forest-deep',
};

export const CourseArt = ({ course, className }: { course: Course; className?: string }) => (
  <img src={`/art/${course.art}.svg`} alt="" width={420} height={420} loading="lazy" className={className} />
);

/** The three courses as painted panels, edge to edge. Each opens that course on the comparison page. */
export function CoursePanels({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  return (
    <ul className="grid md:grid-cols-3">
      {courses.map((course) => (
        <li key={course.slug} className={`group relative grid grid-cols-[1fr_7.5rem] items-center gap-4 px-4 py-6 md:flex md:flex-col md:items-start md:px-6 md:pb-8 md:pt-10 lg:px-10 ${COURSE_COLOURS[course.art]}`}>
          <CourseArt course={course} className="order-last h-auto w-full transition-transform duration-300 ease-out motion-safe:pointer-fine:group-hover:scale-[1.04] md:order-none md:mx-auto md:max-w-72" />
          <div className="flex h-full flex-col items-start justify-center md:mt-4 md:w-full md:justify-start">
            <Heading className="text-2xl font-bold leading-tight lg:text-[1.75rem]">
              <Link href={`/courses?course=${course.slug}#${course.slug}`} className="after:absolute after:inset-0 focus-visible:outline-current">{course.name}</Link>
            </Heading>
            <p className="mt-2 max-w-[38ch] md:text-lg">{course.about}</p>
            <p className="mt-3 font-semibold underline decoration-2 underline-offset-4 md:mt-auto md:pt-4">
              {course.duration ? `${course.duration}, see details` : 'See details'}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
