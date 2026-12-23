import type { Metadata } from 'next';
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
      <div className="shell grid gap-5 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)] lg:gap-6">
        <InquiryForm key={selected} programs={courses.map((course) => course.name)} selected={selected} />
        <section aria-labelledby="next" className="lg:pt-1">
          <h2 id="next" className="text-section font-bold text-forest">What happens next</h2>
          <ol className="mt-2 max-w-[65ch] list-decimal space-y-2 pl-5">
            <li>College staff receive your inquiry.</li>
            <li>They use your details only to contact you about admission.</li>
            <li>You can ask them about eligibility, documents, fees and dates.</li>
          </ol>
          <p className="mt-3 max-w-[65ch]">This form is a request for follow-up. It does not enroll you or hold a place.</p>
          <p className="mt-3 max-w-[65ch]">
            Prefer another way?{' '}
            {college.phone && <>Call <a className="link" href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>{college.phone}</a> or </>}
            {college.phone ? 'message' : 'Message'} the college on <a className="link" href={college.facebook}>its Facebook page</a>.
          </p>
        </section>
      </div>
    </>
  );
}
