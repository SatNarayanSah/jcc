import Link from 'next/link';
import type { ReactNode } from 'react';
import { courseLink } from '@/lib/content';
import type { Course } from '@/lib/types';
import { ArrowRight, CapIcon, ClockIcon, NamedIcon } from './icons';
import { Photo } from './photo';

export const CourseIcon = ({ course }: { course: Course }) => (
  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-white"><NamedIcon name={course.icon} /></span>
);

/** A photo card. The tag on the photo is the level, the line under the text is the duration. */
export function CourseCard({ course, title, unknown, children, className = '' }: {
  course: Course; title: ReactNode; unknown: string; children?: ReactNode; className?: string;
}) {
  return (
    <li className={`group relative flex flex-col bg-white p-3 text-ink shadow-soft leaf-[2.5rem] sm:p-4 ${className}`}>
      <div className="relative">
        <div className="grid aspect-[2/1] place-items-center overflow-hidden bg-forest text-white leaf-[2rem] md:aspect-3/2 [&>svg]:size-16">
          {course.image ? (
            <Photo image={course.image} sizes="(min-width: 768px) 33vw, 100vw"
              className="size-full object-cover transition-transform duration-300 motion-safe:pointer-fine:group-hover:scale-105" />
          ) : <NamedIcon name={course.icon} />}
        </div>
        <span className="absolute -right-1 top-3 inline-flex items-center gap-1.5 bg-forest px-3 py-1 text-sm font-bold text-white leaf-[1rem] [&_svg]:size-4"><NamedIcon name={course.icon} /> {course.level}</span>
      </div>
      <div className="mt-3 text-xl leading-tight">{title}</div>
      <p className="mt-1 text-muted">{course.about}</p>
      <div className="mt-auto pt-3">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 font-medium">
          <span className="inline-flex items-center gap-1.5 [&_svg]:text-ember"><ClockIcon /> {course.duration || `Duration: ${unknown}`}</span>
          <span className="inline-flex items-center gap-1.5 [&_svg]:text-ember"><CapIcon /> {course.entry}</span>
          {!children && <span className="ml-auto grid size-9 place-items-center bg-ember text-white transition-colors duration-150 leaf-[1rem] group-hover:bg-forest group-hover:text-white"><ArrowRight /></span>}
        </p>
        {children}
      </div>
    </li>
  );
}

/** Every course as a card that opens it on the courses page. */
export function CourseCards({ courses, unknown }: { courses: Course[]; unknown: string }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
      {courses.map((course) => (
        <CourseCard key={course.slug} course={course} unknown={unknown} title={(
          <h3 className="font-bold group-hover:text-forest"><Link href={courseLink(course.slug)} className="after:absolute after:inset-0">{course.name}</Link></h3>
        )} />
      ))}
    </ul>
  );
}
