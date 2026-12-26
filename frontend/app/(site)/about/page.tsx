import { AboutBlock, FactBand } from '@/components/about-block';
import { AskBand } from '@/components/admission-steps';
import { CourseCards } from '@/components/course-list';
import { SectionHead } from '@/components/section-head';
import { PageHead } from '@/components/site-shell';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('about');

export default async function About() {
  const site = await requireSite();
  return (
    <>
      <PageHead page="about" />
      <AboutBlock site={site} />
      <FactBand facts={site.facts} />
      {site.courses.items.length > 0 && (
        <section aria-labelledby="teach" className="shell py-9 lg:py-14">
          <SectionHead center id="teach" tag={site.home.coursesTag} title={site.home.coursesTitle} />
          <CourseCards courses={site.courses.items} unknown={site.courses.unknown} />
        </section>
      )}
      <AskBand site={site} />
    </>
  );
}
