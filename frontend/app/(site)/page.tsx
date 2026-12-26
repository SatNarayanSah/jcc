import type { Metadata } from 'next';
import Link from 'next/link';
import { AdmissionSteps, AskPanel } from '@/components/admission-steps';
import { CourseTiles } from '@/components/course-art';
import { GalleryGrid } from '@/components/gallery-grid';
import { NoticeIcon } from '@/components/icons';
import { NoticeRows } from '@/components/notices';
import { RetryNotice } from '@/components/retry';
import { getGallery, getNotices, orNull } from '@/lib/api';
import { college } from '@/lib/college';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export const dynamic = 'force-dynamic';

const MORE = 'link inline-flex min-h-11 items-center';

export default async function Home() {
  const [notices, gallery] = await Promise.all([orNull(getNotices({ pageSize: 6 })), orNull(getGallery(1, 5))]);
  // Side by side only when there are notices to fill the wider side.
  const quiet = !notices?.items.length;
  return (
    <>
      <div className="shell grid gap-2 pt-2 lg:grid-cols-[1fr_1.2fr]">
        <div className="on-dark page flex flex-col justify-center bg-forest px-4 py-5 text-white lg:p-8">
          <h1 className="text-display font-bold">Bachelor’s courses in Janakpur</h1>
          <p className="mt-2 max-w-[42ch] text-lg leading-snug text-white/90 lg:mt-3 lg:text-xl">
            {college.name} teaches information technology, agriculture and social work.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 lg:mt-5">
            <Link href="/admissions" className="btn btn-accent max-sm:flex-auto max-sm:px-2">Ask about admission</Link>
            <Link href="/courses" className="btn btn-outline max-sm:flex-auto max-sm:px-2">Compare courses</Link>
          </div>
        </div>
        <CourseTiles />
      </div>

      <div className={`shell grid gap-x-4 gap-y-3 pb-4 pt-1.5 lg:pb-5 ${quiet ? '' : 'lg:grid-cols-[minmax(0,1fr)_22rem]'}`}>
        <section aria-labelledby="notice-board" className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <h2 id="notice-board" className="text-section font-semibold text-forest">Notice board</h2>
            <Link href="/notices" className={MORE}>All notices</Link>
          </div>
          {!notices ? <div className="panel-info"><RetryNotice what="Notices" /></div>
            : notices.items.length ? <NoticeRows notices={notices.items} summaries />
              : (
                <div className="panel-info flex items-center gap-3 p-3">
                  <span className="shrink-0 rounded-md bg-mint p-2.5 text-forest"><NoticeIcon /></span>
                  <p className="text-lg">No notices right now. New notices will appear here.</p>
                </div>
              )}
        </section>
        <AskPanel wide={quiet} className={quiet ? '' : 'lg:mt-11 lg:self-start'}><AdmissionSteps wide={quiet} /></AskPanel>
      </div>

      {gallery && gallery.items.length > 0 && (
        <section aria-labelledby="photos" className="shell pb-4 lg:pb-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="photos" className="text-section font-semibold text-forest">Campus photos</h2>
            <Link href="/gallery" className={MORE}>View gallery</Link>
          </div>
          <GalleryGrid photos={gallery.items} compact />
        </section>
      )}
    </>
  );
}
