import type { Metadata } from 'next';
import Link from 'next/link';
import { AdmissionSteps } from '@/components/admission-steps';
import { CoursePanels } from '@/components/course-art';
import { GalleryGrid } from '@/components/gallery-grid';
import { NoticeRows } from '@/components/notices';
import { RetryNotice } from '@/components/retry';
import { getGallery, getNotices, orNull } from '@/lib/api';
import { college } from '@/lib/college';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export const dynamic = 'force-dynamic';

const MORE = 'link inline-flex min-h-11 items-center text-lg';

export default async function Home() {
  const [notices, gallery] = await Promise.all([orNull(getNotices({ pageSize: 5 })), orNull(getGallery(1, 5))]);
  return (
    <>
      <div className="on-dark overflow-hidden bg-forest text-white">
        <div className="shell grid items-center lg:h-[27rem] lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <div className="pt-7 lg:py-8">
            <h1 className="max-w-[15ch] text-display font-bold">Bachelor’s courses in Janakpur</h1>
            <p className="mt-3 max-w-[40ch] text-lg text-white/90 lg:mt-5 lg:text-xl">
              {college.name} teaches information technology, agriculture and social work.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-7">
              <Link href="/admissions" className="btn btn-sun">Ask about admission</Link>
              <Link href="/courses" className="btn btn-outline">Compare courses</Link>
            </div>
          </div>
          <img src="/art/hero.svg" alt="" width={640} height={560} fetchPriority="high"
            className="mx-auto -mb-1 mt-3 h-48 w-auto origin-bottom mask-x-from-85% motion-safe:animate-grow sm:h-64 lg:mb-0 lg:mt-0 lg:h-[27rem] lg:self-end" />
        </div>
        <div className="band-dark" />
      </div>

      <section aria-labelledby="notice-board" className="shell pb-10 pt-4 lg:pb-14 lg:pt-6">
        <div className="mb-1 flex items-center justify-between gap-3 lg:mb-3">
          <h2 id="notice-board" className="text-section font-bold text-forest">Notice board</h2>
          <Link href="/notices" className={MORE}>All notices</Link>
        </div>
        {!notices ? <div className="rounded-md bg-leaf"><RetryNotice what="Notices" /></div>
          : notices.items.length ? <NoticeRows notices={notices.items} lead />
            : (
              <div className="flex items-center gap-5 rounded-md bg-mint p-5 lg:gap-8 lg:p-7">
                <span className="shrink-0 rounded-md bg-forest p-3"><img src="/art/bird.svg" alt="" width={240} height={180} className="h-auto w-20 lg:w-28" /></span>
                <p className="text-lg lg:text-xl">No notices right now. New notices will appear here.</p>
              </div>
            )}
      </section>

      <section aria-labelledby="courses">
        <h2 id="courses" className="shell pb-4 text-section font-bold text-forest">Three courses to choose from</h2>
        <CoursePanels />
      </section>

      <section aria-labelledby="ask" className="shell py-12 lg:py-16">
        <h2 id="ask" className="text-section font-bold text-forest">How to ask about admission</h2>
        <div className="mt-6"><AdmissionSteps /></div>
        <Link href="/admissions" className="btn btn-primary mt-7">Ask about admission</Link>
      </section>

      {gallery && gallery.items.length > 0 && (
        <section aria-labelledby="photos" className="shell pb-12 lg:pb-16">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="photos" className="text-section font-bold text-forest">Campus photos</h2>
            <Link href="/gallery" className={MORE}>View gallery</Link>
          </div>
          <GalleryGrid photos={gallery.items} compact />
        </section>
      )}
    </>
  );
}
