import Link from 'next/link';
import { courseLink, edit } from '@/lib/site';
import type { Course } from '@/lib/types';
import { ArrowRight, CapIcon, ClockIcon, NamedIcon } from './icons';
import { Photo } from './photo';

/** Every course as a photo card that opens its details. The tag on the photo is the level. */
export function CourseCards({ courses, unknown }: { courses: Course[]; unknown: string }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
      {courses.map((course, index) => {
        const path = `courses.items.${index}`;
        return (
          <li key={course.slug} {...edit(path)} className="group relative flex flex-col bg-white p-3 text-ink shadow-soft leaf-[2.5rem] sm:p-4">
            <div className="relative">
              <div className="grid aspect-[2/1] place-items-center overflow-hidden bg-forest text-white leaf-[2rem] md:aspect-3/2 [&>svg]:size-16">
                {course.image ? (
                  <Photo image={course.image} edit={`${path}.image`} sizes="(min-width: 768px) 33vw, 100vw"
                    className="size-full object-cover transition-transform duration-300 motion-safe:pointer-fine:group-hover:scale-105" />
                ) : <NamedIcon name={course.icon} />}
              </div>
              <span {...edit(`${path}.level`)} className="absolute -right-1 top-3 inline-flex items-center gap-1.5 bg-forest px-3 py-1 text-sm font-bold text-white leaf-[1rem] [&_svg]:size-4"><NamedIcon name={course.icon} /> {course.level}</span>
            </div>
            <h3 {...edit(`${path}.name`)} className="mt-3 text-xl font-bold leading-tight group-hover:text-forest"><Link href={courseLink(course.slug)} className="after:absolute after:inset-0">{course.name}</Link></h3>
            <p {...edit(`${path}.about`)} className="mt-1 text-muted">{course.about}</p>
            <div className="mt-auto pt-3">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 font-medium">
                <span {...edit(`${path}.duration`)} className="inline-flex items-center gap-1.5 [&_svg]:text-ember"><ClockIcon /> {course.duration || `Duration: ${unknown}`}</span>
                <span {...edit(`${path}.entry`)} className="inline-flex items-center gap-1.5 [&_svg]:text-ember"><CapIcon /> {course.entry}</span>
                <span className="ml-auto grid size-9 place-items-center bg-ember text-white transition-colors duration-150 leaf-[1rem] group-hover:bg-forest group-hover:text-white"><ArrowRight /></span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
