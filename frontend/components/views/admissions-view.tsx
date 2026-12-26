import { AdmissionSteps } from '@/components/admission-steps';
import { InquiryForm } from '@/components/inquiry-form';
import { Highlight } from '@/components/section-head';
import { PageBanner } from '@/components/site-frame';
import { edit, part, telephone } from '@/lib/site';
import type { SiteContent } from '@/lib/types';

const link = 'font-bold underline decoration-ember decoration-2 underline-offset-4';

/** `chosen` is the address of a course to start with. */
export function AdmissionsView({ site, chosen = '' }: { site: SiteContent; chosen?: string }) {
  const { admission, college, courses: { items: courses } } = site;
  const selected = courses.find((course) => course.slug === chosen)?.name ?? '';
  return (
    <>
      <PageBanner site={site} page="admissions" />
      <div className="shell grid items-start gap-5 py-7 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-7 lg:py-11">
        <InquiryForm key={selected} programs={courses.map((course) => course.name)} selected={selected} />
        <section {...part('steps')} aria-labelledby="next" className="on-dark bg-forest p-5 text-white leaf-[2.75rem] lg:p-6">
          <h2 id="next" {...edit('admission.formTitle')} className="mb-4 text-title font-black"><Highlight text={admission.formTitle} /></h2>
          <AdmissionSteps steps={admission.steps} />
          <p {...edit('admission.formNote')} className="mt-4 leading-snug">{admission.formNote}</p>
          {(college.phone || college.facebook) && (
            <p className="mt-2 leading-snug">
              Prefer another way?{' '}
              {college.phone && <>Call <a className={link} href={telephone(college.phone)}>{college.phone}</a></>}
              {college.phone && college.facebook && ' or message'}{!college.phone && 'Message'}
              {college.facebook && <> the college on <a className={link} href={college.facebook}>its Facebook page</a></>}.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
