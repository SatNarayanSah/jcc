import type { Metadata } from 'next';
import Link from 'next/link';
import { GalleryGrid } from '@/components/gallery-grid';
import { ArrowRight } from '@/components/icons';
import { NoticeRows } from '@/components/notices';
import { RetryNotice } from '@/components/retry';
import { getGallery, getNotices, orNull } from '@/lib/api';
import { college, courses } from '@/lib/college';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export const dynamic = 'force-dynamic';

export default async function Home() {
  const [notices, gallery] = await Promise.all([orNull(getNotices({ pageSize: 5 })), orNull(getGallery(1, 6))]);
  return (
    <>
      <div className="shell grid items-start gap-4 pt-5 lg:grid-cols-2 lg:gap-6 lg:pt-8">
        <div className="lg:py-4">
          <h1 className="text-title font-bold tracking-tight text-forest">Bachelor’s courses in Janakpur</h1>
          <p className="mt-2 max-w-[52ch] text-lg">
            {college.name} teaches information technology, agriculture and social work.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
            <Link href="/admissions" className="btn btn-primary">Ask about admission</Link>
            <Link href="/courses" className="btn btn-secondary">Explore courses</Link>
          </div>
        </div>

        <section aria-labelledby="notice-board" className="overflow-hidden rounded-lg border border-line bg-white">
          <div className="flex items-center justify-between gap-3 border-b-4 border-ember bg-forest px-4 text-white">
            <h2 id="notice-board" className="text-lg font-bold">Notice board</h2>
            <Link href="/notices" className="inline-flex min-h-11 items-center gap-1 font-medium underline-offset-4 hover:underline">
              All notices <ArrowRight />
            </Link>
          </div>
          {!notices ? <RetryNotice what="Notices" />
            : notices.items.length ? <NoticeRows notices={notices.items} />
              : <p className="p-4 text-muted">No notices right now. New notices will appear here.</p>}
        </section>
      </div>

      <section aria-labelledby="courses" className="shell mt-8 lg:mt-10">
        <h2 id="courses" className="text-section font-bold text-forest">Courses</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {courses.map((course) => (
            <li key={course.slug} className="relative grid gap-x-6 py-3 transition-colors duration-150 hover:bg-leaf sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_5rem] sm:items-baseline sm:px-2">
              <h3 className="font-semibold text-forest">
                <Link href={`/courses#${course.slug}`} className="after:absolute after:inset-0">{course.name}</Link>
              </h3>
              <p>{course.about}</p>
              <p className="text-muted sm:text-right">{course.duration}</p>
            </li>
          ))}
        </ul>
      </section>

      {gallery && gallery.items.length > 0 && (
        <section aria-labelledby="photos" className="shell mt-8 lg:mt-10">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 id="photos" className="text-section font-bold text-forest">Campus photos</h2>
            <Link href="/gallery" className="link inline-flex min-h-11 items-center">View gallery</Link>
          </div>
          <GalleryGrid photos={gallery.items} compact />
        </section>
      )}
    </>
  );
}
