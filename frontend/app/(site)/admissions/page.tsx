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
      <PageHead title="Ask about admission" art="bird">Leave your details and the college can follow up with you.</PageHead>
      <div className="shell grid items-start gap-8 pb-12 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-10 lg:pb-16">
        <InquiryForm key={selected} programs={courses.map((course) => course.name)} selected={selected} />
        <section aria-labelledby="next" className="rounded-md bg-mint p-5 lg:p-7">
          <h2 id="next" className="mb-5 text-section font-bold text-forest">How it works</h2>
          <AdmissionSteps stacked />
          <p className="mt-6 border-t border-forest/25 pt-4">This form is a request for follow-up. It does not enroll you or hold a place.</p>
          <p className="mt-3">
            Prefer another way?{' '}
            {college.phone && <>Call <a className="link" href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a> or </>}
            {college.phone ? 'message' : 'Message'} the college on <a className="link" href={college.facebook}>its Facebook page</a>.
          </p>
        </section>
      </div>
    </>
  );
}
