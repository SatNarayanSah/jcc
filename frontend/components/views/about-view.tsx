import { AboutBlock, FactBand } from '@/components/about-block';
import { AskBand } from '@/components/admission-steps';
import { CourseCards } from '@/components/course-list';
import { SectionHead } from '@/components/section-head';
import { PageBanner } from '@/components/site-frame';
import { part } from '@/lib/site';
import type { SiteContent } from '@/lib/types';


export function AboutView({ site }: { site: SiteContent }) {
  return (
    <>
      <PageBanner site={site} page="about" />
      <AboutBlock site={site} />
      <FactBand facts={site.facts} />
      {site.courses.items.length > 0 && (
        <section {...part('courses')} aria-labelledby="teach" className="shell py-9 lg:py-14">
          <SectionHead center path="home.courses" id="teach" tag={site.home.coursesTag} title={site.home.coursesTitle} />
          <CourseCards courses={site.courses.items} unknown={site.courses.unknown} />
        </section>
      )}
      <AskBand site={site} />
    </>
  );
}
