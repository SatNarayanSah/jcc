import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronDown } from '@/components/icons';
import { PageHead } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Questions and answers',
  description: 'Short answers about courses, admission inquiries and notices.',
  alternates: { canonical: '/faq' },
};

const QUESTIONS: [string, ReactNode][] = [
  ['Which courses can I study?', <>Information technology, agriculture and social work, all at bachelor’s level. <Link href="/courses" className="link">Compare the courses</Link>.</>],
  ['What do I need to apply?', <>A 10+2 (NEB) or equivalent qualification. Required subjects and grades differ by course, so <Link href="/admissions" className="link">ask the college</Link> before you apply.</>],
  ['When does admission open?', <>Dates are announced as notices. <Link href="/notices?category=admission" className="link">See admission notices</Link>.</>],
  ['Which documents should I prepare?', 'Ask the college for the current list. Please do not send documents or ID numbers through this website.'],
  ['Does sending an inquiry enroll me?', 'No. It asks the college to contact you. It does not enroll you or hold a place.'],
  ['Are there scholarships, and what are the fees?', <>Ask the college for current details. You can include the question in your <Link href="/admissions" className="link">admission inquiry</Link>.</>],
  ['Where are exam and event notices posted?', <>On the <Link href="/notices" className="link">notices page</Link>, where you can search and filter by category.</>],
];

export default function Faq() {
  return (
    <>
      <PageHead title="Questions and answers" art="bird" />
      <div className="shell grid items-start gap-8 pb-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 lg:pb-16">
        <div className="divide-y divide-line border-b border-line">
          {QUESTIONS.map(([question, answer], index) => (
            <details key={question} open={index === 0} className="group">
              <summary className="flex min-h-16 list-none items-center justify-between gap-3 py-3 text-forest hover:text-ember-dark [&::-webkit-details-marker]:hidden">
                <h2 className="text-xl font-bold leading-tight lg:text-2xl">{question}</h2>
                <span className="group-open:rotate-180"><ChevronDown /></span>
              </summary>
              <p className="max-w-[65ch] pb-5 text-lg">{answer}</p>
            </details>
          ))}
        </div>
        <aside aria-labelledby="more" className="rounded-md bg-sun p-6 text-forest-deep">
          <h2 id="more" className="text-section font-bold">Your question is not here?</h2>
          <p className="mb-5 mt-2 text-lg">Send it to the college with your phone number.</p>
          <Link href="/admissions" className="btn btn-primary">Ask about admission</Link>
        </aside>
      </div>
    </>
  );
}
