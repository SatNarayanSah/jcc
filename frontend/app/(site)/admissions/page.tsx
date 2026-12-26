import type { Metadata } from 'next';
import { AdmissionSteps } from '@/components/admission-steps';
import { InquiryForm } from '@/components/inquiry-form';
import { PageHead } from '@/components/site-shell';
import { firstParam } from '@/lib/api';
import { college, courses } from '@/lib/college';

export const metadata: Metadata = {
  title: 'Ask about admission',
  description: 'Send a question about admission to Janakpur Community College and ask to be contacted.',
  alternates: { canonical: '/admissions' },
};

export default async function Admissions({ searchParams }: PageProps<'/admissions'>) {
  const slug = firstParam((await searchParams).course);
  const selected = courses.find((course) => course.slug === slug)?.name ?? '';
  return (
    <>
      <PageHead title="Ask about admission">Leave your details and the college can follow up with you.</PageHead>
      <div className="shell grid items-start gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-5 lg:py-5">
        <InquiryForm key={selected} programs={courses.map((course) => course.name)} selected={selected} />
        <section aria-labelledby="next" className="panel-info p-4 lg:p-5">
          <h2 id="next" className="mb-3 text-section font-semibold text-forest">How it works</h2>
          <AdmissionSteps />
          <p className="mt-4 border-t border-line pt-3">This form is a request for follow-up. It does not enroll you or hold a place.</p>
          <p className="mt-2">
            Prefer another way?{' '}
            {college.phone && <>Call <a className="link" href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a> or </>}
            {college.phone ? 'message' : 'Message'} the college on <a className="link" href={college.facebook}>its Facebook page</a>.
          </p>
        </section>
      </div>
    </>
  );
}
