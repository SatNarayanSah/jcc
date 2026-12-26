import type { Metadata } from 'next';
import { AskPanel } from '@/components/admission-steps';
import { CourseRows } from '@/components/course-art';
import { PageHead } from '@/components/site-shell';
import { college, courses } from '@/lib/college';

export const metadata: Metadata = {
  title: 'About the college',
  description: 'What Janakpur Community College teaches and how to reach it.',
  alternates: { canonical: '/about' },
};

const FACTS: [string, string][] = [
  ['Location', college.address ?? 'Janakpur, Dhanusha'],
  ...(college.founded ? [['Founded', college.founded] as [string, string]] : []),
  ['Level', 'Bachelor’s'],
  ['Courses', String(courses.length)],
];

export default function About() {
  return (
    <>
      <PageHead title="About the college">
        {college.name} is a college in Janakpur, Dhanusha, Nepal{college.founded && `, founded in ${college.founded}`}.
      </PageHead>
      <div className="shell grid items-stretch gap-x-4 gap-y-3 py-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-5">
        <section aria-labelledby="teach">
          <h2 id="teach" className="mb-2 text-section font-semibold text-forest">What we teach</h2>
          <CourseRows />
        </section>
        <AskPanel className="lg:mt-[2.45rem]">
          <p>Ask about eligibility, documents, fees or dates. Leave a phone number and the college can contact you.</p>
        </AskPanel>
        <section aria-labelledby="facts" className="lg:col-span-2">
          <h2 id="facts" className="sr-only">Facts</h2>
          <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {FACTS.map(([label, value]) => (
              <div key={label} className="panel-info px-4 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="font-display text-xl font-semibold leading-tight text-forest">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
