import Link from 'next/link';
import { AboutBlock, FactBand } from '@/components/about-block';
import { AskBand, StepsSection } from '@/components/admission-steps';
import { CourseCards } from '@/components/course-list';
import { GalleryGrid } from '@/components/gallery-grid';
import { ArrowRight } from '@/components/icons';
import { NoticeTiles } from '@/components/notices';
import { Photo } from '@/components/photo';
import { RetryNotice } from '@/components/retry';
import { Highlight, SectionHead, Tagline } from '@/components/section-head';
import { edit, part } from '@/lib/site';
import type { NoticeSummary, Page, Photo as GalleryPhoto, SiteContent } from '@/lib/types';

/** `null` for notices or photos means they could not be loaded. */
export function HomeView({ site, notices, gallery }: { site: SiteContent; notices: Page<NoticeSummary> | null; gallery: Page<GalleryPhoto> | null }) {
  const { home, admission, courses } = site;
  return (
    <>
      <div {...part('hero')} className="on-dark relative bg-forest text-white">
        {home.heroImage && (
          <>
            {/* On a phone the photo is scaled to the height, so it needs more than the screen's width. */}
            <Photo eager image={home.heroImage} edit="home.heroImage" alt="" sizes="(max-width: 640px) 200vw, 100vw" className="absolute inset-0 size-full object-cover object-[60%_15%]" />
            <div className="absolute inset-0 bg-linear-to-r from-forest/90 via-forest/70 to-forest/35" />
          </>
        )}
        <div className="shell relative pb-20 pt-7 sm:pb-28 lg:pb-32 lg:pt-14">
          <Tagline dark path="home.heroTag">{home.heroTag}</Tagline>
          <h1 {...edit('home.heroTitle')} className="mt-3 max-w-[15ch] text-display font-black"><Highlight text={home.heroTitle} /></h1>
          <p {...edit('home.heroText')} className="mt-3 max-w-[46ch] text-lg leading-snug lg:text-xl">{home.heroText}</p>
          <div className="mt-5 flex flex-wrap gap-3 lg:mt-7">
            <Link href="/admissions" {...edit('admission.button')} className="btn btn-primary">{admission.button} <ArrowRight /></Link>
            <Link href="/courses" {...edit('home.coursesButton')} className="btn btn-accent">{home.coursesButton} <ArrowRight /></Link>
          </div>
        </div>
      </div>

      <section {...part('notices')} aria-labelledby="notice-board" className="shell relative -mt-14 grid gap-3 sm:-mt-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-4">
        <div className="on-dark flex items-center justify-between gap-3 bg-ember px-5 py-3 text-white shadow-soft leaf-[2.25rem] lg:flex-col lg:items-start lg:p-6">
          <h2 id="notice-board" {...edit('home.noticesTitle')} className="text-2xl font-black leading-none lg:text-4xl">{home.noticesTitle}</h2>
          <Link href="/notices" className="btn btn-accent">All notices</Link>
        </div>
        {!notices ? <div className="panel"><RetryNotice what="Notices" /></div>
          : notices.items.length ? <NoticeTiles notices={notices.items} />
            : <p {...edit('home.noticesEmpty')} className="flex items-center bg-white p-5 text-lg shadow-soft leaf-[2.25rem]">{home.noticesEmpty}</p>}
      </section>

      <AboutBlock site={site} more />
      <FactBand facts={site.facts} />

      {courses.items.length > 0 && (
        <section {...part('courses')} aria-labelledby="our-courses" className="shell py-9 lg:py-14">
          <SectionHead center path="home.courses" id="our-courses" tag={home.coursesTag} title={home.coursesTitle}>{home.coursesText}</SectionHead>
          <CourseCards courses={courses.items} unknown={courses.unknown} />
        </section>
      )}

      {admission.steps.length > 0 && <StepsSection admission={admission} />}

      {gallery && gallery.items.length > 0 && (
        <section {...part('photos')} aria-labelledby="photos" className="shell py-9 lg:py-14">
          <SectionHead center path="home.gallery" id="photos" tag={home.galleryTag} title={home.galleryTitle} />
          <GalleryGrid photos={gallery.items} compact />
          <p className="mt-6 text-center"><Link href="/gallery" className="btn btn-primary">View gallery <ArrowRight /></Link></p>
        </section>
      )}
      <AskBand site={site} />
    </>
  );
}
